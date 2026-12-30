// ViewerWindow, part 4 (decision D-30): the command table that drives the keyboard, the menus
// (menus.cpp) and the toolbar, and the dialogs. See viewer.h for the other parts.
#include "viewer.h"

#include "about.h"
#include "appearance.h"
#include "openwith.h"

#include "formats.h"

#include <QCursor>
#include <QDialog>
#include <QDialogButtonBox>
#include <QDir>
#include <QFileDialog>
#include <QFileInfo>
#include <QKeyEvent>
#include <QMessageBox>
#include <QMetaEnum>
#include <QPushButton>
#include <QStandardPaths>
#include <QVBoxLayout>
#include <QtGui/private/qkeymapper_p.h> // the layout's alternatives for a key press, as QShortcut uses

#include <algorithm>
#include <utility>

Q_LOGGING_CATEGORY(lcCommands, "imageviewer.commands", QtWarningMsg)

namespace {

// Fill and Center, macOS's Window menu's alone for now (the owner, D-152): elsewhere in no menu, not in
// the Shortcuts tab and without keys, a key written in the settings by hand included, though
// fillScreen() and centerWindow() work there too; offering them is this function (docs/PLAN.md §8.2).
bool offered(ViewerWindow::Command command)
{
#ifdef Q_OS_MACOS
    Q_UNUSED(command)
    return true;
#else
    return command != ViewerWindow::Command::FillScreen && command != ViewerWindow::Command::CenterWindow;
#endif
}

} // namespace

void makeTransient(QWidget &widget, QWindow *parent)
{
    widget.winId();
    if (QWindow *handle = widget.windowHandle())
        handle->setTransientParent(parent);
}

