// The interface's icons (decision D-86), the application's theme (D-164) and the user's font size
// (D-85). Our icons are the same on Windows, macOS and Linux; everything else keeps each system's own
// look: its widget style, its palette, its windows and dialogs, its typeface; in the scheme of the theme
// chosen, light or dark, the system's own when the two agree, and Qt's own palette where the system
// refuses the scheme asked for (the owner, D-161, D-164).
#include "appearance.h"

#include "glyphs.h" // drawnIcon

#include <QAccessibilityHints>
#include <QApplication>
#include <QLoggingCategory>
#include <QStyleFactory>
#include <QStyleHints>
#include <QEvent>
#include <QFont>
#include <QFontInfo>
#include <QLabel>
#include <QLayout>
#include <QPainter>
#include <QPainterPath>
#include <QPalette>
#include <QPixmap>
#include <QProxyStyle>
#include <qpa/qwindowsysteminterface.h>
#include <QScreen>
#include <QStyle>
#include <QWidget>

#include <algorithm>
#include <optional>
#include <tuple>
#include <utility>

Q_LOGGING_CATEGORY(lcAppearance, "imageviewer.appearance", QtWarningMsg)

namespace {

const QColor kAccent(30, 100, 220); // the sapphire of the gallery's presets
const QColor kWarning(245, 166, 35);
const QColor kCritical(220, 53, 69);

QPen roundPen(const QColor &colour, qreal width)
{
    return QPen(colour, width, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin);
}

// The empty-field button of line edits: a cross cut out of a disc.
QIcon clearIcon(const QColor &colour)
{
    return drawnIcon(16, {16}, [colour](QPainter &p) {
        p.setPen(Qt::NoPen);
        p.setBrush(colour);
        p.drawEllipse(QPointF(8, 8), 6.5, 6.5);
        p.setCompositionMode(QPainter::CompositionMode_Clear);
        p.setPen(roundPen(Qt::black, 1.6));
        p.drawLine(QPointF(5.4, 5.4), QPointF(10.6, 10.6));
        p.drawLine(QPointF(10.6, 5.4), QPointF(5.4, 10.6));
    });
}

// The message boxes' signs, in fixed colours that read on light and dark windows, 64 logical
// pixels in every box (the owner, 2026-10-27), drawn on a 32-pixel grid.
QIcon questionIcon()
{
    return drawnIcon(32, {64}, [](QPainter &p) {
        p.setPen(Qt::NoPen);
        p.setBrush(kAccent);
        p.drawEllipse(QPointF(16, 16), 15, 15);
        p.setPen(roundPen(Qt::white, 3));
        p.setBrush(Qt::NoBrush);
        QPainterPath mark;
        mark.arcMoveTo(QRectF(11, 7, 10, 10), 160);
        mark.arcTo(QRectF(11, 7, 10, 10), 160, -200); // over the top and down the right side
        mark.quadTo(QPointF(16, 16.5), QPointF(16, 19.5));
        p.drawPath(mark);
        p.setPen(Qt::NoPen);
        p.setBrush(Qt::white);
        p.drawEllipse(QPointF(16, 24.5), 1.9, 1.9);
    });
}

QIcon informationIcon()
{
    return drawnIcon(32, {64}, [](QPainter &p) {
        p.setPen(Qt::NoPen);
        p.setBrush(kAccent);
        p.drawEllipse(QPointF(16, 16), 15, 15);
        p.setBrush(Qt::white);
        p.drawEllipse(QPointF(16, 9.5), 1.9, 1.9);
        p.setPen(roundPen(Qt::white, 3.2));
        p.drawLine(QPointF(16, 14.5), QPointF(16, 23.5));
    });
}

QIcon warningIcon()
{
    return drawnIcon(32, {64}, [](QPainter &p) {
        // A wide round-joined pen of the fill's colour rounds the triangle's corners.
        p.setPen(roundPen(kWarning, 3));
        p.setBrush(kWarning);
        p.drawPolygon(QPolygonF({QPointF(16, 3.5), QPointF(29.5, 27.5), QPointF(2.5, 27.5)}));
        const QColor mark(40, 30, 10);
        p.setPen(roundPen(mark, 3.2));
        p.drawLine(QPointF(16, 11), QPointF(16, 19));
        p.setPen(Qt::NoPen);
        p.setBrush(mark);
        p.drawEllipse(QPointF(16, 23.5), 1.9, 1.9);
    });
}

QIcon criticalIcon()
{
    return drawnIcon(32, {64}, [](QPainter &p) {
        p.setPen(Qt::NoPen);
        p.setBrush(kCritical);
        p.drawEllipse(QPointF(16, 16), 15, 15);
        p.setPen(roundPen(Qt::white, 3.2));
        p.drawLine(QPointF(11, 11), QPointF(21, 21));
        p.drawLine(QPointF(21, 11), QPointF(11, 21));
    });
}

QIcon messageIcon(QMessageBox::Icon icon)
{
    switch (icon) {
    case QMessageBox::Question: return questionIcon();
    case QMessageBox::Information: return informationIcon();
    case QMessageBox::Warning: return warningIcon();
    case QMessageBox::Critical: return criticalIcon();
    case QMessageBox::NoIcon: break;
    }
    return {};
}

// The system's own style (or the one named by -style or QT_STYLE_OVERRIDE), with our icons where
// it would take the system's, and one rule on its palette.
class AppStyle final : public QProxyStyle {
public:
    explicit AppStyle(QStyle *base = nullptr) : QProxyStyle(base) {} // none: the system's
    // Disabled text in one colour, the system's own for it (the owner, D-131): a disabled field's
    // placeholder (".jpg, .png, …", a shortcut field's) takes the palette's disabled text, as a
    // disabled spin box's value does, instead of the placeholder grey, darker on some systems. Qt
    // polishes the system's palette through the style, again at each change of the system's
    // theme, so the rule follows light and dark `[code: qapplication.cpp basePalette()]`.
    void polish(QPalette &palette) override
    {
        QProxyStyle::polish(palette);
        palette.setColor(QPalette::Disabled, QPalette::PlaceholderText, palette.color(QPalette::Disabled, QPalette::Text));
    }
    using QProxyStyle::polish; // its widget and application overloads, as they are

