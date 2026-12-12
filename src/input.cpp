// ViewerWindow, part 8: the keyboard, the mouse and the wheel (D-08: split from viewer.cpp).
// Keys run commands (D-30); the mouse pans, clicks the side zones (D-31), the gallery (D-60) and
// the toolbars (D-65, D-112);
// the wheel zooms, or scrolls the gallery under the pointer. The side zones and the pointer's
// cursor and hiding live here too, and the information panel's histogram choice, which opens a menu
// (D-116, D-148). The pointer's tools, the color picker and the magnifier, are in pointertools.cpp (D-126):
// this file gives them the press, the moves and the wheel.
#include "viewer.h"

#include <QActionGroup>
#include <QGuiApplication>
#include <QKeyEvent>
#include <QMenu>
#include <QMouseEvent>
#include <QPointingDevice>
#include <QStyleHints>
#include <QWheelEvent>

#include <algorithm>
#include <cmath>
#include <utility>

void ViewerWindow::keyPressEvent(QKeyEvent *e)
{
    if (e->key() == Qt::Key_Escape && e->modifiers() == Qt::NoModifier && (m_pickerOn || m_magnifier.on())) {
        run(m_pickerOn ? Command::ColorPicker : Command::Magnifier); // a mode of the pointer is left first
        return;
    }
    if (e->key() == Qt::Key_Escape && e->modifiers() == Qt::NoModifier && (m_slideshow.running() || visibility() == QWindow::FullScreen)) {
        if (m_slideshow.running()) {
            stopSlideshow();
            showNotice(tr("Slideshow stopped"));
        }
        if (visibility() == QWindow::FullScreen)
            leaveFullScreen();
        return;
    }
    if (!executeShortcut(e))
        QWindow::keyPressEvent(e);
}

void ViewerWindow::mousePressEvent(QMouseEvent *e)
{
    m_previousPressOnImage = std::exchange(m_pressOnImage, false);
    // Only a bar on screen takes the press: a hidden one comes back with it (pointerActive).
    const int barButton = mainToolbarAt(e->position());
    const int slideshowButton = slideshowBarAt(e->position());
    const bool onGallery = galleryShown() && m_gallery.contains(e->position());
    const bool onPicker = overPicker(e->position());
    pointerActive();
    hideTip(); // a press ends a tooltip, as in the widgets
    m_tooltipTimer.stop();
    switch (e->button()) {
    case Qt::RightButton:
        showContextMenu(e->globalPosition().toPoint());
        return;
    case Qt::BackButton: // mouse side buttons: the commands, so they stop where the keys do
        run(Command::Previous);
        return;
    case Qt::ForwardButton:
        run(Command::Next);
        return;
    case Qt::LeftButton:
        break;
    default:
        return;
    }
#ifdef IMAGEVIEWER_COMPARISON
    if (overToggleHintCheck(e->position())) { // A/B comparison (D-145): the toggle hint's "Don't show again"
        m_toggleHintPress = true;                 // ...ticked when released on it; elsewhere a click flips
        return;
    }
#endif
    if (barButton != -1) {
        m_mainToolbar.setPressed(barButton); // a click when released on the same button
        updateMainToolbar();
        return;
    }
    if (slideshowButton != -1) {
        m_slideshowBar.setPressed(slideshowButton); // likewise
        updateSlideshowToolbar();
        return;
    }
    if (onGallery) { // a thumbnail shows its image; the bar itself does nothing
        if (const int slot = m_gallery.slotAt(e->position()); slot >= 0)
            galleryClicked(slot);
        return;
    }
    if (onPicker) { // a value is copied when released on it; the panel itself does nothing
        m_pickerPress = pickerRowAt(e->position());
        return;
    }
    if (overHistogramChoice(e->position())) { // the panel's histogram choice, as a combo box (D-116, D-117)
        showHistogramMenu();
        return;
    }
#ifdef IMAGEVIEWER_COMPARISON
    if (pressDivider(e->position())) // A/B comparison (D-140): the wipe's divider, dragged
        return;
#endif
    m_pressZone = zoneAt(e->position());
    m_pressOnImage = m_pressZone == Zone::None;
    m_pressMoved = false;
    m_dragOrigin = e->position();
    m_panOrigin = m_pan;
    m_dragging = canPan();
    m_pickPress = m_pickerOn; // a click picks; a drag still pans
#ifdef IMAGEVIEWER_COMPARISON
    m_flipPress = m_pressZone == Zone::None && flipsOnClick(e->position()); // A/B comparison (D-143): likewise
#endif
    if (m_pressZone != Zone::None)
        updateNavigationButtons(); // pressed look
}