const QList<ViewerWindow::CommandInfo> &ViewerWindow::commands()
{
    using C = Command;
    using K = QKeySequence;
    // The convention of D-48 (Ctrl is Command on macOS): single keys for viewing and navigating;
    // Shift + a key for that key's second command (its reverse or its alternative); Ctrl for the
    // platforms' application commands (files, clipboard, undo, settings, quit, zoom) and resets;
    // never Alt. A key that a MacBook reaches only with fn (Home, End, Page Up and Down, the
    // F keys, forward Delete) is never a command's only shortcut. The first shortcut is the one
    // menus show: a plain key wherever a command has one, on macOS too, its menu bar included (the
    // owner, D-158), but for one a MacBook reaches only with fn (Move to Trash shows ⌘⌫ there). By
    // the owner's choice (D-78, D-79), Open is O, and Shift+O, its second command, opens with another
    // application; the information bar, shown at startup, is I, and the information panel P (D-81).
    // The toolbar is T, and the tone mapping, which had it, Ctrl+T: a switch of the rendering, harder
    // to press by chance (the owner, D-112). On macOS also the keys every Mac application has, after
    // the plain keys: ⌘O, ⌘M and ⌃⌘F (Qt::META is Control there) (D-136, D-158).
#ifdef Q_OS_MACOS
    constexpr bool mac = true;
#else
    constexpr bool mac = false;
#endif
    const auto either = [](bool first, const K &a, const K &b) { return first ? QList<K>{a, b} : QList<K>{b, a}; };
    static const QList<CommandInfo> table = {
        {C::Open, mac ? QList<K>{K(Qt::Key_O), K(Qt::CTRL | Qt::Key_O)} : QList<K>{K(Qt::Key_O)}, false},
        {C::OpenRecent, {}, false}, // the context menu's submenu, as a menu of its own (the toolbar's button, D-125)
        {C::ClearRecent, {}, false},
        {C::ShowInFolder, {K(Qt::CTRL | Qt::SHIFT | Qt::Key_E)}, false},
        {C::OpenWith, {}, false}, // the context menu's submenu, as a menu of its own (the toolbar's button)
        {C::OpenWithOther, {K(Qt::SHIFT | Qt::Key_O)}, false},
        {C::CopyImage, {K(Qt::CTRL | Qt::Key_C)}, false},
        {C::CopyPath, {K(Qt::CTRL | Qt::SHIFT | Qt::Key_C)}, false},
        {C::Rename, either(mac, K(Qt::Key_Return), K(Qt::Key_F2)), false},
        {C::MoveToTrash, either(mac, K(Qt::CTRL | Qt::Key_Backspace), K(Qt::Key_Delete)), false},
        {C::DeletePermanently, either(mac, K(Qt::CTRL | Qt::SHIFT | Qt::Key_Backspace), K(Qt::SHIFT | Qt::Key_Delete)), false},
        {C::UndoTrash, {K(Qt::CTRL | Qt::Key_Z)}, false},
        {C::Settings, {K(Qt::CTRL | Qt::Key_Comma)}, false},
        {C::RestoreDefaults, {K(Qt::CTRL | Qt::Key_R)}, false}, // the Settings window's alone (the owner, D-180)
        {C::Quit, {K(Qt::Key_Q), K(Qt::CTRL | Qt::Key_Q)}, false}, // Ctrl/⌘+Q: the platforms' own
        {C::Previous, {K(Qt::Key_Left), K(Qt::Key_PageUp)}, true},
        {C::Next, {K(Qt::Key_Right), K(Qt::Key_PageDown)}, true},
        {C::First, {K(Qt::SHIFT | Qt::Key_Left), K(Qt::Key_Home)}, false},
        {C::Last, {K(Qt::SHIFT | Qt::Key_Right), K(Qt::Key_End)}, false},
        {C::ZoomIn, {K(Qt::Key_Plus), K(Qt::Key_Equal), K(Qt::CTRL | Qt::Key_Plus), K(Qt::CTRL | Qt::Key_Equal)}, true},
        {C::ZoomOut, {K(Qt::Key_Minus), K(Qt::CTRL | Qt::Key_Minus)}, true},
        {C::Fit, {K(Qt::Key_0), K(Qt::CTRL | Qt::Key_0)}, false},
        {C::FitWidth, {K(Qt::Key_W)}, false},
        {C::FitHeight, {K(Qt::Key_H)}, false},
        {C::Fill, {K(Qt::Key_X)}, false},
        // The zoom modes together, Actual Size after Fill Window, as in the View menu: the order of the
        // Toolbar tab's buttons not chosen and of the Shortcuts tab (the owner, D-124).
        {C::ActualSize, {K(Qt::Key_1), K(Qt::CTRL | Qt::Key_1)}, false},
        {C::LockZoom, {K(Qt::Key_Z)}, false},
        {C::FullScreen, mac ? QList<K>{K(Qt::Key_F), K(Qt::CTRL | Qt::META | Qt::Key_F), K(Qt::Key_F11)}
                            : QList<K>{K(Qt::Key_F), K(Qt::Key_F11)}, false},
        // In macOS's Window menu; elsewhere keyboard only, in no menu (D-78).
        {C::Minimize, mac ? QList<K>{K(Qt::Key_M), K(Qt::CTRL | Qt::Key_M)} : QList<K>{K(Qt::Key_M)}, false},
        // In macOS's Window menu, Fill with ⌘F and Center without a key for now (the owner, D-152,
        // D-158); elsewhere not offered (offered()).
        {C::FillScreen, {K(Qt::CTRL | Qt::Key_F)}, false},
        {C::CenterWindow, {}, false},
        {C::Info, {K(Qt::Key_P)}, false},
        {C::InfoBar, {K(Qt::Key_I)}, false},
        {C::GridLines, {}, false}, // their choices as a menu: the toolbar's button, the View menu's (D-135)
        {C::ShowGridLines, {K(Qt::Key_L)}, false}, // a free key (the owner, D-134)
        {C::MoreGridLines, {K(Qt::SHIFT | Qt::Key_L)}, true}, // the owner, D-135
        {C::FewerGridLines, {K(Qt::CTRL | Qt::Key_L)}, true},
        {C::Checkerboard, {K(Qt::Key_B)}, false},
        {C::Gallery, {K(Qt::Key_G)}, false},
        {C::Toolbar, {K(Qt::Key_T)}, false},
        {C::RotateClockwise, {K(Qt::Key_R)}, false},
        {C::RotateCounterclockwise, {K(Qt::SHIFT | Qt::Key_R)}, false},
        {C::FlipHorizontal, {K(Qt::SHIFT | Qt::Key_W)}, false},
        {C::FlipVertical, {K(Qt::SHIFT | Qt::Key_H)}, false},
        {C::ColorPicker, {K(Qt::Key_K)}, false}, // a free key (D-115)
        {C::Magnifier, {K(Qt::Key_Y)}, false},   // a free key (the owner, D-125)
#ifdef IMAGEVIEWER_COMPARISON
        // A/B comparison (D-140): A on and off, Ctrl+A and Ctrl+B load A and B, Shift+A swaps them (the owner,
        // D-138); its menu and its modes, without keys.
        {C::Comparison, {}, false},
        {C::Compare, {K(Qt::Key_A)}, false},
        {C::CompareWipe, {}, false},
        {C::CompareToggle, {}, false},
        {C::CompareSideBySide, {}, false},
        {C::CompareDifference, {}, false},
        {C::LoadComparisonA, {K(Qt::CTRL | Qt::Key_A)}, false},
        {C::LoadComparisonB, {K(Qt::CTRL | Qt::Key_B)}, false},
        {C::SwapComparison, {K(Qt::SHIFT | Qt::Key_A)}, false},
#endif
        {C::ExposureUp, {K(Qt::Key_E)}, true},
        {C::ExposureDown, {K(Qt::SHIFT | Qt::Key_E)}, true},
        {C::ExposureReset, {K(Qt::CTRL | Qt::Key_E)}, false},
        {C::ToneMap, {K(Qt::CTRL | Qt::Key_T)}, false}, // T is the toolbar's (the owner, 2026-11-18)
        {C::ClipWarning, {K(Qt::Key_C)}, false},
        // The quality checks (the owner's keys, D-147): the second commands of the keys of what each is near to.
        {C::FalseColor, {K(Qt::SHIFT | Qt::Key_C)}, false},
        {C::GamutWarning, {K(Qt::SHIFT | Qt::Key_K)}, false},
        {C::Waveform, {K(Qt::SHIFT | Qt::Key_P)}, false},
        {C::PlayPause, {K(Qt::Key_Space)}, false},
        {C::PreviousFrame, {K(Qt::CTRL | Qt::Key_Left)}, true},
        {C::NextFrame, {K(Qt::CTRL | Qt::Key_Right)}, true},
        {C::Slideshow, {K(Qt::Key_S)}, false},
        {C::About, {K(Qt::Key_V)}, false},
        {C::CheckForUpdates, {}, false}, // the button in About; on macOS also the application menu's item
        {C::AboutQt, {}, false},
    };
    return table;
}