    QIcon standardIcon(StandardPixmap icon, const QStyleOption *option, const QWidget *widget) const override
    {
        switch (icon) {
        case SP_LineEditClearButton:
            return clearIcon((widget ? widget->palette() : QApplication::palette()).color(QPalette::PlaceholderText));
        case SP_MessageBoxQuestion: return messageIcon(QMessageBox::Question);
        case SP_MessageBoxInformation: return messageIcon(QMessageBox::Information);
        case SP_MessageBoxWarning: return messageIcon(QMessageBox::Warning);
        case SP_MessageBoxCritical: return messageIcon(QMessageBox::Critical);
        default: return QProxyStyle::standardIcon(icon, option, widget);
        }
    }

    int pixelMetric(PixelMetric metric, const QStyleOption *option, const QWidget *widget) const override
    {
        if (metric == PM_MessageBoxIconSize) // macOS's size on every system (the owner, 2026-10-27)
            return 64;
        return QProxyStyle::pixelMetric(metric, option, widget);
    }

    int styleHint(StyleHint hint, const QStyleOption *option, const QWidget *widget,
                  QStyleHintReturn *data) const override
    {
        if (hint == SH_DialogButtonBox_ButtonsHaveIcons) // some Linux desktops put the system's icons on buttons
            return 0;
        return QProxyStyle::styleHint(hint, option, widget, data);
    }
};

// Centres a message box's sign against the text beside it (the owner, 2026-10-27), where Qt keeps
// it at the top: on every show, as the box lays itself out again whenever its text, informative
// text or checkbox changes `[code: qmessagebox.cpp setupLayout()]`. macOS's own box places its
// sign itself.
class CentredSign final : public QObject {
public:
    using QObject::QObject;

