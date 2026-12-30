// ViewerWindow, part 9: the toolbars over the image (D-08: gathered from overlays.cpp and
// playback.cpp). The toolbar at the top (D-87, D-112): the commands the user chose, as buttons, each
// run through run() as a key's (D-85), and the "…" panel of what a narrow window cannot hold
// (D-113); the slideshow's toolbar (D-65): stop, then pause or play, in the same look, a Toolbar of
// its own (the owner, D-113); and the hiding of the toolbars, the gallery, the information bar and
// the information panel while the pointer is still (AutoHide), after the one delay of the settings.
// At the top, the toolbar first, then the information bar, then the slideshow's toolbar, which shows only
// while the toolbar does not hold the slideshow's buttons: never two controls for one thing at once
// (the owner, D-112). What hides by itself gives its place to what is below or above it, as when it
// is switched off (the owner, D-113). And the tooltips over the image, drawn by us (D-116): a
// button's, a gallery thumbnail's (its file's facts), a picker value's.
#include "viewer.h"

#include "openwith.h"

#include <QApplication>
#include <QCursor>
#include <QFileInfo>
#include <QFontMetricsF>
#include <QGuiApplication>
#include <QLoggingCategory>
#include <QMenu>
#include <QMetaEnum>
#include <QPainter>

#include <algorithm>
#include <cmath>

namespace {

constexpr int kSlideshowPause = 1000; // the id of the slideshow's own pause or play, on either bar
constexpr double kPointerBody = 16.0; // below the pointer's hot spot, its arrow or hand: a tooltip goes under it

} // namespace

// Each tooltip of ours as it is drawn, its lines joined by " / ": the tests read it (D-124).
Q_LOGGING_CATEGORY(lcTooltip, "imageviewer.tooltip", QtWarningMsg)

std::optional<Glyph> ViewerWindow::glyphFor(Command command)
{
    switch (command) {
    case Command::Open: return Glyph::Open;
    case Command::OpenRecent: return Glyph::OpenRecent;
    case Command::ShowInFolder: return Glyph::ShowInFolder;
    case Command::OpenWith: return Glyph::OpenWith;
    case Command::CopyImage: return Glyph::CopyImage;
    case Command::CopyPath: return Glyph::CopyPath;
    case Command::Rename: return Glyph::Rename;
    case Command::MoveToTrash: return Glyph::MoveToTrash;
    case Command::DeletePermanently: return Glyph::DeletePermanently;
    case Command::UndoTrash: return Glyph::UndoTrash;
    case Command::Settings: return Glyph::Settings;
    case Command::Quit: return Glyph::Quit;
    case Command::Previous: return Glyph::Previous;
    case Command::Next: return Glyph::Next;
    case Command::First: return Glyph::First;
    case Command::Last: return Glyph::Last;
    case Command::ZoomIn: return Glyph::ZoomIn;
    case Command::ZoomOut: return Glyph::ZoomOut;
    case Command::Fit: return Glyph::Fit;
    case Command::FitWidth: return Glyph::FitWidth;
    case Command::FitHeight: return Glyph::FitHeight;
    case Command::Fill: return Glyph::Fill;
    case Command::ActualSize: return Glyph::ActualSize;
    case Command::LockZoom: return Glyph::LockZoom;
    case Command::FullScreen: return Glyph::FullScreen;
    case Command::Minimize: return Glyph::Minimize;
    case Command::Info: return Glyph::Info;
    case Command::InfoBar: return Glyph::InfoBar;
    case Command::GridLines: return Glyph::GridLines;
    case Command::Checkerboard: return Glyph::Checkerboard;
    case Command::Gallery: return Glyph::Gallery;
    case Command::RotateClockwise: return Glyph::RotateClockwise;
    case Command::RotateCounterclockwise: return Glyph::RotateCounterclockwise;
    case Command::FlipHorizontal: return Glyph::FlipHorizontal;
    case Command::FlipVertical: return Glyph::FlipVertical;
    case Command::ColorPicker: return Glyph::ColorPicker;
    case Command::Magnifier: return Glyph::Magnifier;
#ifdef IMAGEVIEWER_COMPARISON
    case Command::Comparison: return Glyph::Compare; // A/B comparison (D-140): its menu
    case Command::Compare: // ... in it
    case Command::CompareWipe:
    case Command::CompareToggle:
    case Command::CompareSideBySide:
    case Command::CompareDifference:
    case Command::LoadComparisonA:
    case Command::LoadComparisonB:
    case Command::SwapComparison: break;
#endif
    case Command::ExposureUp: return Glyph::ExposureUp;
    case Command::ExposureDown: return Glyph::ExposureDown;
    case Command::ExposureReset: return Glyph::ExposureReset;
    case Command::ToneMap: return Glyph::ToneMap;
    case Command::ClipWarning: return Glyph::ClipWarning;
    case Command::FalseColor: return Glyph::FalseColor;
    case Command::GamutWarning: return Glyph::GamutWarning;
    case Command::Waveform: return Glyph::Waveform;
    case Command::PlayPause: return Glyph::PlayPause;
    case Command::PreviousFrame: return Glyph::PreviousFrame;
    case Command::NextFrame: return Glyph::NextFrame;
    case Command::Slideshow: return Glyph::Slideshow;
    // A submenu's own item, the toolbar itself, the Help menu's, the Settings window's: not buttons.
    case Command::ClearRecent:
    case Command::RestoreDefaults:
    case Command::OpenWithOther:
    case Command::ShowGridLines: // the keys of the grid lines' button's menu (D-135)
    case Command::MoreGridLines:
    case Command::FewerGridLines:
    case Command::Toolbar:
    case Command::FillScreen: // macOS's Window menu's (D-152)
    case Command::CenterWindow:
    case Command::About:
    case Command::CheckForUpdates:
    case Command::AboutQt: break;
    }
    return std::nullopt;
}