QString ViewerWindow::commandText(Command command) const
{
    switch (command) {
    case Command::Open: return tr("Open…");
    case Command::OpenRecent: return tr("Open Recent");
    //: Empties the Open Recent list, in the context menu and on the toolbar.
    case Command::ClearRecent: return tr("Clear List");
#if defined(Q_OS_WIN)
    case Command::ShowInFolder: return tr("Show in Explorer");
    case Command::MoveToTrash: return m_settings.confirmTrash ? tr("Move to Recycle Bin…") : tr("Move to Recycle Bin");
    case Command::UndoTrash: return tr("Undo Move to Recycle Bin");
#elif defined(Q_OS_MACOS)
    case Command::ShowInFolder: return tr("Show in Finder");
    case Command::MoveToTrash: return m_settings.confirmTrash ? tr("Move to Trash…") : tr("Move to Trash");
    case Command::UndoTrash: return tr("Undo Move to Trash");
#else
    case Command::ShowInFolder: return tr("Show in File Manager");
    case Command::MoveToTrash: return m_settings.confirmTrash ? tr("Move to Trash…") : tr("Move to Trash");
    case Command::UndoTrash: return tr("Undo Move to Trash");
#endif
    case Command::OpenWith: return tr("Open With");
    case Command::OpenWithOther: return tr("Other Application…");
    case Command::Rename: return tr("Rename…");
    case Command::DeletePermanently: return tr("Delete Permanently…");
    case Command::CopyImage: return tr("Copy Image");
    case Command::CopyPath: return tr("Copy File Path");
    case Command::Settings: return tr("Settings…");
    //: In the Shortcuts tab's list, after "Settings ›": puts every setting back to its default.
    case Command::RestoreDefaults: return tr("Restore Defaults");
    case Command::Quit: return tr("Quit");
    case Command::Previous: return tr("Previous Image");
    case Command::Next: return tr("Next Image");
    case Command::First: return tr("First Image");
    case Command::Last: return tr("Last Image");
    case Command::ZoomIn: return tr("Zoom In");
    case Command::ZoomOut: return tr("Zoom Out");
    case Command::Fit: return tr("Fit to Window");
    case Command::FitWidth: return tr("Fit to Width");
    case Command::FitHeight: return tr("Fit to Height");
    case Command::Fill: return tr("Fill Window");
    case Command::LockZoom: return tr("Lock Zoom");
    //: "100 %" is a zoom percentage; write the percent sign as your language does.
    case Command::ActualSize: return tr("Actual Size (100 %)");
    case Command::FullScreen: return tr("Full Screen");
    case Command::Minimize: return tr("Minimize");
    //: The macOS Window menu's item that makes the window fill the screen (maximized, not full screen),
    //: as macOS's own "Fill"; not the zoom's "Fill Window".
    case Command::FillScreen: return tr("Fill", "window");
    //: The macOS Window menu's item that puts the window in the middle of the screen, as macOS's own "Center".
    case Command::CenterWindow: return tr("Center", "window");
    case Command::Info: return tr("Information Panel");
    case Command::InfoBar: return tr("Information Bar");
    //: Lines over the image that cut it into equal parts (Settings → Window: "Grid lines").
    case Command::GridLines: return tr("Grid Lines");
    //: Turns the grid lines over the image on and off.
    case Command::ShowGridLines: return tr("Show Grid Lines");
    //: The grid lines: the image cut into more parts (thirds after halves, and so on).
    case Command::MoreGridLines: return tr("More Grid Lines");
    //: The grid lines: the image cut into fewer parts, down to none.
    case Command::FewerGridLines: return tr("Fewer Grid Lines");
    case Command::Checkerboard: return tr("Checkerboard Background");
    case Command::Gallery: return tr("Gallery");
    case Command::Toolbar: return tr("Toolbar");
    // Left and right: shorter, for the toolbar's names too (the owner, D-112).
    case Command::RotateClockwise: return tr("Rotate Right");
    case Command::RotateCounterclockwise: return tr("Rotate Left");
    case Command::FlipHorizontal: return tr("Flip Horizontally");
    case Command::FlipVertical: return tr("Flip Vertically");
    case Command::ColorPicker: return tr("Color Picker");
    //: The round lens that enlarges the image's pixels under the pointer.
    case Command::Magnifier: return tr("Magnifier");
#ifdef IMAGEVIEWER_COMPARISON
    case Command::Comparison:
    case Command::Compare:
    case Command::CompareWipe:
    case Command::CompareToggle:
    case Command::CompareSideBySide:
    case Command::CompareDifference:
    case Command::LoadComparisonA:
    case Command::LoadComparisonB:
    case Command::SwapComparison: return comparisonCommandText(command); // A/B comparison (D-140)
#endif
    //: EV: exposure value, photographic stops; ½ EV is half a stop.
    case Command::ExposureUp: return tr("Increase Exposure (+½ EV)");
    //: EV: exposure value, photographic stops; ½ EV is half a stop.
    case Command::ExposureDown: return tr("Decrease Exposure (−½ EV)");
    case Command::ExposureReset: return tr("Reset Exposure");
    case Command::ToneMap: return tr("Tone Mapping (BT.2390)");
    case Command::ClipWarning: return tr("Highlight Altered Pixels");
    //: The image's luminance in zones of colour, as a camera's or a monitor's false colour (exposure, HDR).
    case Command::FalseColor: return tr("False Color");
    //: Stripes over the colours outside a gamut (sRGB, Display P3 or BT.2020).
    case Command::GamutWarning: return tr("Gamut Warning");
    //: The video waveform monitor: a graph of the image's luminance, column by column.
    case Command::Waveform: return tr("Waveform");
    //: Space: pauses the running slideshow, otherwise the animation.
    case Command::PlayPause: return tr("Pause");
    case Command::PreviousFrame: return tr("Previous Frame");
    case Command::NextFrame: return tr("Next Frame");
    case Command::Slideshow: return tr("Slideshow");
    case Command::About: return tr("About ImageViewer");
    case Command::CheckForUpdates: return tr("Check for Updates"); // the About button's words
    case Command::AboutQt: return tr("About Qt");
    }
    return {};
}

