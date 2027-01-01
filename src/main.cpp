#include "appearance.h"
#include "decoders.h"
#include "formats.h"
#include "harness.h"
#include "image.h"
#include "openwith.h"
#include "settings.h"
#include "viewer.h"

#include <QApplication>
#include <QByteArrayView>
#include <QCommandLineParser>
#include <QCryptographicHash>
#include <QDir>
#include <QElapsedTimer>
#include <QFile>
#include <QFileInfo>
#include <QFileOpenEvent>
#include <QHelpEvent>
#include <QIcon>
#include <QLibraryInfo>
#include <QMenu>
#include <QPainter>
#include <QScopeGuard>
#include <QScreen>
#include <QSplashScreen>
#include <QTimer>
#include <QToolTip>
#include <QtPlugin>

#include <cstring>
#include <QTextStream>

#include <algorithm>
#include <cmath>
#include <cstdio>
#include <limits>
#include <memory>
#include <utility>

#if defined(Q_OS_WIN)
#define NOMINMAX
#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#endif

#ifdef IMAGEVIEWER_VULKAN
#include <QVersionNumber>
#include <QVulkanInstance>
#include <rhi/qrhi.h>
#endif

// The reader of the PNG, JPEG, GIF and WebP images inside the files Qt reads for us, in place of
// Qt's own (qtimage.cpp, D-68, D-71).
Q_IMPORT_PLUGIN(OiioImagePlugin)

namespace {

constexpr int kWelcomeSide = 512; // the welcome screen's logo, logical pixels (the owner, D-113)
constexpr int kWelcomeMs = 2000;   // ...and how long it shows

// macOS delivers files opened from Finder as QFileOpenEvent, not argv. Until the window is shown
// (after the welcome screen's 2 s, D-113) the file waits, and then wins over the last image that
// would be reopened: Finder's file arrives as soon as the event loop runs.
class FileOpenFilter : public QObject {
public:
    explicit FileOpenFilter(ViewerWindow *window) : m_window(window) {}