void ViewerWindow::mouseMoveEvent(QMouseEvent *e)
{
    pointerActive();
    m_pointer = e->position();
    m_pointerIn = true;
    if (m_pickerOn || m_magnifier.on()) {
        requestUpdate(); // the loupe, or the lens, follows the pointer
        updateCursor();  // a cross or the lens over the image, the arrow beside it
    }
    if (!(e->buttons() & Qt::LeftButton)) {
        // No press in progress (or its release went elsewhere, e.g. to the context menu).
        cancelPress();
        const int barButton = mainToolbarAt(e->position());
        setMainToolbarHover(barButton);
        const int slideshowButton = slideshowBarAt(e->position());
        setSlideshowBarHover(slideshowButton);
        const bool overBar = barButton != -1 || slideshowButton != -1;
        const int pickerRow = overBar ? -1 : pickerRowAt(e->position());
        if (m_picker.setHover(pickerRow)) {
            hideTip(TipSource::Picker); // another value: its own tooltip, its own time (D-154)
            updatePicker();
            updateCursor();
        }
        // Each value's tooltip while the pointer is on it, kComponentSpacing below and right of the pointer (D-116).
        if (pickerRow >= 0 && !m_picker.rows().at(pickerRow).copy.isEmpty()) // not one still read ("…")
            //: The color picker: the tooltip of a value, which a click copies.
            showTip(TipSource::Picker, tr("Copy"), QRectF(e->position(), QSizeF()), TipPlace::Pointer);
        else
            hideTip(TipSource::Picker);
        if (const bool choice = !overBar && overHistogramChoice(e->position()); choice != m_histogramChoiceHover) {
            m_histogramChoiceHover = choice;
            updateOverlay();
            updateCursor();
        }
        setHoverZone(overBar ? Zone::None : zoneAt(e->position()));
        setPointerAtTop(e->position().y() >= 0 && e->position().y() < topActivationHeight());
        // A thumbnail's tooltip once the pointer rests on it (D-116): updateGallery() follows the hover.
        m_gallery.setHover(galleryShown() && !overBar ? m_gallery.slotAt(e->position()) : -1);
#ifdef IMAGEVIEWER_COMPARISON
        if (m_comparison.on()) { // A/B comparison (D-140): the divider's pointer; the panel follows A or B
            updateCursor();
            followPointerImage();
        }
#endif
        return;
    }
#ifdef IMAGEVIEWER_COMPARISON
    if (dragDivider(e->position())) // A/B comparison (D-140)
        return;
#endif
    if (m_pressZone != Zone::None && !m_pressMoved) {
        // A press on a side zone is a click until it moves beyond the platform's drag distance.
        if ((e->position() - m_dragOrigin).manhattanLength() < QGuiApplication::styleHints()->startDragDistance())
            return;
        m_pressMoved = true;
        updateNavigationButtons();
    }
    if (m_pickPress && (e->position() - m_dragOrigin).manhattanLength() >= QGuiApplication::styleHints()->startDragDistance())
        m_pickPress = false; // a drag pans, and picks nothing
#ifdef IMAGEVIEWER_COMPARISON
    if (m_flipPress && (e->position() - m_dragOrigin).manhattanLength() >= QGuiApplication::styleHints()->startDragDistance())
        m_flipPress = false; // A/B comparison (D-143): ...and flips nothing
#endif
    if (!m_dragging)
        return;
    if (!m_grabbing && (e->position() - m_dragOrigin).manhattanLength() >= QGuiApplication::styleHints()->startDragDistance()) {
        m_grabbing = true; // the hand holds the image while it follows (the owner, D-116)
        updateCursor();
    }
    m_pan = m_panOrigin + (e->position() - m_dragOrigin) * devicePixelRatio();
    clampPan();
    requestUpdate();
}