    bool eventFilter(QObject *watched, QEvent *event) override
    {
        if (event->type() == QEvent::Show) {
            auto *box = static_cast<QWidget *>(watched);
            if (auto *sign = box->findChild<QLabel *>(QStringLiteral("qt_msgboxex_icon_label"), Qt::FindDirectChildrenOnly);
                sign && box->layout())
                box->layout()->setAlignment(sign, Qt::AlignLeft | Qt::AlignVCenter);
        }
        return false;
    }
};

// The system's fonts: the application's, and those it gives some widget classes of their own
// (on macOS menus, tooltips, lists and table headers). The class names are those Qt fills from
// the system's theme `[code: qapplication.cpp initializeWidgetFontHash()]`.
struct SystemFonts {
    QFont application;
    QList<std::pair<QByteArray, QFont>> classes;
};

const SystemFonts &systemFonts()
{
    static const SystemFonts fonts = [] { // read before the first change (applyAppearance())
        SystemFonts read{QApplication::font(), {}};
        for (const char *name : {"QMenu", "QMenuBar", "QMenuItem", "QMessageBox", "QLabel", "QTipLabel", "QTitleBar",
                                 "QStatusBar", "QMdiSubWindowTitleBar", "QDockWidgetTitle", "QPushButton", "QCheckBox",
                                 "QRadioButton", "QToolButton", "QAbstractItemView", "QListView", "QHeaderView",
                                 "QListBox", "QComboMenuItem", "QComboLineEdit", "QSmallFont", "QMiniFont"}) {
            const QFont font = QApplication::font(name); // the application's where the class has none
            if (font != read.application)
                read.classes.append({QByteArray(name), font});
        }
        return read;
    }();
    return fonts;
}

#ifndef Q_OS_MACOS
// Qt's own palette in `scheme`, Fusion's, as Qt gives it where the system's theme has none of its own
// (the GNOME family's themes of the other scheme) `[code: qplatformtheme.cpp qt_fusionPalette()]`; and
// disabled text's placeholder in disabled text's colour (D-131), which a palette set here keeps.
QPalette fusionPalette(Qt::ColorScheme scheme)
{
    const bool dark = scheme == Qt::ColorScheme::Dark;
    const QColor windowText = dark ? QColor(240, 240, 240) : QColor(Qt::black);
    const QColor window = dark ? QColor(50, 50, 50) : QColor(239, 239, 239);
    const QColor base = dark ? window.darker(140) : QColor(Qt::white);
    const QColor highlightedText = dark ? windowText : QColor(Qt::white);
    const QColor disabledText = dark ? QColor(130, 130, 130) : QColor(190, 190, 190);
    const QColor highlight(48, 140, 198), disabledHighlight(145, 145, 145);
    const QColor shade = window.darker(150), mid = window.darker(130), shadow = shade.darker(135);
    QPalette palette(windowText, window, window.lighter(150), shade, mid, windowText, base);
    palette.setBrush(QPalette::Midlight, mid.lighter(110));
    palette.setBrush(QPalette::Button, window);
    palette.setBrush(QPalette::Shadow, shadow);
    palette.setBrush(QPalette::HighlightedText, highlightedText);
    if (dark) // a lighter blue than Qt::blue on a dark window, as Qt's
        palette.setBrush(QPalette::Link, highlight);
    for (const QPalette::ColorGroup group : {QPalette::Active, QPalette::Inactive}) {
        palette.setBrush(group, QPalette::Highlight, highlight);
        palette.setBrush(group, QPalette::Accent, highlight);
    }
    for (const QPalette::ColorRole role : {QPalette::Text, QPalette::WindowText, QPalette::ButtonText, QPalette::PlaceholderText})
        palette.setBrush(QPalette::Disabled, role, disabledText);
    palette.setBrush(QPalette::Disabled, QPalette::Base, window);
    palette.setBrush(QPalette::Disabled, QPalette::Dark, QColor(209, 209, 209).darker(110));
    palette.setBrush(QPalette::Disabled, QPalette::Shadow, shadow.lighter(150));
    palette.setBrush(QPalette::Disabled, QPalette::Highlight, disabledHighlight);
    palette.setBrush(QPalette::Disabled, QPalette::Accent, disabledHighlight);
    QColor placeholder = windowText;
    placeholder.setAlpha(128);
    for (const QPalette::ColorGroup group : {QPalette::Active, QPalette::Inactive})
        palette.setBrush(group, QPalette::PlaceholderText, placeholder);
    return palette;
}
#endif

bool highContrast()
{
    return QGuiApplication::styleHints()->accessibility()->contrastPreference() == Qt::ContrastPreference::HighContrast;
}

// The theme in effect, and what made it so.
struct ThemeState {
    ThemeMode mode = ThemeMode::System;
    const Theme *active = &kDarkTheme;
    FontSize fontSize = FontSize::Small;
    bool imposed = false; // Qt's own palette, in Fusion, set by settle()
    bool pending = false; // a settle() is queued
    std::optional<std::tuple<ThemeMode, Qt::ColorScheme, bool>> settled; // what the last settle() saw
    std::function<void()> listener;
};

ThemeState &themeState()
{
    static ThemeState state;
    return state;
}

// The scheme asked of Qt for a theme chosen: none under ThemeMode::System, which follows the system's
// (Qt 6.8+: Unknown removes the request) `[code: qstylehints.cpp setColorScheme()]`.
Qt::ColorScheme requestedScheme(ThemeMode mode)
{
    switch (mode) {
    case ThemeMode::Light: return Qt::ColorScheme::Light;
    case ThemeMode::Dark: return Qt::ColorScheme::Dark;
    case ThemeMode::System: break;
    }
    return Qt::ColorScheme::Unknown;
}

// The theme `mode` gives now: the one chosen, or the system's scheme as Qt reports it. Where the system
// names none: under high contrast its own colours tell (Windows reports none then); elsewhere (a Linux
// desktop Qt knows no theme of) the dark theme, the application's look until 1.5.
const Theme &themeFor(ThemeMode mode)
{
    switch (mode) {
    case ThemeMode::Light: return kLightTheme;
    case ThemeMode::Dark: return kDarkTheme;
    case ThemeMode::System: break;
    }
    switch (QGuiApplication::styleHints()->colorScheme()) {
    case Qt::ColorScheme::Light: return kLightTheme;
    case Qt::ColorScheme::Dark: return kDarkTheme;
    case Qt::ColorScheme::Unknown: break;
    }
    return highContrast() && isLightPalette(QApplication::palette()) ? kLightTheme : kDarkTheme;
}

void applyFonts(FontSize size); // below

// Puts the application in the theme its mode gives now, once Qt has given what it was asked for: the
// system's own palette and style where they are of the theme's scheme ("soft", the owner); otherwise
// Qt's own palette of that scheme, in Fusion, which takes it ("hardcoded", the owner): Windows 10's
// style puts the light palette back under the dark scheme, a Linux desktop Qt knows no theme of ignores
// the request. Never on macOS, which gives every scheme asked for, nor under high contrast, the user's
// own colours. Done again whenever the system's scheme changes.
void settle()
{
    ThemeState &state = themeState();
    state.pending = false;
    const bool contrast = highContrast();
    const auto seen = std::make_tuple(state.mode, QGuiApplication::styleHints()->colorScheme(), contrast);
    if (state.settled == seen)
        return;
    state.settled = seen;
    bool restyled = false;
#ifndef Q_OS_MACOS
    if (state.imposed) { // the system's own palette and style again, to see what they give now
        QApplication::setPalette(QPalette()); // no role of ours: the theme's palette, as Qt keeps it
        QApplication::setStyle(new AppStyle);
        state.imposed = false;
        restyled = true;
    }
#endif
    const Theme &theme = themeFor(state.mode);
    const bool given = isPaletteOf(QApplication::palette(), theme);
#ifndef Q_OS_MACOS
    if (!given && !contrast) {
        QApplication::setPalette(fusionPalette(theme.scheme));
        QApplication::setStyle(new AppStyle(QStyleFactory::create(QStringLiteral("Fusion"))));
        state.imposed = true;
        restyled = true;
    }
#endif
    if (restyled && state.fontSize != FontSize::Small) // a style set gives back the system's fonts of the widget classes
        applyFonts(state.fontSize);
    state.active = &theme;
    static const char *const modes[] = {"following the system", "chosen", "chosen"};
    const char *const name = theme.scheme == Qt::ColorScheme::Light ? "light" : "dark";
    qCInfo(lcAppearance).noquote() << "theme:" << name << modes[int(state.mode)];
    qCInfo(lcAppearance).noquote() << QStringLiteral("%1 palette:").arg(QLatin1StringView(name))
                                   << (given            ? "the system's"
                                       : state.imposed ? "Qt's own, in Fusion"
                                       : contrast      ? "none, high contrast"
                                                       : "none"); // macOS, where its own platform does not give it
    if (state.listener)
        state.listener();
}

} // namespace