bool ViewerWindow::currentFileIsShown() const
{
    // Preloading keeps the decode thread busy in the background: that does not matter here.
    return !m_image.path.isEmpty() && currentPath() == m_image.path;
}

bool ViewerWindow::isCommandEnabled(Command command) const
{
    const bool hasImage = m_image.width > 0;
    switch (command) {
    case Command::ShowInFolder:
    case Command::OpenWith:
    case Command::OpenWithOther:
    case Command::CopyPath: return !m_image.path.isEmpty();
    case Command::CopyImage: return hasImage && currentFileIsShown(); // during a copy, the next one waits (copyImage)
    case Command::Rename:
    case Command::MoveToTrash:
    case Command::DeletePermanently: return currentFileIsShown(); // also a file that failed to decode
    case Command::UndoTrash: return !m_trashed.isEmpty();
    case Command::OpenRecent:
    case Command::ClearRecent: return !m_recent.isEmpty();
    case Command::Previous: return canStep(-1);
    case Command::Next: return canStep(+1);
    case Command::First:
    case Command::Last: return hasOtherImages();
    case Command::Slideshow: return m_slideshow.running() || hasOtherImages(); // a running one can always be stopped
    case Command::PlayPause: return m_slideshow.running() || m_animation != nullptr; // the slideshow first
    case Command::PreviousFrame:
    case Command::NextFrame: return m_animation != nullptr;
    case Command::ZoomIn:
    case Command::ZoomOut:
    case Command::Fit:
    case Command::FitWidth:
    case Command::FitHeight:
    case Command::Fill:
    case Command::ActualSize:
    case Command::RotateClockwise:
    case Command::RotateCounterclockwise:
    case Command::FlipHorizontal:
    case Command::FlipVertical:
    case Command::ExposureUp:
    case Command::ExposureDown:
    case Command::ExposureReset:
    // Switches with nothing to act on without an image: the zoom kept, the checks behind its transparent
    // pixels, its tone mapping and clipping; none until one is open, in the menus and on the toolbar
    // alike (the owner, D-152).
    case Command::LockZoom:
    case Command::Checkerboard:
    case Command::ToneMap:
    case Command::ClipWarning: return hasImage;
    case Command::FalseColor:
    case Command::GamutWarning:
    case Command::Waveform: return qualityChecksAvailable(); // nor over the A/B comparison's difference (D-169)
    // What describes or lists the file: also one that failed to decode, none without a file (D-152).
    case Command::Info:
    case Command::InfoBar:
    case Command::Gallery: return !m_image.path.isEmpty();
    // One key next to Rotate would clear every setting unseen: only where the settings show (D-180).
    case Command::RestoreDefaults: return false;
    // The window's place on the screen, where offered (D-152): from full screen too, which they
    // leave first (the owner, D-158).
    case Command::FillScreen:
    case Command::CenterWindow: return offered(command);
    case Command::ColorPicker: return m_pickerOn || hasImage; // a picker on can always be left
    case Command::Magnifier: return m_magnifier.on() || hasImage; // likewise the magnifier
    // Drawn over the image: none without one, as the A/B comparison (the owner, D-145).
    case Command::GridLines:
    case Command::ShowGridLines: return hasImage;
    case Command::MoreGridLines: return hasImage && m_settings.gridLines != GridLines::ThirtySeconds;
    case Command::FewerGridLines: return hasImage && m_settings.gridLines != GridLines::None;
    default:
#ifdef IMAGEVIEWER_COMPARISON
        if (isComparisonCommand(command)) // A/B comparison (D-140)
            return isComparisonCommandEnabled(command);
#endif
        return true;
    }
}