    // The window is shown: from now on a file opens at once. The file that waited, if any.
    QString takeWaiting()
    {
        m_shown = true;
        return std::exchange(m_waiting, QString());
    }

protected:
    bool eventFilter(QObject *watched, QEvent *event) override
    {
        if (event->type() == QEvent::FileOpen) {
            const QString file = static_cast<QFileOpenEvent *>(event)->file();
            if (m_shown)
                m_window->openFile(file);
            else
                m_waiting = file;
            return true;
        }
        return QObject::eventFilter(watched, event);
    }

private:
    ViewerWindow *m_window;
    QString m_waiting;
    bool m_shown = false;
};

// Qt's tooltips, in the menus (Open Recent's paths) and the dialogs, hide after kTooltipTimeoutMs,
// as ours over the image do (the owner, D-154); Qt's own time grows with a long text's length. The
// macOS menu bar's are the system's own, out of reach.
class TooltipTimeout : public QObject {
protected:
    bool eventFilter(QObject *watched, QEvent *event) override
    {
        if (event->type() != QEvent::ToolTip || !watched->isWidgetType())
            return QObject::eventFilter(watched, event);
        auto *widget = static_cast<QWidget *>(watched);
        auto *menu = qobject_cast<QMenu *>(widget);
        if (!menu || !menu->toolTipsVisible()) {
            if (widget->toolTipDuration() <= 0)
                widget->setToolTipDuration(kTooltipTimeoutMs); // QWidget shows its own with it
            return QObject::eventFilter(watched, event);
        }
        // What QMenu itself does, with the time: a tooltip set on the row's action, never the one
        // Qt derives from its text.
        const auto *help = static_cast<QHelpEvent *>(event);
        QAction *action = menu->actionAt(help->pos());
        if (!action)
            return QObject::eventFilter(watched, event);
        const QString tip = action->toolTip();
        if (tip == QAction(action->text()).toolTip())
            QToolTip::hideText();
        else
            QToolTip::showText(help->globalPos(), tip, menu, menu->actionGeometry(action), kTooltipTimeoutMs);
        return true;
    }
};

// `imageviewer --info <file>`: decode headlessly and report what the colour
// pipeline sees. Used by CI smoke tests and for diagnosing files.
// With `thumbnail` > 0, the file decoded as the gallery does at that side (tests, diagnosis).
int printInfo(const QString &path, int thumbnail)
{
    QTextStream out(stdout);
    const Image image = thumbnail > 0 ? decodeThumbnailImage(path, thumbnail, 0)
                                      : decodeImage(path, 0, 0, true, false, nullptr, {}, true);
    if (!image.isValid()) {
        out << "error: " << image.error << Qt::endl;
        return 1;
    }
    out << "file:        " << path << '\n'
        << "codec:       " << image.codec << '\n'
        << "size:        " << image.width << 'x' << image.height << '\n'
        << "source:      " << image.sourceChannels << " ch, " << image.sourceBits << " bits"
        << (image.sourceFloat ? " float" : "") << (image.hasAlpha ? ", alpha" : "") << '\n'
        << "orientation: " << image.orientation << '\n'
        << "colour:      " << image.colour.description << (image.colour.isHdr() ? " [HDR]" : "") << '\n'
        << "max:         " << image.maxComponent << "x SDR white ("
        << image.maxComponent * color::kSdrReferenceWhiteNits << " nits)\n"
        << "decode:      " << QString::number(image.decodeMs, 'f', 1) << " ms\n";
    if (image.alternate) { // the other version of an image with a gain map (D-183), in the same terms
        const GainMapMix &mix = image.alternate->mix;
        const qfloat16 *pixel = image.alternatePixels->data();
        const float a = pixel[3];
        QCryptographicHash pixels(QCryptographicHash::Sha256);
        pixels.addData(QByteArrayView(reinterpret_cast<const char *>(pixel), qsizetype(image.alternatePixels->size() * sizeof(qfloat16))));
        out << "gain map:    " << gainMapTypeName(mix.type) << ", up to " << QString::number(mix.maxStops, 'f', 3) << " stops, headroom "
            << QString::number(mix.baseHeadroom, 'f', 3) << " to " << QString::number(mix.alternateHeadroom, 'f', 3) << '\n'
            << "alternate:   max " << mix.alternatePeak << ", pixel[0,0] " << (a > 0 ? float(pixel[0]) / a : 0.f) << ' '
            << (a > 0 ? float(pixel[1]) / a : 0.f) << ' ' << (a > 0 ? float(pixel[2]) / a : 0.f) << " a=" << a << ", pixels "
            << pixels.result().toHex() << '\n';
    } else if (image.gainMapProblem != GainMap::Problem::None) {
        static constexpr const char *kProblems[] = {"", "metadata", "image", "unsupported", "memory"};
        out << "gain map:    not used: " << kProblems[int(image.gainMapProblem)] << '\n';
    }
    if (const CameraInfo &c = image.camera; !c.isEmpty()) {
        QStringList parts;
        for (const QString &text : {c.make, c.model, c.lens})
            if (!text.isEmpty())
                parts << text;
        if (c.exposureTime > 0)
            parts << exposureTimeText(c.exposureTime, QLocale::c()) + QStringLiteral(" s");
        if (c.fNumber > 0)
            parts << QStringLiteral("f/") + QString::number(c.fNumber, 'f', 1);
        if (c.iso > 0)
            parts << QStringLiteral("ISO %1").arg(c.iso);
        if (c.focalLength > 0)
            parts << QString::number(c.focalLength, 'f', 0) + QStringLiteral(" mm");
        if (c.taken.isValid())
            parts << c.taken.toString(Qt::ISODate);
        out << "camera:      " << parts.join(QStringLiteral(" | ")) << '\n';
    }
    // Every pixel as decoded and converted, in one value: two files that hold the same image give the same one
    // on the same system (the exact comparisons of tests/smoke.sh, D-178); an animation's, with all its frames.
    QCryptographicHash pixels(QCryptographicHash::Sha256);
    const auto addPixels = [&pixels](const PixelBuffer &frame) {
        pixels.addData(QByteArrayView(reinterpret_cast<const char *>(frame->data()), qsizetype(frame->size() * sizeof(qfloat16))));
    };
    addPixels(image.pixels);
    if (const std::shared_ptr<Animation> &animation = image.animation) {
        // Every frame once, as the viewer plays them (at most 10 000).
        QStringList durations;
        Animation::Frame frame;
        QString error;
        int frames = 0;
        for (int i = 1; i <= 10000; ++i) {
            if (!animation->frame(i, &frame, &error)) {
                out << "error: frame " << i << ": " << error << Qt::endl;
                return 1;
            }
            if (frame.index == 0)
                break;
            frames = i;
            addPixels(frame.pixels);
        }
        QStringList firstPixels; // straight colour of pixel (0,0) of each frame, and its alpha below 1
        for (int i = 0; i <= frames && i < 8; ++i) {
            animation->frame(i, &frame, &error);
            durations << QString::number(frame.durationMs);
            const qfloat16 *p = frame.pixels->data();
            const float a = p[3];
            QStringList rgb;
            for (int c = 0; c < 3; ++c)
                rgb << QString::number(a > 0 ? float(p[c]) / a : 0.0f, 'f', 3);
            if (a < 1.0f)
                rgb << QStringLiteral("a=") + QString::number(a, 'f', 3);
            firstPixels << rgb.join(QLatin1Char(' '));
        }
        const QString more = frames >= 8 ? QStringLiteral(" ...") : QString();
        out << "frames:      " << frames + 1 << ", loops " << animation->loopCount() << ", ms "
            << durations.join(QLatin1Char(' ')) << more << '\n'
            << "frame px:    " << firstPixels.join(QStringLiteral(" | ")) << more << '\n';
    }
    out << "pixels:      " << pixels.result().toHex() << '\n';
    // First pixel in working units, useful for colour checks on synthetic files.
    const qfloat16 *pixel = image.pixels->data();
    const float a = pixel[3];
    out << "pixel[0,0]:  " << (a > 0 ? float(pixel[0]) / a : 0.f) << ' ' << (a > 0 ? float(pixel[1]) / a : 0.f) << ' '
        << (a > 0 ? float(pixel[2]) / a : 0.f) << " a=" << a << Qt::endl;
    return 0;
}


// Qt's plugins from this Qt's own plugin directory and the application's only, never from a
// directory in QT_PLUGIN_PATH (D-68): Qt asks a plugin library before OiioImagePlugin, a static
// one [code: qtbase v6.12.0 qfactoryloader.cpp, metaData()], so one of Qt's other image plugins
// there would decode what icon and cursor files embed. Called once the application exists:
// the platform's plugins, loaded with it, are not affected.
void ignorePluginPathVariable()
{
    const QStringList variable = qEnvironmentVariable("QT_PLUGIN_PATH").split(QDir::listSeparator(), Qt::SkipEmptyParts);
    if (variable.isEmpty())
        return;
    QStringList own; // the same directory may be in the variable too (aqtinstall's environment)
    for (const QString &dir : {QLibraryInfo::path(QLibraryInfo::PluginsPath), QCoreApplication::applicationDirPath()})
        own << QDir(dir).canonicalPath();
    QStringList added;
    for (const QString &dir : variable)
        if (const QString canonical = QDir(dir).canonicalPath(); !canonical.isEmpty() && !own.contains(canonical))
            added << canonical;
    QStringList paths = QCoreApplication::libraryPaths();
    paths.removeIf([&added](const QString &path) { return added.contains(QDir(path).canonicalPath()); });
    QCoreApplication::setLibraryPaths(paths);
}

// Modes that never open a window run on a QCoreApplication: no platform plugin is
// loaded, so they work headless (CI checks the packaged binaries this way).
bool isConsoleMode(int argc, char *argv[])
{
    for (int i = 1; i < argc; ++i) {
        const QByteArrayView arg(argv[i]);
        if (arg == "--") // everything after it is a file name
            return false;
        if (arg == "--info" || arg == "--formats" || arg == "--open-with" || arg == "-h" || arg == "--help" || arg == "--help-all" || arg == "-v"
            || arg == "--version")
            return true;
#if defined(Q_OS_WIN)
        if (arg == "-?") // QCommandLineParser's help option on Windows
            return true;
#endif
    }
    return false;
}

#if defined(Q_OS_WIN)
// ImageViewer.exe is a GUI-subsystem program: from a terminal its output would vanish.
// Console modes attach to the parent console when stdout is not already redirected.
void attachParentConsole()
{
    const HANDLE out = GetStdHandle(STD_OUTPUT_HANDLE);
    if ((out == nullptr || out == INVALID_HANDLE_VALUE) && AttachConsole(ATTACH_PARENT_PROCESS)) {
        FILE *stream = nullptr;
        freopen_s(&stream, "CONOUT$", "w", stdout);
        freopen_s(&stream, "CONOUT$", "w", stderr);
    }
}
#endif

// Parses an optional numeric option; a malformed value is an error, not a silent 0.
bool readNumber(const QCommandLineParser &parser, const QCommandLineOption &option, float *out)
{
    if (!parser.isSet(option))
        return true;
    bool ok = false;
    const float v = parser.value(option).toFloat(&ok);
    if (!ok || !std::isfinite(v)) {
        QTextStream(stderr) << "error: invalid number for --" << option.names().constFirst() << ": "
                            << parser.value(option) << Qt::endl;
        return false;
    }
    *out = v;
    return true;
}

} // namespace