void applyAppearance(FontSize size, ThemeMode theme)
{
    // The scheme of the theme chosen (the owner, D-164; always the dark one until then, D-161): Qt's
    // request, which macOS gives to every window, its menus and its file dialog, Windows 11 and Linux's
    // GNOME family and KDE to every window Qt draws; a file dialog Windows or Linux draws keeps the
    // system's own scheme. Logged as Qt gives it, at once and at each change, and the theme settled
    // again at each change, once Qt has done its part.
    ThemeState &state = themeState();
    state.mode = theme;
    QStyleHints *hints = QGuiApplication::styleHints();
    QObject::connect(hints, &QStyleHints::colorSchemeChanged, qApp, [](Qt::ColorScheme scheme) {
        static const char *const names[] = {"unknown", "light", "dark"};
        qCInfo(lcAppearance).noquote() << "color scheme:" << names[int(scheme)];
        if (!std::exchange(themeState().pending, true))
            QMetaObject::invokeMethod(qApp, &settle, Qt::QueuedConnection);
    });
    hints->setColorScheme(requestedScheme(theme));
#ifndef Q_OS_MACOS
    // The theme's change delivered before the palette is read. Not on macOS, which gives every scheme
    // asked for, and where an event delivered now (a file to open) would find no window yet.
    QWindowSystemInterface::flushWindowSystemEvents(QEventLoop::ExcludeUserInputEvents);
#endif
    QApplication::setStyle(new AppStyle); // the application owns it
    static const char *const names[] = {"unknown", "light", "dark"};
    qCInfo(lcAppearance).noquote() << "color scheme:" << names[int(hints->colorScheme())];
    settle();
    // After the style: setting one gives back the system's fonts of the widget classes, which
    // the font size reads first.
    applyFontSize(size);
}