void ViewerWindow::mouseReleaseEvent(QMouseEvent *e)
{
    if (e->button() != Qt::LeftButton)
        return;
#ifdef IMAGEVIEWER_COMPARISON
    if (std::exchange(m_toggleHintPress, false)) { // A/B comparison (D-145)
        if (overToggleHintCheck(e->position()))
            tickToggleHint();
        return;
    }
#endif
    if (const int row = std::exchange(m_pickerPress, -1); row != -1) {
        if (pickerRowAt(e->position()) == row)
            copyPickerValue(row);
        return;
    }
    if (const int pressed = m_mainToolbar.pressed(); pressed != -1) {
        m_mainToolbar.setPressed(-1);
        updateMainToolbar();
        if (mainToolbarAt(e->position()) == pressed)
            toolbarButtonClicked(pressed);
        return;
    }
    if (const int pressed = m_slideshowBar.pressed(); pressed != -1) {
        m_slideshowBar.setPressed(-1);
        updateSlideshowToolbar();
        if (slideshowBarAt(e->position()) == pressed)
            toolbarButtonClicked(pressed);
        return;
    }
#ifdef IMAGEVIEWER_COMPARISON
    if (releaseDivider()) // A/B comparison (D-140)
        return;
#endif
    m_dragging = false;
    m_grabbing = false;
    if (std::exchange(m_pickPress, false))
        pickAt(e->position());
#ifdef IMAGEVIEWER_COMPARISON
    if (std::exchange(m_flipPress, false)) // A/B comparison (D-143): the toggle's click
        run(Command::SwapComparison);
#endif
    const Zone pressed = std::exchange(m_pressZone, Zone::None);
    const Zone released = zoneAt(e->position());
    if (pressed != Zone::None && !m_pressMoved && released == pressed)
        run(pressed == Zone::Next ? Command::Next : Command::Previous);
    // Refresh unconditionally: the button loses its pressed look even when the zone is unchanged.
    m_hoverZone = released;
    updateCursor();
    updateNavigationButtons();
}

void ViewerWindow::cancelPress()
{
    // Nothing is clicked, and the pressed look goes.
    m_dragging = false;
    if (std::exchange(m_grabbing, false))
        updateCursor();
    m_pickPress = false;
    m_pickerPress = -1;
    if (std::exchange(m_pressZone, Zone::None) != Zone::None)
        updateNavigationButtons();
#ifdef IMAGEVIEWER_COMPARISON
    releaseDivider(); // A/B comparison (D-140)
    m_flipPress = false;
    m_toggleHintPress = false;
#endif
    if (m_slideshowBar.setPressed(-1))
        updateSlideshowToolbar();
    if (m_mainToolbar.setPressed(-1))
        updateMainToolbar();
}

void ViewerWindow::mouseDoubleClickEvent(QMouseEvent *e)
{
    // Qt gives a QWindow the second click's press before its double click (QGuiApplication::processMouseEvent()),
    // so each click has done its work already: a double click goes full screen only where both presses fell on
    // the image, which no control, panel or side took (a row of a menu, the "…"'s, run and gone, leaves the
    // second click on the image: two clicks, never full screen); never while a click picks, nor on a side's strip,
    // where the first click may have reached the end of a folder that does not loop.
    if (e->button() != Qt::LeftButton || !m_pressOnImage || !m_previousPressOnImage || m_pickerOn
        || inSideStrip(e->position()))
        return;
#ifdef IMAGEVIEWER_COMPARISON
    if (flipsOnClick(e->position())) // A/B comparison (D-143): toggling, each click flips A and B
        return;
#endif
    run(Command::FullScreen);
}