bool ViewerWindow::isCommandChecked(Command command, bool *checkable) const
{
    // A switch that is on but has nothing to act on (the checkerboard before any image) shows off, as
    // disabled as its command, on the toolbar and in every menu alike (the owner, D-152); its setting
    // stays as it is.
    return isCommandOn(command, checkable) && isCommandEnabled(command);
}

bool ViewerWindow::isCommandOn(Command command, bool *checkable) const
{
    *checkable = true;
    switch (command) {
    case Command::Fit: return m_fit == FitMode::Window;
    case Command::FitWidth: return m_fit == FitMode::Width;
    case Command::FitHeight: return m_fit == FitMode::Height;
    case Command::Fill: return m_fit == FitMode::Fill;
    case Command::ActualSize: return m_fit == FitMode::Actual;
    case Command::LockZoom: return m_settings.lockZoom;
    case Command::FullScreen: return visibility() == QWindow::FullScreen;
    case Command::Info: return m_settings.showInfo;
    case Command::InfoBar: return infoBarMode() != InfoBarVisibility::Hidden;
    case Command::GridLines: // the button's disc while they show
    case Command::ShowGridLines: return m_settings.gridLines != GridLines::None;
    case Command::Checkerboard: return m_settings.checkerboard;
    case Command::Gallery: return m_settings.showGallery;
    case Command::Toolbar: return m_settings.showToolbar;
    case Command::ToneMap: return m_settings.toneMap;
    case Command::ClipWarning: return m_settings.clipWarning;
    case Command::FalseColor: return m_falseColor;
    case Command::GamutWarning: return m_settings.showGamutWarning;
    case Command::Waveform: return m_settings.showWaveform;
    case Command::ColorPicker: return m_pickerOn;
    case Command::Magnifier: return m_magnifier.on();
    case Command::PlayPause: return m_slideshow.running() ? m_slideshow.paused() : m_animationPaused;
    case Command::Slideshow: return m_slideshow.running();
    default:
#ifdef IMAGEVIEWER_COMPARISON
        if (isComparisonCommand(command) && command != Command::LoadComparisonA && command != Command::LoadComparisonB
            && command != Command::SwapComparison) // A/B comparison (D-140): on, and its mode
            return isComparisonCommandChecked(command);
#endif
        *checkable = false;
        return false;
    }
}