QString ViewerWindow::buttonName(Command command) const
{
    // The menu's name (the owner: one name for a command wherever it shows), without the "…" that
    // says a menu item opens a dialog.
    QString name = commandText(command);
    if (name.endsWith(QChar(0x2026)))
        name.chop(1);
    return name;
}

Toolbar::Look ViewerWindow::toolbarLook() const
{
    Toolbar::Look look;
    look.devicePixelRatio = devicePixelRatio();
    look.names = m_settings.toolbarNames;
    look.panel = m_settings.panelBackground(activeTheme());
    look.ink = m_settings.panelText(activeTheme().valueGrey);
    look.on = m_settings.highlightTile(activeTheme(), false); // as the gallery's current thumbnail and hovered one (D-114)
    look.hover = m_settings.highlightTile(activeTheme(), true);
    look.font = QGuiApplication::font(); // the panels' own, the names a little smaller
    if (look.font.pointSizeF() > 0)
        look.font.setPointSizeF(look.font.pointSizeF() * 0.85);
    else
        look.font.setPixelSize(std::max(8, int(std::lround(look.font.pixelSize() * 0.85))));
    look.radius = kPanelRadius;
    return look;
}

QList<Toolbar::Button> ViewerWindow::mainToolbarButtons() const
{
    const QMetaEnum names = QMetaEnum::fromType<Command>();
    QList<Toolbar::Button> buttons;
    for (const QString &name : m_settings.toolbarButtons) {
        if (name == Settings::kToolbarSeparator) {
            Toolbar::Button separator;
            separator.separator = true;
            buttons.append(separator);
            continue;
        }
        bool known = false;
        const auto command = Command(names.keyToValue(name.toLatin1().constData(), &known));
        const std::optional<Glyph> glyph = known ? glyphFor(command) : std::nullopt;
        if (!glyph)
            continue; // a command of another version, or none
        if (command == Command::Slideshow && m_slideshow.running()) {
            for (Toolbar::Button button : slideshowBarButtons()) // stop, then pause or play (the owner)
                buttons.append(button);
            continue;
        }
        bool checkable = false;
        const bool checked = isCommandChecked(command, &checkable);
        // A button that opens a menu, its own command without a key, names the key of what it stands for:
        // "Grid Lines (L)" (the owner, D-142).
        QString shortcut = shortcutText(command);
        if (shortcut.isEmpty() && command == Command::GridLines)
            shortcut = shortcutText(Command::ShowGridLines);
#ifdef IMAGEVIEWER_COMPARISON
        if (shortcut.isEmpty() && command == Command::Comparison) // A/B comparison (D-140): "A/B Comparison (A)"
            shortcut = shortcutText(Command::Compare);
#endif
        // Settings and Quit, the last group, stay on the bar when "…" takes others (the owner, D-115).
        buttons.append({int(command), *glyph, buttonName(command), isCommandEnabled(command), checkable && checked,
                        false, shortcut, command == Command::Settings || command == Command::Quit});
    }
    return buttons;
}