void ViewerWindow::wheelEvent(QWheelEvent *e)
{
    // Scroll gestures (trackpads: they have phases or a touchpad device) pan; wheels and
    // Ctrl+scroll zoom. pixelDelta alone says nothing: macOS sets it for mouse wheels too.
    const bool onGallery = galleryShown() && m_gallery.contains(e->position());
    const bool onBar = slideshowBarAt(e->position()) != -1 || mainToolbarAt(e->position()) != -1
                       || overPicker(e->position());
    pointerActive();
    if (onBar)
        return;
    if (onGallery) { // over the gallery the wheel scrolls the thumbnails
        // The thumbnails move under the pointer: updateGallery() moves the tooltip to the new one (D-124).
        if (const int steps = m_gallery.wheel(e->angleDelta().y() + e->angleDelta().x()); steps != 0)
            m_gallery.scroll(-steps);
        return;
    }
    if (magnifierWheel(e)) // its zoom over the lens, its radius with Ctrl, a trackpad's too (D-125 to D-127, D-130)
        return;
    const QPointingDevice *device = e->pointingDevice();
    const bool gesture = e->phase() != Qt::NoScrollPhase
                         || (device && device->type() == QInputDevice::DeviceType::TouchPad);
    if (gesture && !(e->modifiers() & Qt::ControlModifier)) {
        if (canPan()) {
            const QPointF delta = !e->pixelDelta().isNull() ? QPointF(e->pixelDelta())
                                                            : QPointF(e->angleDelta()) / 8.0; // degrees ~ pixels
            m_pan += delta * devicePixelRatio();
            clampPan();
            requestUpdate();
        }
        return;
    }
    const double steps = e->angleDelta().y() / 120.0;
    if (steps != 0.0)
        zoomAt(std::pow(kZoomStep, steps), e->position() * devicePixelRatio());
}

double ViewerWindow::sideZoneWidth() const
{
    if (!m_settings.sideZones || !hasOtherImages()) // in an A/B comparison's reference, B's folder (D-142)
        return 0.0;
    // Narrow windows keep a middle for panning and double-clicks.
    return std::min<double>(m_settings.sideZoneWidth, width() / 4.0);
}

bool ViewerWindow::inSideStrip(const QPointF &position) const
{
    const double zone = sideZoneWidth();
    return zone > 0.0 && position.y() >= 0 && position.y() < height()
           && ((position.x() >= 0 && position.x() < zone) || (position.x() < width() && position.x() >= width() - zone));
}

ViewerWindow::Zone ViewerWindow::zoneAt(const QPointF &position) const
{
    if (m_pickerOn || m_magnifier.on() || !inSideStrip(position)) // while picking, a click picks (D-115); so with the lens
        return Zone::None;
    if (position.x() < sideZoneWidth())
        return canStep(-1) ? Zone::Previous : Zone::None;
    return canStep(+1) ? Zone::Next : Zone::None;
}

void ViewerWindow::setHoverZone(Zone zone)
{
    if (zone == m_hoverZone)
        return;
    m_hoverZone = zone;
    updateCursor();
    updateNavigationButtons();
}

void ViewerWindow::pointerActive()
{
    if (m_pointerHidden) {
        m_pointerHidden = false;
        updateCursor();
    }
    if (m_settings.pointerAutoHide && !m_pickerOn && !m_magnifier.on()) // never while picking (D-115) or magnifying
        m_pointerTimer.start(m_settings.autoHideMs); // the one delay (D-113)
    else
        m_pointerTimer.stop();
    // Everything that hides by itself shows again, and waits for the pointer to stay still.
    m_toolbarHide.pointerMoved();
    m_mainToolbarHide.pointerMoved();
    m_galleryHide.pointerMoved();
    m_infoBarHide.pointerMoved();
    m_panelHide.pointerMoved();
}