void ViewerWindow::run(Command command)
{
    // One way in for every command, however it is given (D-85): the same checks, the same work.
    if (!isCommandEnabled(command))
        return;
    qCDebug(lcCommands).noquote() << "command" << commandKey(command); // the macOS test counts them (D-136)
    execute(command);
}

void ViewerWindow::execute(Command command)
{
    const QPointF centre = viewCentre();
    switch (command) {
    case Command::Open: showOpenDialog(); break;
    case Command::OpenRecent: showRecentMenu(QCursor::pos()); break;
    case Command::ClearRecent:
        editRecentFiles([](QStringList &recent) { recent.clear(); });
        break;
    case Command::ShowInFolder: showInFolder(); break;
    case Command::OpenWith: showOpenWithMenu(QCursor::pos()); break;
    case Command::OpenWithOther: openWithOtherApplication(); break;
    case Command::CopyImage: copyImage(); break;
    case Command::CopyPath: copyPath(); break;
    case Command::Rename: renameFile(); break;
    case Command::MoveToTrash: moveToTrash(); break;
    case Command::DeletePermanently: deletePermanently(); break;
    case Command::UndoTrash: undoTrash(); break;
    case Command::Settings: showSettings(); break;
    case Command::RestoreDefaults: break; // the Settings window's own key (settingsdialog.cpp), never enabled here
    case Command::Quit: close(); break;
    case Command::Previous: step(-1); break;
    case Command::Next: step(+1); break;
    case Command::First: goToEnd(false); break;
    case Command::Last: goToEnd(true); break;
    case Command::ZoomIn: zoomAt(kZoomStep, centre); break;
    case Command::ZoomOut: zoomAt(1.0 / kZoomStep, centre); break;
    case Command::Fit: chooseFit(FitMode::Window); break;
    case Command::FitWidth: chooseFit(FitMode::Width); break;
    case Command::FitHeight: chooseFit(FitMode::Height); break;
    case Command::Fill: chooseFit(FitMode::Fill); break;
    case Command::LockZoom: toggleLockZoom(); break;
    case Command::ActualSize: chooseFit(FitMode::Actual); break;
    case Command::FullScreen: toggleFullScreen(); break;
    case Command::Minimize: minimize(); break;
    case Command::FillScreen: fillScreen(); break;
    case Command::CenterWindow: centerWindow(); break;
    case Command::Info: toggleInfo(); break;
    case Command::InfoBar: toggleInfoBar(); break;
    case Command::GridLines: showGridLinesMenu(QCursor::pos()); break;
    case Command::ShowGridLines: toggleGridLines(); break;
    case Command::MoreGridLines: stepGridLines(+1); break;
    case Command::FewerGridLines: stepGridLines(-1); break;
    case Command::Checkerboard: toggleCheckerboard(); break;
    case Command::Gallery: toggleGallery(); break;
    case Command::Toolbar: toggleMainToolbar(); break;
    case Command::RotateClockwise: rotate(1); break;
    case Command::RotateCounterclockwise: rotate(-1); break;
    case Command::FlipHorizontal: flipHorizontal(); break;
    case Command::FlipVertical: flipVertical(); break;
    case Command::ColorPicker: togglePicker(); break;
    case Command::Magnifier: toggleMagnifier(); break;
#ifdef IMAGEVIEWER_COMPARISON
    case Command::Comparison:
    case Command::Compare:
    case Command::CompareWipe:
    case Command::CompareToggle:
    case Command::CompareSideBySide:
    case Command::CompareDifference:
    case Command::LoadComparisonA:
    case Command::LoadComparisonB:
    case Command::SwapComparison: executeComparison(command); break; // A/B comparison (D-140)
#endif
    case Command::ExposureUp: adjustExposure(0.5f); break;
    case Command::ExposureDown: adjustExposure(-0.5f); break;
    case Command::ExposureReset: resetExposure(); break;
    case Command::ToneMap: toggleToneMap(); break;
    case Command::ClipWarning: toggleClipWarning(); break;
    case Command::FalseColor: setFalseColor(!m_falseColor); break;
    case Command::GamutWarning: toggleGamutWarning(); break;
    case Command::Waveform: toggleWaveform(); break;
    case Command::PlayPause: m_slideshow.running() ? toggleSlideshowPause() : togglePause(); break;
    case Command::PreviousFrame: stepFrame(-1); break;
    case Command::NextFrame: stepFrame(+1); break;
    case Command::Slideshow: toggleSlideshow(); break;
    case Command::About: showAbout(); break;
    case Command::CheckForUpdates: openReleasesPage(); break;
    case Command::AboutQt: QMessageBox::aboutQt(nullptr, tr("About Qt")); break;
    }
}