QList<Toolbar::Button> ViewerWindow::slideshowBarButtons() const
{
    const bool paused = m_slideshow.paused();
    //: The toolbar's button that ends the running slideshow.
    return {{int(Command::Slideshow), Glyph::Stop, tr("Stop"), true, false, false, shortcutText(Command::Slideshow)},
            //: The toolbar's button that resumes the paused slideshow.
            {kSlideshowPause, paused ? Glyph::Play : Glyph::Pause, paused ? tr("Play") : buttonName(Command::PlayPause),
             true, false, false, shortcutText(Command::PlayPause)}};
}

void ViewerWindow::updateMainToolbar()
{
    if (!m_rendererReady)
        return;
    if (m_settings.showToolbar) {
        m_mainToolbar.setLook(toolbarLook());
        m_mainToolbar.setButtons(mainToolbarButtons());
        m_mainToolbar.layout(width() - 2 * kComponentSpacing);
    }
    const bool shown = m_settings.showToolbar && !m_mainToolbarHide.hidden();
    const QImage bar = shown ? m_mainToolbar.texture() : QImage();
    if (const qint64 key = bar.isNull() ? 0 : bar.cacheKey(); key != m_mainToolbarTexture) {
        m_mainToolbarTexture = key;
        m_renderer.setOverlay(Renderer::ToolbarLayer, bar);
        requestUpdate();
    }
    if (const bool inToolbar = slideshowInMainToolbar(); inToolbar != m_slideshowInMainToolbar) {
        m_slideshowInMainToolbar = inToolbar;
        updateSlideshowToolbar();
    }
}

QRectF ViewerWindow::mainToolbarRect() const
{
    if (!m_settings.showToolbar || m_mainToolbarHide.hidden() || m_mainToolbar.size().isEmpty())
        return {};
    // Centred at the top margin (D-60), in whole device pixels: its texture is sampled 1:1.
    const double dpr = devicePixelRatio();
    const QSizeF size((m_mainToolbar.size() * dpr).toSize());
    return QRectF(QPointF(std::round((deviceSize().width() - size.width()) / 2.0), std::round(kComponentSpacing * dpr)), size);
}

double ViewerWindow::mainToolbarReserve() const
{
    // What it takes from the window's top while it shows: hidden by itself, its place goes to what is
    // below it, as when it is switched off (the owner, D-113).
    const QRectF bar = mainToolbarRect();
    return bar.isEmpty() ? 0.0 : bar.height() / devicePixelRatio() + kComponentSpacing;
}

int ViewerWindow::mainToolbarAt(const QPointF &position) const
{
    const QRectF rect = mainToolbarRect();
    if (rect.isEmpty())
        return -1;
    const double dpr = devicePixelRatio();
    return m_mainToolbar.buttonAt((position * dpr - rect.topLeft()) / dpr);
}