int main(int argc, char *argv[])
{
    // The decode worker (D-38): no Qt application, no settings, nothing but the decode.
    if (argc >= 2 && std::strcmp(argv[1], "--decode-worker") == 0)
        return runDecodeWorker(argc, argv);
    const bool console = isConsoleMode(argc, argv);
#if defined(Q_OS_WIN)
    if (console)
        attachParentConsole();
#endif
    if (!console)
        ViewerWindow::prepareMenuBar(); // before the application object makes the menus (D-136)
    const std::unique_ptr<QCoreApplication> app = console ? std::make_unique<QCoreApplication>(argc, argv)
                                                          : std::make_unique<QApplication>(argc, argv);
    QCoreApplication::setApplicationName(QStringLiteral("ImageViewer"));
    QCoreApplication::setOrganizationName(QStringLiteral("Cristallumnis"));
    QCoreApplication::setOrganizationDomain(QStringLiteral("cristallumnis.com"));
    QCoreApplication::setApplicationVersion(QStringLiteral(IMAGEVIEWER_VERSION));
    ignorePluginPathVariable();
#ifndef Q_OS_MACOS
    // Not on macOS: Qt makes the application's icon the Dock's (NSApp.applicationIconImage), which
    // would replace the bundle's .icns, on Apple's grid, with the full-bleed PNG while it runs (D-78).
    if (!console)
        QGuiApplication::setWindowIcon(QIcon(QStringLiteral(":/imageviewer.png"))); // D-66
#endif
    // Runs after the viewer window (declared later, destroyed first) has waited for its last
    // decode, and before the application object goes.
    const auto decoders = qScopeGuard(&shutdownDecoders);

    QCommandLineParser parser;
    parser.setApplicationDescription(QStringLiteral("Image viewer with verifiable SDR/HDR colour fidelity."));
    parser.addHelpOption();
    parser.addVersionOption();
    const QCommandLineOption infoOption(QStringLiteral("info"),
                                        QStringLiteral("Decode the file, print what the colour pipeline sees, exit."));
    parser.addOption(infoOption);
    const QCommandLineOption thumbnailOption(QStringLiteral("thumbnail"),
                                             QStringLiteral("--info: decode as the gallery's thumbnail of this side does."),
                                             QStringLiteral("pixels"));
    parser.addOption(thumbnailOption);
    const QCommandLineOption formatsOption(QStringLiteral("formats"),
                                           QStringLiteral("Print the file formats each decoder of this build reads, exit."));
    parser.addOption(formatsOption);
    const QCommandLineOption openWithOption(
        QStringLiteral("open-with"),
        QStringLiteral("Print the applications the system offers for the file (default first) and, on Linux, "
                       "the command each would run, exit."));
    parser.addOption(openWithOption);
    const QCommandLineOption renderOption(
        QStringLiteral("render"),
        QStringLiteral("Fidelity harness: render the file offscreen 1:1, compare with the CPU reference, exit."));
    const QCommandLineOption outputOption(QStringLiteral("output"), QStringLiteral("--render output: sdr, edr, scrgb or pq."),
                                          QStringLiteral("mode"), QStringLiteral("sdr"));
    const QCommandLineOption whiteOption(QStringLiteral("white"), QStringLiteral("--render SDR white in nits (scrgb, pq)."),
                                         QStringLiteral("nits"));
    const QCommandLineOption peakOption(QStringLiteral("peak"),
                                        QStringLiteral("--render display peak in nits (scrgb, pq) or headroom (edr)."),
                                        QStringLiteral("value"));
    const QCommandLineOption exposureOption(QStringLiteral("exposure"), QStringLiteral("--render exposure in stops."),
                                            QStringLiteral("ev"));
    const QCommandLineOption noToneMapOption(QStringLiteral("no-tonemap"),
                                             QStringLiteral("--render: clip instead of BT.2390 tone mapping."));
    const QCommandLineOption toleranceOption(QStringLiteral("tolerance"),
                                             QStringLiteral("--render largest accepted error (default 0.001)."),
                                             QStringLiteral("value"));
    const QCommandLineOption pfmOption(QStringLiteral("pfm"), QStringLiteral("--render: write the GPU result as PFM."),
                                       QStringLiteral("file"));
    const QCommandLineOption panelCheckOption(
        QStringLiteral("panel-check"),
        QStringLiteral("Measure the information panels' contrast offscreen for --output, --white, --peak; exit."));
    const QCommandLineOption clipWarningOption(QStringLiteral("clip-warning"),
                                               QStringLiteral("--render: paint the pixels altered by clipping or tone mapping (#rrggbb)."),
                                               QStringLiteral("color"));
    // The quality checks on the image (D-169).
    const QCommandLineOption falseColorOption(QStringLiteral("false-color"), QStringLiteral("--render with False Color."));
    const QCommandLineOption gamutWarningOption(QStringLiteral("gamut-warning"),
                                                QStringLiteral("--render with the Gamut Warning: srgb, p3 or bt2020."),
                                                QStringLiteral("gamut"));
    const QCommandLineOption reduceOption(QStringLiteral("reduce"),
                                          QStringLiteral("--render --false-color drawn 1:n (1 to 4)."), QStringLiteral("n"));
    const QCommandLineOption gainMapOption(QStringLiteral("gain-map"),
                                           QStringLiteral("--render with the file's gain map, mixed for the output (D-183)."));
    parser.addOptions({renderOption, outputOption, whiteOption, peakOption, exposureOption, noToneMapOption, gainMapOption,
                       toleranceOption, pfmOption, panelCheckOption, clipWarningOption, falseColorOption, gamutWarningOption, reduceOption});
#ifdef IMAGEVIEWER_COMPARISON
    // A/B comparison (D-140): its harness.
    const QCommandLineOption compareOption(QStringLiteral("compare"), QStringLiteral("--render: B, compared with the file."),
                                           QStringLiteral("file"));
    const QCommandLineOption compareModeOption(QStringLiteral("compare-mode"),
                                               QStringLiteral("--compare mode: wipe, toggle, side or difference."),
                                               QStringLiteral("mode"));
    const QCommandLineOption compareSwapOption(QStringLiteral("compare-swap"), QStringLiteral("--compare: A and B swapped."));
    parser.addOptions({compareOption, compareModeOption, compareSwapOption});
#endif
    parser.addPositionalArgument(QStringLiteral("file"), QStringLiteral("Image or folder to open."));
    parser.process(*app);
    const QStringList files = parser.positionalArguments();
    if (parser.isSet(formatsOption)) {
        QTextStream out(stdout);
        for (const QString &line : formatReport())
            out << line << '\n';
        return 0;
    }

    if (parser.isSet(openWithOption)) {
        if (files.isEmpty()) {
            QTextStream(stderr) << "error: --open-with needs a file\n";
            return 2;
        }
        QTextStream out(stdout);
        const QString file = QFileInfo(files.first()).absoluteFilePath();
        for (const OpenWithApp &app : openWithApps(file))
            out << app.name << '\t' << app.id << '\t' << openWithCommand(app, file).join(QLatin1Char('|')) << '\n';
        return 0;
    }

    const bool harness = parser.isSet(renderOption);
    const bool panels = parser.isSet(panelCheckOption);
    if ((parser.isSet(infoOption) || harness) && files.isEmpty()) {
        QTextStream(stderr) << "error: --info and --render need a file\n\n" << parser.helpText();
        return 2;
    }
    if (parser.isSet(infoOption)) {
        int thumbnail = 0;
        if (parser.isSet(thumbnailOption)) {
            bool ok = false;
            thumbnail = parser.value(thumbnailOption).toInt(&ok);
            if (!ok || thumbnail <= 0 || thumbnail > 16384) {
                QTextStream(stderr) << "error: invalid number for --thumbnail: " << parser.value(thumbnailOption) << Qt::endl;
                return 2;
            }
        }
        return printInfo(files.first(), thumbnail);
    }

    QVulkanInstance *vulkan = nullptr;
#ifdef IMAGEVIEWER_VULKAN
    QVulkanInstance instance;
    instance.setExtensions(QRhiVulkanInitParams::preferredInstanceExtensions());
    instance.setApiVersion(QVersionNumber(1, 1));
    if (qEnvironmentVariable("IMAGEVIEWER_RHI") != QLatin1String("opengl") && instance.create())
        vulkan = &instance;
#endif

    if (harness || panels) {
        RenderOptions opt;
        opt.output = parser.value(outputOption).toLower();
        if (!readNumber(parser, whiteOption, &opt.white) || !readNumber(parser, peakOption, &opt.peak)
            || !readNumber(parser, exposureOption, &opt.exposureEv) || !readNumber(parser, toleranceOption, &opt.tolerance))
            return 2;
        opt.toneMap = !parser.isSet(noToneMapOption);
        opt.gainMap = parser.isSet(gainMapOption);
        opt.pfm = parser.value(pfmOption);
        if (parser.isSet(clipWarningOption)) {
            opt.clipColour = QColor::fromString(parser.value(clipWarningOption));
            if (!opt.clipColour.isValid()) {
                QTextStream(stderr) << "error: invalid color for --clip-warning: " << parser.value(clipWarningOption) << Qt::endl;
                return 2;
            }
        }
        opt.checks.falseColor = parser.isSet(falseColorOption);
        if (parser.isSet(gamutWarningOption)) {
            // In GamutTarget's order.
            const qsizetype gamut = QStringList{QStringLiteral("srgb"), QStringLiteral("p3"), QStringLiteral("bt2020")}
                                        .indexOf(parser.value(gamutWarningOption).toLower());
            if (gamut < 0) {
                QTextStream(stderr) << "error: unknown gamut " << parser.value(gamutWarningOption) << Qt::endl;
                return 2;
            }
            opt.checks.gamutWarning = true;
            opt.checks.target = GamutTarget(gamut);
        }
        if (parser.isSet(reduceOption)) {
            opt.reduce = parser.value(reduceOption).toInt();
            if (opt.reduce < 1 || opt.reduce > 4) {
                QTextStream(stderr) << "error: invalid number for --reduce: " << parser.value(reduceOption) << Qt::endl;
                return 2;
            }
        }
#ifdef IMAGEVIEWER_COMPARISON
        opt.compare = parser.value(compareOption); // A/B comparison (D-140)
        opt.compareMode = parser.value(compareModeOption);
        opt.compareSwap = parser.isSet(compareSwapOption);
        if (!panels && !opt.compare.isEmpty())
            return compareHarness(files.first(), opt, vulkan);
#endif
        return panels ? panelCheck(opt, vulkan) : renderHarness(files.first(), opt, vulkan);
    }

    // The interface only: --info and --render output stays English (tests parse it).
    const Settings settings = Settings::load();
    applyLanguage(settings.language);
    applyAppearance(settings.fontSize, settings.theme); // before the first widget (D-86, D-164)

    ViewerWindow window(vulkan);
    FileOpenFilter fileOpenFilter(&window);
    app->installEventFilter(&fileOpenFilter);
    TooltipTimeout tooltipTimeout;
    app->installEventFilter(&tooltipTimeout);
    const SessionState session = SessionState::load();
    const auto start = [&window, &fileOpenFilter, &session, &files, &settings] {
        window.showRestored(session);
        if (const QString opened = fileOpenFilter.takeWaiting(); !opened.isEmpty())
            window.openFile(opened);
        else if (!files.isEmpty())
            window.openFile(files.first());
        else if (settings.reopenLastImage && !session.lastFile.isEmpty() && QFileInfo::exists(session.lastFile))
            window.openFile(session.lastFile);
    };
    // The welcome screen (the owner, D-113): the application's logo, 512 logical pixels, in the
    // middle of the screen the window opens on, for 2 s before it; off by default.
    std::unique_ptr<QSplashScreen> welcome;
    if (settings.welcomeScreen) {
        QScreen *screen = QGuiApplication::primaryScreen();
        if (settings.rememberGeometry && session.geometry.isValid())
            if (QScreen *at = QGuiApplication::screenAt(session.geometry.center()))
                screen = at;
        const qreal dpr = screen ? screen->devicePixelRatio() : 1.0;
        QPixmap logo(QStringLiteral(":/imageviewer.png"));
        logo = logo.scaled(QSize(kWelcomeSide, kWelcomeSide) * dpr, Qt::KeepAspectRatio, Qt::SmoothTransformation);
        logo.setDevicePixelRatio(dpr);
        welcome = std::make_unique<QSplashScreen>(screen, logo, Qt::WindowStaysOnTopHint);
        welcome->setAttribute(Qt::WA_TranslucentBackground); // the logo's own shape, where the system composes windows
        welcome->show();
    }
    if (welcome)
        QTimer::singleShot(kWelcomeMs, &window, [&welcome, start] {
            welcome->close();
            welcome.reset();
            start();
        });
    else
        start();
    // For the tests (D-94): a tick every 20 ms, and a message when the event loop answers one more
    // than 100 ms late, that is, when the interface did not respond; render() names its own long
    // frames. Only with the category on.
    QTimer heartbeat;
    QElapsedTimer sinceTick;
    if (lcLatency().isDebugEnabled()) {
        QObject::connect(&heartbeat, &QTimer::timeout, [&sinceTick] {
            if (const qint64 late = sinceTick.restart() - 20; late > 100)
                qCDebug(lcLatency) << "the event loop answered" << late << "ms late";
        });
        sinceTick.start();
        heartbeat.start(20);
    }
    return app->exec();
}