void ViewerWindow::updateCursor()
{
    bool onButton = m_hoverZone != Zone::None || m_slideshowBar.hover() != -1 || m_mainToolbar.hover() != -1
                    || m_picker.hover() != -1 || m_histogramChoiceHover;
    // While picking, a cross over the image, its centre the pixel a click picks.
    bool overImage = m_pointerIn && texelAt(m_pointer).has_value();
    bool divider = false;
#ifdef IMAGEVIEWER_COMPARISON
    if (const int compared = comparedImageAt(m_pointer); m_pointerIn && compared >= 0) // A/B comparison (D-140)
        overImage = compared != 0; // A or B as the view shows them, never an image hidden there
    divider = m_dividerDrag || (m_pointerIn && overDivider(m_pointer));
    onButton = onButton || (m_pointerIn && overToggleHintCheck(m_pointer)); // the toggle hint's check box (D-145)
#endif
    const bool picking = m_pickerOn && overImage && !overPicker(m_pointer)
                         && !(galleryShown() && m_gallery.contains(m_pointer));
    const Qt::CursorShape shape = m_pointerHidden      ? Qt::BlankCursor
                                  : m_grabbing         ? Qt::ClosedHandCursor
                                  : divider            ? Qt::SplitHCursor
                                  : onButton           ? Qt::PointingHandCursor
                                  : picking            ? Qt::CrossCursor
                                  : magnifierShows()   ? Qt::BlankCursor // the lens is the pointer (D-125)
                                                       : Qt::ArrowCursor;
    if (shape != cursor().shape()) // asked at every move while picking
        setCursor(shape);
}

bool ViewerWindow::overHistogramChoice(const QPointF &position) const
{
    const QRectF panel = infoPanelRect();
    if (m_histogramChoice.isEmpty() || panel.isEmpty())
        return false;
    const double dpr = devicePixelRatio();
    return m_histogramChoice.contains((position * dpr - panel.topLeft()) / dpr);
}

namespace {
const HistogramMode kHistogramModes[] = {HistogramMode::Colors, HistogramMode::Luminance, HistogramMode::Off};
} // namespace

QString ViewerWindow::histogramModeName(HistogramMode mode) const
{
    switch (mode) {
    case HistogramMode::Colors: return tr("Colors", "histogram");
    case HistogramMode::Luminance: return tr("Luminance", "histogram");
    case HistogramMode::Off: return tr("None", "histogram");
    }
    return {};
}

void ViewerWindow::showHistogramMenu()
{
    // As a combo box's list, below the choice, its left edge under the value's (D-117); one of our menus
    // (the owner, D-148), its choices a choice of one: the one in use with its dot.
    const QRectF panel = infoPanelRect();
    if (m_histogramChoice.isEmpty() || panel.isEmpty())
        return;
    QMenu menu;
    auto *choices = new QActionGroup(&menu);
    for (const HistogramMode mode : kHistogramModes) {
        QAction *action = menu.addAction(histogramModeName(mode));
        action->setCheckable(true);
        action->setChecked(mode == m_settings.histogram);
        choices->addAction(action);
        connect(action, &QAction::triggered, this, [this, mode] { m_menuChoice = [this, mode] { chooseHistogramMode(mode); }; });
    }
    const double dpr = devicePixelRatio();
    const QPointF choice = panel.topLeft() / dpr + m_histogramChoice.bottomLeft();
    // Every menu of ours at the menus' own spacing, MenuStyle::kMenuSpacing, below the choice (the owner,
    // D-153); QMenu keeps it on the screen.
    popUpMenu(menu, mapToGlobal(QPointF(choice.x(), choice.y() + MenuStyle::kMenuSpacing)).toPoint());
}

void ViewerWindow::chooseHistogramMode(HistogramMode mode)
{
    savePreference([mode](Settings &s) { s.histogram = mode; });
    updateOverlay();
}