void ViewerWindow::setMainToolbarHover(int id)
{
    if (!m_mainToolbar.setHover(id))
        return;
    hideTip(TipSource::Toolbar);
    if (id != -1)
        m_tooltipTimer.start(kTooltipDelayMs);
    else if (m_slideshowBar.hover() == -1)
        m_tooltipTimer.stop();
    updateCursor();
    updateMainToolbar();
}

void ViewerWindow::setSlideshowBarHover(int id)
{
    if (!m_slideshowBar.setHover(id))
        return;
    hideTip(TipSource::Toolbar);
    if (id != -1)
        m_tooltipTimer.start(kTooltipDelayMs);
    else if (m_mainToolbar.hover() == -1)
        m_tooltipTimer.stop();
    updateCursor();
    updateSlideshowToolbar();
}

void ViewerWindow::showTip(TipSource source, const QString &text, const QRectF &anchor, TipPlace place)
{
    if (!m_rendererReady || text.isEmpty())
        return;
    if (source == m_tipExpired && text == m_tipExpiredText)
        return; // timed out: not again while the pointer stays on what it names (D-154)
    // Its time from when it shows, not from the pointer's last move nor from its text completed
    // (a thumbnail's facts arriving): what it names changing hides it first (hideTip()).
    if (source != m_tipSource)
        m_tipExpiry.start(kTooltipTimeoutMs);
    const bool redraw = source != m_tipSource || text != m_tipText || m_tipSize.isEmpty() || m_tipDpr != devicePixelRatio();
    m_tipSource = source;
    m_tipAnchor = anchor;
    m_tipPlace = place;
    if (redraw) {
        // The panels' background with the hover's colour over it, as a hovered button or thumbnail.
        m_tipText = text;
        const QFont font = QGuiApplication::font();
        const QFontMetricsF metrics(font);
        const QStringList lines = text.split(QLatin1Char('\n'));
        double width = 0;
        for (const QString &line : lines)
            width = std::max(width, metrics.horizontalAdvance(line));
        const double padX = 8.0, padY = 4.0, line = metrics.height();
        const QSizeF logical(std::ceil(width + 2 * padX), std::ceil(lines.size() * line + 2 * padY));
        const qreal dpr = devicePixelRatio();
        QImage tip = overlayCanvas(logical, dpr);
        {
            QPainter painter(&tip);
            painter.setRenderHint(QPainter::Antialiasing);
            painter.setPen(Qt::NoPen);
            const QRectF box(QPointF(0, 0), logical);
            const double radius = std::min(kPanelRadius, logical.height() / 2);
            painter.setBrush(m_settings.panelBackground(activeTheme()));
            painter.drawRoundedRect(box, radius, radius);
            painter.setBrush(m_settings.highlightTile(activeTheme(), true));
            painter.drawRoundedRect(box, radius, radius);
            painter.setFont(font);
            painter.setPen(m_settings.panelText(activeTheme().valueGrey));
            for (qsizetype i = 0; i < lines.size(); ++i)
                painter.drawText(QRectF(padX, padY + i * line, logical.width() - 2 * padX, line),
                                 Qt::AlignLeft | Qt::AlignVCenter, lines.at(i));
        }
        m_tipSize = tip.size();
        m_tipDpr = dpr;
        m_renderer.setOverlay(Renderer::TooltipLayer, tip);
        qCDebug(lcTooltip).noquote() << "tooltip:" << lines.join(QStringLiteral(" / "));
    }
    requestUpdate();
}

void ViewerWindow::hideTip(TipSource source)
{
    // The pointer has left what a timed-out tooltip named: it may show again (D-154).
    if (source == TipSource::None || source == m_tipExpired) {
        m_tipExpired = TipSource::None;
        m_tipExpiredText.clear();
    }
    if (m_tipSource == TipSource::None || (source != TipSource::None && source != m_tipSource))
        return;
    m_tipExpiry.stop();
    m_tipSource = TipSource::None;
    m_tipText.clear();
    m_tipSize = QSize();
    if (m_rendererReady)
        m_renderer.setOverlay(Renderer::TooltipLayer, QImage());
    requestUpdate();
}