QString ViewerWindow::commandKey(Command command)
{
    return QString::fromLatin1(QMetaEnum::fromType<Command>().valueToKey(int(command)));
}

QList<QKeySequence> ViewerWindow::shortcutsFor(Command command) const
{
    if (!offered(command)) // Fill and Center outside macOS: no key, not even one of the user's (D-152)
        return {};
    const auto user = m_settings.shortcuts.constFind(commandKey(command));
    if (user != m_settings.shortcuts.cend())
        return *user;
    const auto &table = commands();
    const auto it = std::find_if(table.cbegin(), table.cend(), [command](const CommandInfo &i) { return i.command == command; });
    return it != table.cend() ? it->shortcuts : QList<QKeySequence>();
}

QString ViewerWindow::shortcutText(Command command) const
{
    const QList<QKeySequence> keys = shortcutsFor(command);
    return keys.isEmpty() ? QString() : keys.first().toString(QKeySequence::NativeText);
}

const ViewerWindow::CommandInfo *ViewerWindow::commandForKey(const QKeyEvent *e) const
{
    // Every combination this press stands for on the current keyboard layout, as Qt's own
    // shortcuts see it (on AZERTY the "1" key types "&" and gives 1 with Shift).
    // The key as pressed is tried first: Shift+1 on a US keyboard is "!" before it is "1".
    QList<QKeyCombination> candidates = QKeyMapper::possibleKeys(e);
    candidates.prepend(e->keyCombination());
    for (const QKeyCombination candidate : std::as_const(candidates)) {
        const QKeyCombination pressed = comparableKey(candidate);
        for (const CommandInfo &info : commands()) {
            const QList<QKeySequence> shortcuts = shortcutsFor(info.command);
            const bool match = std::any_of(shortcuts.cbegin(), shortcuts.cend(), [pressed](const QKeySequence &shortcut) {
                return shortcut.count() == 1 && comparableKey(shortcut[0]) == pressed;
            });
            if (match)
                return &info;
        }
    }
    return nullptr;
}

bool ViewerWindow::executeShortcut(QKeyEvent *e)
{
    const CommandInfo *info = commandForKey(e);
    if (!info)
        return false;
    // Holding a toggle must not flip it back and forth, nor a held Delete trash a folder.
    if (!e->isAutoRepeat() || info->repeats)
        run(info->command);
    return true;
}

void ViewerWindow::showOpenDialog()
{
    const QString path = chooseImageFile(tr("Open Image"),
                                         !m_image.path.isEmpty() ? QFileInfo(m_image.path).absolutePath() : m_lastDirectory);
    if (!path.isEmpty())
        openFile(path);
}

QString ViewerWindow::chooseImageFile(const QString &title, QString start)
{
    QStringList patterns;
    for (const QString &suffix : supportedSuffixes())
        patterns << QStringLiteral("*.") + suffix;
    //: File dialog filters: keep "%1", ";;" and "(*)" exactly.
    const QString filter = tr("Images (%1);;All files (*)").arg(patterns.join(QLatin1Char(' ')));
    if (start.isEmpty() || !QFileInfo(start).isDir())
        start = QStandardPaths::writableLocation(QStandardPaths::PicturesLocation);
    QFileDialog dialog(nullptr, title, start, filter);
    dialog.setFileMode(QFileDialog::ExistingFile);
    makeTransient(dialog, this);
    if (dialog.exec() == QDialog::Accepted && !dialog.selectedFiles().isEmpty())
        return dialog.selectedFiles().constFirst();
    return {};
}

void ViewerWindow::toggleInfoBar()
{
    // Like P for the panel, a switch (Settings::showInfoBar); how it shows when on is one choice
    // for a window and full screen (D-113).
    savePreference([show = !m_settings.showInfoBar](Settings &s) { s.showInfoBar = show; });
    if (infoBarMode() == InfoBarVisibility::Hover) { // shown now, then hidden as on hover
        setPointerAtTop(true);
        setPointerAtTop(false);
    }
    updateOverlay(); // the bar, and the room it takes from the waveform's and the legend's panels (D-170)
}

void ViewerWindow::toggleGridLines()
{
    // On and off, as the checkerboard (the owner, D-134): off, the parts chosen are kept; on, they come
    // back, Thirds the first time (Settings::gridLinesLast).
    setGridLines(m_settings.gridLines == GridLines::None ? m_settings.gridLinesLast : GridLines::None, true);
}