void applyTheme(ThemeMode theme)
{
    ThemeState &state = themeState();
    if (theme == state.mode)
        return;
    state.mode = theme;
    QGuiApplication::styleHints()->setColorScheme(requestedScheme(theme));
#ifndef Q_OS_MACOS
    QWindowSystemInterface::flushWindowSystemEvents(QEventLoop::ExcludeUserInputEvents);
#endif
    settle(); // and again if the system gives its scheme later (colorSchemeChanged)
}

const Theme &activeTheme()
{
    return *themeState().active;
}

void setThemeListener(std::function<void()> listener)
{
    themeState().listener = std::move(listener);
}

void applyFontSize(FontSize size)
{
    systemFonts(); // read before the first change
    ThemeState &state = themeState();
    if (size == state.fontSize)
        return;
    state.fontSize = size;
    applyFonts(size);
}

namespace {

void applyFonts(FontSize size)
{
    // Small is the system's own fonts, untouched; Medium and Large add 2 and 4 pixels (the
    // owner's choice, D-85) to each of them, on whatever unit the system gave it in.
    const SystemFonts &system = systemFonts();
    const int extra = size == FontSize::Large ? 4 : size == FontSize::Medium ? 2 : 0;
    const QScreen *screen = QGuiApplication::primaryScreen();
    const qreal dpi = screen ? screen->logicalDotsPerInchY() : 96.0;
    const auto grown = [extra, dpi](QFont font) {
        if (font.pixelSize() > 0)
            font.setPixelSize(font.pixelSize() + extra);
        else
            font.setPointSizeF(font.pointSizeF() + extra * 72.0 / dpi);
        return font;
    };
    // The widgets', and the panels' over the image (QGuiApplication::font()); it clears the
    // classes' fonts, which follow.
    QApplication::setFont(grown(system.application));
    for (const auto &[name, font] : system.classes)
        QApplication::setFont(grown(font), name.constData());
}

} // namespace

qreal fontScale()
{
    return qreal(QFontInfo(QApplication::font()).pixelSize()) / std::max(1, QFontInfo(systemFonts().application).pixelSize());
}

void setMessageIcon(QMessageBox &box, QMessageBox::Icon icon)
{
#if defined(Q_OS_MACOS)
    // macOS's own box (NSAlert) shows the system's sign for a standard icon, and a picture as it is.
    const int size = box.style()->pixelMetric(QStyle::PM_MessageBoxIconSize, nullptr, &box);
    box.setIconPixmap(messageIcon(icon).pixmap(QSize(size, size), std::max(box.devicePixelRatio(), 2.0)));
#else
    // Qt's own box, whose sign comes from the style (AppStyle); the standard icon also keeps
    // Windows' sound for warnings and errors.
    box.setIcon(icon);
#endif
    box.installEventFilter(new CentredSign(&box)); // also for a box of Qt's own on macOS (rich text)
}

QIcon searchIcon(const QColor &colour)
{
    return drawnIcon(16, {16}, [colour](QPainter &p) {
        p.setPen(roundPen(colour, 1.6));
        p.setBrush(Qt::NoBrush);
        p.drawEllipse(QPointF(6.75, 6.75), 4.75, 4.75);
        p.setPen(roundPen(colour, 2.1));
        p.drawLine(QPointF(10.4, 10.4), QPointF(14, 14));
    });
}