void ViewerWindow::redrawTip()
{
    // Its colours are the theme's (D-164): a tooltip shown while the application changes theme (Follow
    // system, the system switching scheme) is drawn again, where it is and for the time it has left.
    if (m_tipSource == TipSource::None)
        return;
    m_tipSize = QSize();
    const QString text = m_tipText;
    showTip(m_tipSource, text, m_tipAnchor, m_tipPlace);
}

void ViewerWindow::tipExpired()
{
    // Hidden after kTooltipTimeoutMs, as every tooltip of the application (the owner, D-154), and not
    // shown again while the pointer stays on what it names: hideTip() for its source forgets it.
    const TipSource source = m_tipSource;
    const QString text = m_tipText;
    hideTip();
    m_tipExpired = source;
    m_tipExpiredText = text;
    qCDebug(lcTooltip) << "tooltip timed out";
}

QRectF ViewerWindow::tipRect() const
{
    if (m_tipSource == TipSource::None || m_tipSize.isEmpty())
        return {};
    const double dpr = devicePixelRatio();
    const QSizeF size = QSizeF(m_tipSize) / dpr;
    QPointF at;
    switch (m_tipPlace) {
    case TipPlace::Below: at = QPointF(m_tipAnchor.center().x() - size.width() / 2, m_tipAnchor.bottom() + kComponentSpacing); break;
    case TipPlace::Above:
        at = QPointF(m_tipAnchor.center().x() - size.width() / 2, m_tipAnchor.top() - kComponentSpacing - size.height());
        break;
    case TipPlace::Pointer: at = m_tipAnchor.topLeft() + QPointF(kComponentSpacing, kPointerBody + kComponentSpacing); break;
    }
    // Within the window's margins, as every component over the image (D-149).
    at.setX(std::clamp(at.x(), kComponentSpacing, std::max(kComponentSpacing, width() - kComponentSpacing - size.width())));
    at.setY(std::clamp(at.y(), kComponentSpacing, std::max(kComponentSpacing, height() - kComponentSpacing - size.height())));
    return QRectF(QPointF(std::round(at.x() * dpr), std::round(at.y() * dpr)), QSizeF(m_tipSize));
}

void ViewerWindow::showPendingTip()
{
    if (m_mainToolbar.hover() != -1 || m_slideshowBar.hover() != -1) {
        showToolbarTooltip();
        return;
    }
    const int slot = m_gallery.hover();
    const int file = slot >= 0 ? m_gallery.fileAt(slot) : -1;
    if (file < 0 || !galleryShown() || !m_settings.galleryTooltips || QApplication::activePopupWidget())
        return;
    showTip(TipSource::Gallery, galleryTipText(file), m_gallery.slotRect(slot), TipPlace::Above);
}

void ViewerWindow::showToolbarTooltip()
{
    // The hovered button's name and key, below it, on either bar.
    const bool main = m_mainToolbar.hover() != -1;
    const Toolbar &bar = main ? m_mainToolbar : m_slideshowBar;
    const int id = bar.hover();
    const Toolbar::Button *button = bar.button(id);
    const QRectF rect = main ? mainToolbarRect() : slideshowToolbarRect();
    if (!button || rect.isEmpty() || QApplication::activePopupWidget())
        return;
    //: The toolbar's "…" button, which holds the buttons a narrow window cannot show.
    QString text = id == Toolbar::kMore ? tr("More") : button->name;
    if (!button->shortcut.isEmpty())
        //: A toolbar button's tooltip: %1 its name, %2 its keyboard shortcut, e.g. "Gallery (G)".
        text = tr("%1 (%2)").arg(text, button->shortcut);
    // Below its button, kComponentSpacing under the bar (D-149).
    const double dpr = devicePixelRatio();
    const QRectF square = bar.buttonRect(id);
    showTip(TipSource::Toolbar, text, QRectF(rect.left() / dpr + square.left(), rect.top() / dpr, square.width(), rect.height() / dpr),
            TipPlace::Below);
}