void ViewerWindow::stepGridLines(int step)
{
    // Through the Settings' list, in its order of more parts, and no further than its ends (the owner,
    // D-135): Shift+L from none to halves and on to thirty-seconds, Ctrl+L back down to none.
    const int lines = std::clamp(int(m_settings.gridLines) + step, int(GridLines::None), int(GridLines::ThirtySeconds));
    setGridLines(GridLines(lines), true);
}

void ViewerWindow::setGridLines(GridLines lines, bool notice)
{
    // What L turns on next follows every choice but none (D-134).
    savePreference([lines](Settings &s) {
        if (s.gridLines != GridLines::None && lines == GridLines::None)
            s.gridLinesLast = s.gridLines;
        s.gridLines = lines;
        if (lines != GridLines::None)
            s.gridLinesLast = lines;
    });
    if (notice) // from the keyboard, which shows nothing of the choice otherwise
        //: A notice after L, Shift+L or Ctrl+L. %1 is the choice, e.g. "Thirds" or "None".
        showNotice(tr("Grid lines: %1").arg(gridLinesName(lines)));
    requestUpdate();
}

void ViewerWindow::toggleCheckerboard()
{
    savePreference([on = !m_settings.checkerboard](Settings &s) { s.checkerboard = on; });
    requestUpdate();
}

void ViewerWindow::toggleLockZoom()
{
    const bool on = !m_settings.lockZoom;
    savePreference([on](Settings &s) { s.lockZoom = on; });
    showNotice(on ? tr("Zoom locked: the next images keep it") : tr("Zoom unlocked"));
}

void ViewerWindow::showSettings()
{
    SettingsDialog dialog(m_settings, [this] {
        QList<ShortcutCommand> list;
        for (const CommandInfo &info : commands()) {
            if (!offered(info.command)) // Fill and Center outside macOS (D-152)
                continue;
            QString name = commandText(info.command);
            // Outside their submenu, "Clear List" and "Other Application…" need its title, and
            // "Restore Defaults" the window's it works in.
            if (info.command == Command::ClearRecent)
                name = commandText(Command::OpenRecent) + QStringLiteral(" › ") + name;
            else if (info.command == Command::OpenWithOther)
                name = commandText(Command::OpenWith) + QStringLiteral(" › ") + name;
            else if (info.command == Command::RestoreDefaults)
                name = buttonName(Command::Settings) + QStringLiteral(" › ") + name;
            list.append({commandKey(info.command), name, info.shortcuts, glyphFor(info.command), buttonName(info.command)});
        }
        return list;
    });
    makeTransient(dialog, this);
    // Apply and OK both deliver the values here; Cancel keeps whatever Apply already applied.
    connect(&dialog, &SettingsDialog::applied, this, &ViewerWindow::applySettings);
    // The reset closes the panels the settings hold; the color picker's, which none holds, with
    // them; the magnifier, a pointer, stays (the owner, D-154). The A/B comparison closes and the
    // slideshow stops, as their commands do, for what they show; the window's state and the view's
    // (full screen, the zoom, a turn, a paused animation) stay (the owner, D-155).
    connect(&dialog, &SettingsDialog::defaultsApplied, this, [this] {
        if (m_pickerOn)
            togglePicker();
        setFalseColor(false); // the one quality check no setting holds (D-169)
#ifdef IMAGEVIEWER_COMPARISON
        if (m_comparison.on()) // A/B comparison (D-140)
            run(Command::Compare);
#endif
        if (m_slideshow.running())
            run(Command::Slideshow);
    });
    dialog.exec();
}

void ViewerWindow::showAbout()
{
    QDialog dialog;
    dialog.setWindowTitle(tr("About ImageViewer"));
    // What the Settings' About tab shows too, from the same place (D-130).
    auto *layout = new QVBoxLayout(&dialog);
    const int side = aboutMargin(AboutPlace::Dialog); // as much room at the logo's side as beside it (D-131)
    layout->setContentsMargins(side, side, side, 16);
    layout->addWidget(aboutPanel(AboutPlace::Dialog));
    layout->addSpacing(8);
    auto *buttons = new QDialogButtonBox;
    QPushButton *ok = buttons->addButton(tr("OK"), QDialogButtonBox::AcceptRole);
    connect(ok, &QPushButton::clicked, &dialog, &QDialog::accept);
    ok->setDefault(true);
    layout->addWidget(buttons);
    makeTransient(dialog, this);
    ok->setFocus(); // not the first button in the chain, which Space would press
    dialog.exec();
}