void ViewerWindow::toolbarButtonClicked(int id)
{
    // A button of either bar, or a row of the "…" menu.
    hideTip();
    m_tooltipTimer.stop();
    if (id == Toolbar::kMore) {
        if (const QRectF bar = mainToolbarRect(); bar.isValid()) { // its menu below it, its right edge under the button's
            // A menu opened from the toolbar: the menus' spacing below it (the owner, D-152).
            const double dpr = devicePixelRatio();
            showMoreMenu(mapToGlobal(QPointF(bar.left() / dpr + m_mainToolbar.buttonRect(Toolbar::kMore).right(),
                                             bar.bottom() / dpr + MenuStyle::kMenuSpacing).toPoint()));
        }
        return;
    }
    if (id == kSlideshowPause) {
        run(Command::PlayPause);
    } else if ((Command(id) == Command::OpenWith || Command(id) == Command::OpenRecent || Command(id) == Command::GridLines
#ifdef IMAGEVIEWER_COMPARISON
                || Command(id) == Command::Comparison // A/B comparison (D-140)
#endif
                )
               && mainToolbarRect().isValid()) {
        if (isCommandEnabled(Command(id))) { // its menu below its button, MenuStyle::kMenuSpacing under the bar, as "…"'s (D-148, D-152)
            const QRectF bar = mainToolbarRect();
            const QRectF button = m_mainToolbar.buttonRect(id);
            const double dpr = devicePixelRatio();
            const double left = button.isEmpty() ? bar.right() / dpr - 4 : bar.left() / dpr + button.left();
            const QPoint at = mapToGlobal(QPointF(left, bar.bottom() / dpr + MenuStyle::kMenuSpacing).toPoint());
            if (Command(id) == Command::OpenWith)
                showOpenWithMenu(at);
            else if (Command(id) == Command::GridLines)
                showGridLinesMenu(at); // the grid lines' choices (the owner, D-135)
#ifdef IMAGEVIEWER_COMPARISON
            else if (Command(id) == Command::Comparison)
                showComparisonMenu(at); // A/B comparison (D-140): its modes
#endif
            else
                showRecentMenu(at);
        }
    } else if (id >= 0) {
        run(Command(id));
    }
}

void ViewerWindow::showMoreMenu(const QPoint &topRight)
{
    // The buttons a narrow window cannot hold (D-113), as the rows of a menu of ours (D-148): each its
    // glyph, name and key as on the bar, a switch's disc while it is on; a button that opens a menu opens
    // it as a submenu, the context menu's own. "…" shows it is open meanwhile.
    QMenu menu;
    for (const Toolbar::Button &b : m_mainToolbar.overflow()) {
        QMenu *submenu = nullptr;
        switch (Command(b.id)) {
        case Command::OpenRecent:
            fillRecentMenu(submenu = addSubmenu(&menu, b.name, b.glyph));
            break;
        case Command::OpenWith:
            submenu = addSubmenu(&menu, b.name, b.glyph);
            connect(submenu, &QMenu::aboutToShow, this, [this, submenu] { // the applications, as it opens
                if (submenu->isEmpty())
                    fillOpenWithMenu(submenu);
            });
            break;
        case Command::GridLines:
            fillGridLinesMenu(submenu = addSubmenu(&menu, b.name, b.glyph), false);
            break;
#ifdef IMAGEVIEWER_COMPARISON
        case Command::Comparison: // A/B comparison (D-140)
            fillComparisonMenu(submenu = addSubmenu(&menu, b.name, b.glyph));
            break;
#endif
        default: break;
        }
        if (submenu) {
            submenu->setEnabled(b.enabled);
            continue;
        }
        // The key as the bar's tooltip names it, after a tab: shown, never taken (the window's, D-136).
        QAction *action = menu.addAction(b.shortcut.isEmpty() ? b.name : b.name + QLatin1Char('\t') + b.shortcut);
        MenuStyle::setGlyph(action, b.glyph);
        action->setEnabled(b.enabled);
        action->setCheckable(b.on);
        action->setChecked(b.on);
        connect(action, &QAction::triggered, this, [this, id = b.id] { m_menuChoice = [this, id] { toolbarButtonClicked(id); }; });
    }
    if (menu.isEmpty())
        return;
    // Its right edge at `topRight`, within the screen (QMenu keeps it there).
    styleMenu(menu);
    const QPoint at(topRight.x() - menu.sizeHint().width(), topRight.y());
    m_mainToolbar.setMenuOpen(true);
    updateMainToolbar();
    popUpMenu(menu, at);
    m_mainToolbar.setMenuOpen(false);
    updateMainToolbar();
}

void ViewerWindow::fillOpenWithMenu(QMenu *menu)
{
    // The applications are looked up when the menu opens (a scan of the system's registry).
    const QString file = m_image.path;
    const QList<OpenWithApp> apps = openWithApps(file);
    for (const OpenWithApp &app : apps) {
        QString label = app.name;
        label.replace(QLatin1Char('&'), QStringLiteral("&&")); // not a mnemonic
        connect(menu->addAction(label), &QAction::triggered, this, [this, app, file] {
            m_menuChoice = [this, app, file] {
                if (!openWith(app, file))
                    showNotice(tr("Cannot start “%1”.").arg(app.name));
            };
        });
    }
    if (apps.isEmpty())
        menu->addAction(tr("No applications found"))->setEnabled(false);
    menu->addSeparator();
    addCommand(menu, Command::OpenWithOther);
}

void ViewerWindow::showOpenWithMenu(const QPoint &globalPos)
{
    QMenu menu;
    fillOpenWithMenu(&menu);
    popUpMenu(menu, globalPos);
}

void ViewerWindow::toggleMainToolbar()
{
    savePreference([on = !m_settings.showToolbar](Settings &s) { s.showToolbar = on; });
    setMainToolbarHover(-1);
    m_mainToolbarHide.show();
    updateMainToolbar();
    updateOverlay(); // the information bar and the slideshow's toolbar move down below it, or back up
    requestUpdate();
}

bool ViewerWindow::slideshowInMainToolbar() const
{
    // The slideshow's button (start, or stop while it runs) on the toolbar, not under its "…":
    // whether the toolbar shows at this moment or hides by itself, so that the two never take
    // turns as the pointer moves and stops.
    return m_settings.showToolbar && m_mainToolbar.button(int(Command::Slideshow)) != nullptr;
}

bool ViewerWindow::galleryShown() const
{
    return m_gallery.visible() && !m_galleryHide.hidden();
}

void ViewerWindow::configureAutoHide()
{
    // One delay for all (the owner, D-113), each its own switch.
    const int delay = m_settings.autoHideMs;
    m_toolbarHide.configure(m_settings.slideshowToolbarAutoHide, delay);
    m_mainToolbarHide.configure(m_settings.toolbarAutoHide, delay);
    m_galleryHide.configure(m_settings.galleryAutoHide, delay);
    m_infoBarHide.configure(m_settings.infoBarAutoHide, delay);
    m_panelHide.configure(m_settings.panelAutoHide, delay);
}

void ViewerWindow::updateSlideshowToolbar()
{
    if (!m_rendererReady)
        return;
    const bool shown = m_slideshow.running() && !m_toolbarHide.hidden() && !m_slideshowInMainToolbar;
    if (shown) {
        m_slideshowBar.setLook(toolbarLook()); // the toolbar's look (the owner, D-113)
        m_slideshowBar.setButtons(slideshowBarButtons());
        m_slideshowBar.layout(width() - 2 * kComponentSpacing);
    }
    const QImage image = shown ? m_slideshowBar.texture() : QImage();
    const bool wasShown = m_slideshowBarShown;
    m_slideshowBarShown = shown && !image.isNull();
    if (const qint64 key = image.isNull() ? 0 : image.cacheKey(); key != m_slideshowBarTexture) {
        m_slideshowBarTexture = key;
        m_renderer.setOverlay(Renderer::SlideshowLayer, image);
        requestUpdate();
    }
    if (wasShown && !m_slideshowBarShown)
        setSlideshowBarHover(-1);
}

QRectF ViewerWindow::slideshowToolbarRect() const
{
    if (!m_slideshowBarShown)
        return {};
    // Centred below the toolbar and the information bar where they show, else at the top margin (D-60).
    const double dpr = devicePixelRatio();
    double top = (kComponentSpacing + mainToolbarReserve()) * dpr;
    if (infoBarVisible())
        top += m_infoBarSize.height() + kComponentSpacing * dpr;
    const QSizeF size((m_slideshowBar.size() * dpr).toSize());
    return QRectF(QPointF(std::round((deviceSize().width() - size.width()) / 2.0), std::round(top)), size);
}

int ViewerWindow::slideshowBarAt(const QPointF &position) const
{
    const QRectF rect = slideshowToolbarRect();
    if (rect.isEmpty())
        return -1;
    const double dpr = devicePixelRatio();
    return m_slideshowBar.buttonAt((position * dpr - rect.topLeft()) / dpr);
}

void ViewerWindow::showSlideshowToolbar()
{
    if (!m_slideshow.running())
        return;
    m_toolbarHide.show();
    updateSlideshowToolbar();
}

QString ViewerWindow::galleryTipText(int file) const
{
    // The information bar's chosen facts, in its order: the name, dimensions and size on the first line,
    // the others on the second (the owner, D-117); never the zoom, the view's and not the file's (D-120).
    const QString path = m_files.value(file);
    if (path.isEmpty())
        return {};
    const QLocale locale;
    const Thumbnail *thumbnail = m_gallery.thumbnail(path);
    const QFileInfo info(path);
    QSizeF fileSize; // the file's own, which its thumbnail's decode read (viewer.cpp)
    if (thumbnail)
        if (const QStringList size = thumbnail->image.text(QStringLiteral("Size")).split(QLatin1Char(' ')); size.size() == 2)
            fileSize = QSizeF(size.at(0).toInt(), size.at(1).toInt());
    QStringList first, second;
    for (InfoBarField field : m_settings.infoBarFields) {
        switch (field) {
        case InfoBarField::Name: first << displayFileName(info.fileName()); break;
        case InfoBarField::Dimensions:
            if (!fileSize.isEmpty())
                first << QStringLiteral("%1 × %2").arg(locale.toString(int(fileSize.width())), locale.toString(int(fileSize.height())));
            break;
        case InfoBarField::FileSize:
            if (const qint64 bytes = thumbnail ? thumbnail->fileSize : info.size(); bytes >= 0)
                first << fileSizeText(bytes, locale);
            break;
        case InfoBarField::Zoom: break;
        case InfoBarField::ColorSpace:
            if (thumbnail && !thumbnail->image.text(QStringLiteral("Color")).isEmpty())
                second << thumbnail->image.text(QStringLiteral("Color"));
            break;
        case InfoBarField::Modified:
            if (const QDateTime modified = thumbnail ? thumbnail->modified : info.lastModified(); modified.isValid())
                second << locale.toString(modified, QLocale::ShortFormat);
            break;
        case InfoBarField::Position:
            second << QStringLiteral("%1 / %2").arg(locale.toString(file + 1), locale.toString(m_files.size()));
            break;
        case InfoBarField::Output: // the screen's, which would show it
            if (!m_renderer.output().description.isEmpty())
                second << m_renderer.output().description;
            break;
        }
    }
    QStringList lines;
    for (const QStringList &line : {first, second})
        if (!line.isEmpty())
            lines << line.join(kFieldSeparator);
    return lines.join(QLatin1Char('\n'));
}
