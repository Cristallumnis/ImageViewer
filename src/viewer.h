// The main window: a QWindow presented through QRhi so it can use an HDR
// swapchain (decision D-09). ViewerWindow is implemented in twelve files, and two more with the A/B
// comparison (D-140, D-142):
//   viewer.cpp      display and view state;
//   windowstates.cpp the window's states: the session's place, full screen (the image gliding), minimized;
//   navigation.cpp  the folder, loading, preloading (D-33) and watching for changes;
//   overlays.cpp    what is drawn over the image: information bar (D-34), navigation buttons, an
//                   error's message;
//   infopanel.cpp   the information panel with its histogram (D-34, D-115), and the notices;
//   toolbars.cpp    the toolbar at the top (D-87, D-112) and the slideshow's (D-65), and the hiding
//                   of those and of the gallery while the pointer is still;
//   commands.cpp    the command table and dialogs (D-30);
//   menus.cpp       the context menu, the toolbar's menus and, on macOS, the menu bar (D-136);
//   files.cpp       file operations: show, copy, rename, trash and undo, delete (D-41);
//   playback.cpp    animation playback and the slideshow (E6, E11, D-41);
//   input.cpp       the keyboard, the mouse and the wheel, the side zones and the pointer;
//   pointertools.cpp the pointer's tools: the color picker (D-115) and the magnifier (D-125);
//   comparing.cpp   the A/B comparison (D-138, D-140), a module built only with the CMake option
//                   IMAGEVIEWER_COMPARISON: every point where it meets the rest is marked "A/B comparison";
//   comparingview.cpp the comparison on screen: its layout, the wipe's divider, the labels, the picker on B (D-142),
//                   the toggle's hint (D-145).
// Its parts with state of their own are classes (D-102): Gallery (gallery.h), Slideshow
// (slideshow.h, the slideshow's clock), VectorDetails (detail.h, the zoom's detail of an SVG),
// Toolbar and AutoHide (toolbar.h), ColorPicker (colorpicker.h), Magnifier (magnifier.h) and
// Comparison (compare.h).
#pragma once

#include "appearance.h" // activeTheme(), the theme over the image and of the menus (D-164)
#include "cache.h"
#include "colorpicker.h"
#ifdef IMAGEVIEWER_COMPARISON
#include "compare.h" // A/B comparison (D-140)
#endif
#include "detail.h"
#include "gallery.h"
#include "histogram.h"
#include "image.h"
#include "magnifier.h"
#include "menustyle.h"
#include "renderer.h"
#include "settings.h"
#include "slideshow.h"
#include "toolbar.h"

#include <QDateTime>
#include <QElapsedTimer>
#include <QFileSystemWatcher>
#include <QFutureWatcher>
#include <QImage>
#include <QHash>
#include <QKeySequence>
#include <QList>
#include <QLocale>
#include <QPainterPath>
#include <QPointF>
#include <QSet>
#include <QStringList>
#include <QThreadPool>
#include <QTimer>
#include <QWindow>

#include <QLoggingCategory>

#include <atomic>
#include <functional>
#include <memory>
#include <optional>

// The one space between the interface's components, and between them and the window's edges
// (the owner, D-149): every panel, bar and tooltip over the image, and the gallery; its one exception
// the gallery at its Position Center, its bar raised so that the enlarged thumbnail touches the
// window's bottom (D-61, D-151, D-152, D-159). The menus
// keep their own, MenuStyle::kMenuSpacing, from what opens them (D-151 to D-153). What is drawn
// over the image rounds its corners by kPanelRadius (D-58, D-60). Logical pixels.
inline constexpr double kComponentSpacing = 8.0;
inline constexpr double kPanelRadius = 8.0;
inline constexpr int kFolderSettleMs = 300; // changes on disk come in bursts: listed again once they settle
// How long the pointer rests on a toolbar's button or a gallery's thumbnail before its tooltip
// shows (D-116): one time for every tooltip of ours (the owner, D-122).
inline constexpr int kTooltipDelayMs = 500;
// How long every tooltip of the application stays before it hides by itself (the owner, D-154; 8 s,
// D-155): ours over the image (the toolbars', the gallery's, the color picker's) and Qt's in the menus
// and dialogs (main.cpp). One that timed out shows again once the pointer leaves what it names.
inline constexpr int kTooltipTimeoutMs = 8000;
// The window's least size, logical pixels; also when the window takes an image's size.
inline constexpr QSize kMinWindowSize(320, 240);
// File sizes as the platform's file manager shows them: Explorer counts in 1024s, Finder and the
// Linux desktops in 1000s (overlays.cpp).
QString fileSizeText(qint64 bytes, const QLocale &locale);
// A zoom as the information bar writes it: "100" only when the image really is shown 1:1 (nearest
// sampling); otherwise one decimal (overlays.cpp).
QString zoomNumber(double zoom, const QLocale &locale);
// Between the information bar's facts, the title's and a gallery tooltip's.
inline const QString kFieldSeparator = QStringLiteral("   ·   ");
// The panels' painting, shared by overlays.cpp, infopanel.cpp and comparingview.cpp: a transparent canvas of `logical`
// pixels at the screen's ratio; text in the panels' look (D-49), with its optional outline; a text
// isolated from the layout's direction.
class QPainter;
QImage overlayCanvas(const QSizeF &logical, qreal dpr);
void drawPanelText(QPainter &painter, const QRectF &rect, int flags, const QString &text, const QColor &colour,
                   bool outline);
QString isolated(const QString &text);

// A reduced image as the gallery takes it (gallery.h), with the texts of its tooltip; null for one that failed.
QImage galleryThumbnail(const Image &image);

// One step of Zoom In or Zoom Out, and of a wheel notch.
inline constexpr double kZoomStep = 1.25;

class QAction;
class QMenu;
class QMenuBar;
class QTranslator;
class QVulkanInstance;
class QWidget;

// Dialogs and menus are widgets; the viewer is a QWindow. Parenting their native window
// keeps them above it, centred on it and, on Wayland, positioned at all.
void makeTransient(QWidget &widget, QWindow *parent);

// The interface's response times, for the tests (D-94): main.cpp's event-loop ticks, render()'s long frames.
Q_DECLARE_LOGGING_CATEGORY(lcLatency)

class ViewerWindow : public QWindow {
    Q_OBJECT

public:
    explicit ViewerWindow(QVulkanInstance *vulkan = nullptr);
    ~ViewerWindow() override;

    void openFile(const QString &path);
    // Shows the window where the previous session left it (when remembered), else at a default size.
    void showRestored(const SessionState &session);
    // macOS, before the application object: the menu bar gets none of AppKit's own items (D-136).
    static void prepareMenuBar();

    // Every user command: one table drives the keyboard, the context menu and its submenus.
    enum class Command {
        Open, OpenRecent, ClearRecent, ShowInFolder, OpenWith, OpenWithOther, CopyImage, CopyPath,
        Rename, MoveToTrash, DeletePermanently, UndoTrash, Settings, Quit,
        Previous, Next, First, Last,
        ZoomIn, ZoomOut, Fit, FitWidth, FitHeight, Fill, ActualSize, LockZoom,
        FullScreen, Minimize, FillScreen, CenterWindow, Info, InfoBar, GridLines, ShowGridLines, MoreGridLines, FewerGridLines, Checkerboard,
        Gallery, Toolbar,
        RotateClockwise, RotateCounterclockwise, FlipHorizontal, FlipVertical, ColorPicker, Magnifier,
#ifdef IMAGEVIEWER_COMPARISON // A/B comparison (D-140): its menu, A on and off, its modes, loading A and B, the swap
        Comparison, Compare, CompareWipe, CompareToggle, CompareSideBySide, CompareDifference, LoadComparisonA,
        LoadComparisonB, SwapComparison,
#endif
        ExposureUp, ExposureDown, ExposureReset, ToneMap, GainMap, ClipWarning, FalseColor, GamutWarning, Waveform,
        PlayPause, PreviousFrame, NextFrame, Slideshow,
        About, CheckForUpdates, AboutQt,
    };
    Q_ENUM(Command) // its names are the keys of the user's shortcuts (D-52)

protected:
    bool event(QEvent *e) override;
    void exposeEvent(QExposeEvent *e) override;
    void resizeEvent(QResizeEvent *e) override;
    void moveEvent(QMoveEvent *e) override;
    void keyPressEvent(QKeyEvent *e) override;
    void mousePressEvent(QMouseEvent *e) override;
    void mouseMoveEvent(QMouseEvent *e) override;
    void mouseReleaseEvent(QMouseEvent *e) override;
    void mouseDoubleClickEvent(QMouseEvent *e) override;
    void wheelEvent(QWheelEvent *e) override;
#if defined(Q_OS_WIN)
    bool nativeEvent(const QByteArray &type, void *message, qintptr *result) override;
#endif

private:
    enum class Zone { None, Previous, Next }; // clickable window sides (D-31)

    // viewer.cpp
    void initializeRenderer();
    void render();
    void refreshOutput(); // the display, or what it shows, may have changed
    // windowstates.cpp: full screen and back with the image gliding (D-114), minimized and back.
    void toggleFullScreen();
    void leaveFullScreen(); // back to maximized or normal, whichever it was
    void minimize();
    void returnFromMinimized(); // full screen or maximized again, as before minimize()
    void fillScreen();   // maximized: the screen's free area, not full screen (D-152)
    void centerWindow(); // in the middle of the screen's free area, a tenth of it free on every side (D-152, D-158)
    void startGlide();            // before the window changes: where the image is on the screen
    void windowChanged();         // the window has its new size: the glide starts
    void presentChangedWindow();  // Windows: the first frame of the new size at once
    QRectF glidedImageRect(const QRectF &target); // device pixels: on its way there during a glide
    void applySettings(const Settings &settings);
    // Sets one preference changed outside the Settings dialog (a toggle) and saves it into the
    // stored preferences rather than saving all of this instance's: another instance may have
    // saved others since this one started.
    void savePreference(const std::function<void(Settings &)> &change);
    void saveSession() const;

    QSizeF deviceSize() const;
    // Where the image is laid out, device pixels: the window, or its half while two images are compared
    // side by side (D-140); fitting and panning follow it.
    QSizeF viewSize() const;
    QPointF viewCentre() const;
    QSizeF displayedImageSize() const; // after view rotation
    double fitZoom(FitMode mode, QSizeF view = {}) const; // in `view` (default: the window's device size)
    double currentZoom() const; // of the texture: device pixels per texel
    double sourceScale() const; // the file's pixels per texel: above 1 for a texture drawn smaller
    double naturalZoom() const; // the texture's zoom at 100 %: an SVG's own pixels one per device pixel (D-94)
    double shownZoom() const;   // of the file's own pixels
    double percentZoom() const; // the per cent shown: 100 % one pixel of the larger image compared per device pixel (D-140)
    QRectF imageRect() const;
    void zoomAt(double factor, const QPointF &devicePos);
    void chooseFit(FitMode mode); // a command: the mode stays for the next images (D-65)
    void setFit(FitMode mode);
    void resetPan();      // centred; a width-fitted image from its top
    bool canPan() const;  // the image is larger than the window
    void clampPan();
    void matchWindowToImage(); // the window at the image's size, within Settings::windowFitPercent of the screen
    Renderer::Frame imageFrame() const; // colour-related fields of the current frame
    int textureLimit(const QString &path) const; // longest side the GPU texture may have
    void recoverFromDeviceLoss();
    QRectF zoneButtonRect(Zone zone) const;      // device pixels (overlays.cpp)
    // input.cpp
    double sideZoneWidth() const;                // logical pixels; 0 without side zones
    bool inSideStrip(const QPointF &position) const; // over a side zone, even one with nothing to do
    Zone zoneAt(const QPointF &position) const;  // logical pixels
    void setHoverZone(Zone zone);
    void cancelPress();   // a press whose release goes elsewhere clicks nothing
    void pointerActive(); // shows the pointer again and restarts its hiding timer
    void updateCursor();
    // The color picker (m_picker, D-115): while it is on, a click on the image picks the pixel under
    // the pointer instead of the side zones and full screen; its panel, above the information panel,
    // shows the loupe and the values, a click on one copies it.
    void togglePicker();
    ColorPicker::Look pickerLook() const;
    ColorPicker::Source pickerSource() const;
    // The colour of a texel of `pixels`, `image`'s (or the frame on screen's), with its other version's (D-183).
    static ColorPicker::Sample sampleOf(const Image &image, const PixelBuffer &pixels, QPoint texel);
    void updatePicker();           // its panel laid out and drawn when it changed
    QRectF pickerRect() const;     // device pixels: its panel; empty when off
    int pickerRowAt(const QPointF &position) const; // logical pixels: a value's index, or -1
    bool overPicker(const QPointF &position) const; // logical pixels: on its panel
    // The texture's pixel under `position` (logical pixels); none outside the image.
    std::optional<QPoint> texelAt(const QPointF &position) const;
    void pickAt(const QPointF &position);
    void fillFileValue(); // the picked pixel's value in the file, from m_fileSamples or once read
    void fileSamplesRead();
    void placePicker(Renderer::Frame *frame) const;
    void copyPickerValue(int row);
    // The magnifier (m_magnifier, D-125 to D-127; pointertools.cpp): while it is on, a round lens under
    // the pointer shows the image larger and stands for the pointer over the image; the side zones
    // rest, as while picking. The picker and it are never on together.
    void toggleMagnifier();
    // The wheel, or a trackpad's scroll, while it is on: its zoom over the lens, its radius with Ctrl;
    // true when it took the wheel.
    bool magnifierWheel(const QWheelEvent *e);
    QString magnifierZoomNotice() const; // "Magnifier zoom: 4:1", when it is turned on or its zoom changes
    bool overInterface(const QPointF &position) const; // logical pixels: on anything drawn over the image
    bool magnifierShows() const;   // the lens under the pointer this frame
    void placeMagnifier(Renderer::Frame *frame) const;

    // View actions.
    void rotate(int quarterTurns);
    void flipHorizontal();
    void flipVertical();
    void adjustExposure(float ev);
    void resetExposure();
    void toggleToneMap();
    void toggleGainMap();
    void toggleClipWarning();
    void toggleInfo();

    // navigation.cpp
    QString currentPath() const; // the requested entry of m_files, empty when there is none
    void startLoading(int index);
    // Another image of the folder, asked for by the user or the slideshow: `direction` (1 or -1)
    // says which neighbour is preloaded first, and a slideshow's interval starts again.
    void goTo(int index, int direction);
    void step(int delta);
    bool hasNeighbour(int delta) const; // false at either end when navigation does not loop
    bool canStep(int delta) const;      // Previous and Next: A's neighbour, or B's while it stays (D-142)
    bool hasOtherImages() const;        // First, Last and the slideshow: likewise
    void goToEnd(bool last);            // First and Last
    QStringList neighbourhood() const;  // current image, then the neighbours, direction of travel first
    QStringList retained() const;       // what the preload cache keeps (D-33): the neighbourhood, or the comparison's
    bool needsDisplay(const QString &path, int limit) const; // not what the window shows now
    void scheduleWork();                // show from the cache, else decode; then preload
    void startDecode(const QString &path, int limit, qint64 maxPixels, bool redraw = false);
    void decodeFinished();
    // The zoom's detail (D-93, m_details): the view at every frame, and what is drawn or fails.
    void updateDetail();
    // An SVG on screen drawn for a smaller window than this one (D-106): the window to draw it again
    // for, where that would show it without a detail; empty: none.
    QSize redrawWindow(const DetailView &view) const;
    // The window as an SVG is drawn for it (DecodeOptions::view), its sides exchanged for a view
    // turned a quarter (D-111).
    QSize vectorWindow(int quarterTurns) const;
    void detailDrawn(const VectorDetail &detail, const Image &image);
    void detailFailed(const VectorDetail &detail, const QString &error);
    void showImage(Image image, int limit, bool redrawn = false); // redrawn: the same view, for this window
    void clearShownImage();             // nothing on screen: no image, no animation
    void watchFile(const QString &path); // the one file watched, the image on screen; empty: none
    void reloadCurrent();               // decode the shown file again, keeping the view
    void setFolder(const QString &folder);
    void relist();                      // folder sorted and filtered per the settings, keeping the current file
    // Lists `folder` on a worker thread (a large folder took half a second) and hands the
    // sorted files to `done` on this thread, unless a newer listing was started meanwhile. The
    // settings' filter (D-130) leaves out other formats, but not `keep`, the image shown.
    void listFolder(const QString &folder, std::function<void(FolderListing)> done, const QString &keep = {});
    void applyListing(FolderListing listing);
    void refreshFolder();               // after a change on disk
    void removeCurrentFromList();       // the file is gone: the next one takes its place
    void showFolderEmpty();             // nothing left to show in the folder
    void reportOpenFailure(const QString &why); // a notice over a shown image, else the error
    void addRecentFile(const QString &path);
    // Every instance shares the recent files: a change is made to the stored list, which may
    // have grown in another instance meanwhile, and m_recent follows it.
    void editRecentFiles(const std::function<void(QStringList &)> &edit);

    // playback.cpp: animation (E6) and slideshow (E11).
    struct FrameResult {
        int generation = 0; // m_frameGeneration when it was asked for
        int requested = 0;  // the index asked for (the reader wraps to 0 past the end)
        Animation::Frame frame;
        QString error;
    };
    bool onScreen() const; // exposed and not minimized: what is drawn is seen
    void resumeOnScreen(); // what waited for the window to come back goes on
    void startAnimation();
    void stopAnimation();
    void requestFrame(int index);
    void frameDecoded();
    void frameTimeout();
    void presentFrame(const Animation::Frame &frame);
    void togglePause();
    void toggleSlideshowPause();
    void stepFrame(int delta);
    void toggleSlideshow();
    void stopSlideshow();
    void slideshowDue(); // m_slideshow's interval ended: the next image, or the end

    // toolbars.cpp: the toolbar at the top (m_mainToolbar, D-87, D-112), its buttons the user's
    // commands, its "…" menu (D-113, D-148); the slideshow's toolbar (m_slideshowBar, D-65), stop and pause
    // or play below the information bar, in the same look (D-113); the hiding of the toolbars, the
    // gallery, the information bar and the information panel while the pointer is still (AutoHide).
    static std::optional<Glyph> glyphFor(Command command); // none: not a toolbar button
    QString buttonName(Command command) const; // its menu text, without the dialog's "…"
    Toolbar::Look toolbarLook() const;         // both bars'
    QList<Toolbar::Button> mainToolbarButtons() const;
    QList<Toolbar::Button> slideshowBarButtons() const; // stop, then pause or play
    void updateMainToolbar();       // its buttons' states, laid out for the window, drawn when changed
    QRectF mainToolbarRect() const; // device pixels; empty when not shown
    double mainToolbarReserve() const; // logical pixels it takes from the window's top while it shows
    int mainToolbarAt(const QPointF &position) const; // logical pixels: a button's id, Toolbar::kMore, or -1
    void setMainToolbarHover(int id);
    void setSlideshowBarHover(int id);
    // Tooltips over the image (D-116): drawn by us in the panels' look on the hover's colour,
    // kComponentSpacing from what they name (below a button, above a thumbnail) or from the pointer (a picker's value).
    enum class TipSource { None, Toolbar, Gallery, Picker };
    enum class TipPlace { Below, Above, Pointer };
    void showTip(TipSource source, const QString &text, const QRectF &anchor, TipPlace place); // anchor: logical pixels
    void hideTip(TipSource source = TipSource::None); // None: whichever shows
    void tipExpired(); // kTooltipTimeoutMs after it showed (D-154)
    void redrawTip(); // the tooltip shown, drawn again in the theme now in effect (D-164)
    QRectF tipRect() const;         // device pixels; empty: none
    void showPendingTip();          // the pointer rests on a toolbar's button or a thumbnail
    void showToolbarTooltip();      // the hovered button's name and key
    void toolbarButtonClicked(int id); // a button of either bar, or a row of the "…" menu
    void showMoreMenu(const QPoint &topRight); // "…": the buttons a narrow window cannot hold, as a menu (D-148)
    void showOpenWithMenu(const QPoint &globalPos);
    void fillOpenWithMenu(QMenu *menu); // the system's applications for the image, and "Other Application…"
    void toggleMainToolbar();
    bool slideshowInMainToolbar() const; // its buttons show there: the slideshow's own toolbar does not (D-112)
    bool galleryShown() const;           // on screen: on, and not hidden by itself
    QRectF slideshowToolbarRect() const; // device pixels; empty when hidden
    int slideshowBarAt(const QPointF &position) const; // logical pixels: a button's id, or -1
    void showSlideshowToolbar(); // when the slideshow starts
    void updateSlideshowToolbar();
    void configureAutoHide();    // from the settings: one delay, a switch each (D-113)

    // overlays.cpp
    void updateOverlay();               // everything over the image: the information panel, the information bar...
    void updateInfoBar();
    void updateMessage();               // m_error, in the middle of the window (D-63)
    QRectF messageRect() const;         // ...its place, device pixels; empty: none
    // The gallery (m_gallery, D-60), laid out for the window; navigation.cpp.
    void updateGallery();
    void galleryClicked(int slot);
    void toggleGallery();
    // The information bar's facts for `fields`, in its order and wording; also the title's (D-58).
    QStringList infoBarParts(const QList<InfoBarField> &fields, int *nameIndex = nullptr) const;
    // A gallery thumbnail's tooltip (D-116, D-117, D-120): the information bar's chosen facts of its file,
    // the name, dimensions and size on the first line, the others on the second; never the zoom.
    QString galleryTipText(int file) const;
    void updateTitle(); // per Settings::titleMode
    InfoBarVisibility infoBarMode() const; // for full screen or window, whichever applies
    bool infoBarVisible() const;
    void setPointerAtTop(bool atTop);
    double topActivationHeight() const; // logical pixels
    void placeOverlays(Renderer::Frame *frame) const;
    QRectF infoPanelRect() const; // device pixels: the information panel with its notices; empty: none
    QRectF infoBarRect() const;   // device pixels: the information bar; empty when it does not show
    bool overHistogramChoice(const QPointF &position) const; // logical pixels: on the panel's histogram choice
    // Its menu (D-117, D-148), one of ours below the choice: Colors, Luminance and None.
    QString histogramModeName(HistogramMode mode) const;
    void showHistogramMenu();
    void chooseHistogramMode(HistogramMode mode);
    void updateNavigationButtons();
    void showNotice(const QString &text); // brief message, in a panel over the information panel
    // Gain maps (D-183): an image's, while they are used; and its HDR version, where that is the other one,
    // which the checks, the histogram, the waveform and the peak are then about (null: the image itself).
    std::optional<GainMapMix> gainMapOf(const Image &image) const;
    const AlternateVersion *hdrVersion(const Image &image) const;
    QString gainMapText(const Image &image, const QLocale &locale) const; // the information panel's row
    void checkAlternateUpload(Image *image, bool second); // the GPU had no room for both versions
    const Image &panelImage() const; // the image the information panel describes: the one under the pointer (D-140)
    // A plot's dark well in `plot`, the same in both themes (D-164), and the ink on it: the histogram's, the waveform's.
    QColor drawPlotWell(QPainter &painter, const QRectF &plot) const;

    // qualitycheck.cpp: False Color, the Gamut Warning and the waveform (O7, D-169). The first two change
    // the image, so they last as long as the session; the waveform is a panel, a preference.
    void setUpQualityChecks(); // the constructor
    void followHeadroom(); // macOS: the display's, while what shows depends on it
    bool qualityChecksAvailable() const; // an image on screen, and not the A/B comparison's difference
    void setFalseColor(bool on);
    void toggleGamutWarning();
    void toggleWaveform();
    void chooseGamut(GamutTarget target); // ...and the warning on
    QString gamutMenuTitle() const;
    void fillGamutMenu(QMenu *menu);
    FalseColor::Checks qualityChecks() const; // as a frame draws them now
    QString displayLimitText(const QLocale &locale) const; // the legend's: the display's peak in the content's cd/m²
    // The waveform's and the legend's panels: what they are to show, measured; where they go, once the
    // panels stacked at the window's side are measured (updateOverlay()); drawn when what they show changes.
    struct Scopes {
        FalseColor::Legend legend;
        std::shared_ptr<const Waveform> waveform;
        QString title;           // the waveform's
        double width = 0;        // both panels', logical pixels, as the rest
        double waveformHeight = 0; // 0: not shown
        double legendHeight = 0;   // likewise
        double room = 0;         // the window's height they may take: above the gallery, below what shows at its top
    };
    Scopes scopesWanted() const;
    double placeScopes(const Scopes &wanted, const QSizeF &stack); // returns the width the stack is drawn at (D-150)
    void drawScopes(const Scopes &wanted);
    QRectF scopesRect() const; // device pixels; empty: neither shows

    // commands.cpp
    struct CommandInfo {
        Command command;
        QList<QKeySequence> shortcuts;
        bool repeats; // acts again while the key is held (navigation, zoom); toggles and file actions do not
    };
    static const QList<CommandInfo> &commands();
    static QString commandKey(Command command);
    QList<QKeySequence> shortcutsFor(Command command) const; // the user's, else the defaults
    QString shortcutText(Command command) const;             // ...the first, as a tooltip names it; empty: none
    QString commandText(Command command) const;
    bool isCommandEnabled(Command command) const;
    bool isCommandChecked(Command command, bool *checkable) const; // and enabled: a switch with nothing to act on shows off
    bool isCommandOn(Command command, bool *checkable) const;
    void run(Command command);     // every way of giving a command comes here: keys, menus, mouse
    void execute(Command command); // run()'s work, once the command is enabled
    const CommandInfo *commandForKey(const QKeyEvent *e) const; // the command a key press gives, if any
    bool executeShortcut(QKeyEvent *e); // true when a command took the key
    void showOpenDialog();
    QString chooseImageFile(const QString &title, QString start); // the Open dialog's; empty: cancelled
    void toggleInfoBar();
    // The grid lines (D-132, D-134, D-135): L on and off, Shift+L more parts and Ctrl+L fewer, each with a
    // notice; and their choices as a menu, the toolbar's button's and the View menu's.
    void toggleGridLines();
    void stepGridLines(int step);
    void setGridLines(GridLines lines, bool notice);

    // menus.cpp: the context menu, the menus of their own (the toolbar's buttons) and, on macOS, the
    // menu bar (D-30, D-96, D-136); what any of them chose runs once it is gone (D-85).
    // Every menu of ours in the panels' look (D-148), its rows with the commands' glyphs: a toolbar
    // button's (glyphFor()), or the menus' own for what is no button; none: no glyph.
    static std::optional<Glyph> menuGlyphFor(Command command);
    QAction *addCommand(QMenu *menu, Command command);
    QMenu *addSubmenu(QMenu *menu, const QString &title, Glyph glyph); // a submenu's row, with its glyph
    void styleMenu(QMenu &menu); // the menus' look (MenuStyle::panelFor(), D-161, D-164), on the menu and its submenus
    void popUpMenu(QMenu &menu, const QPoint &globalPos); // shows a menu of ours, then runs its choice
    void showContextMenu(const QPoint &globalPos);
    void fillViewMenu(QMenu *view, bool menuBar); // the menu bar's has Full Screen in its Window menu
    void fillImageMenu(QMenu *image);
    void fillColorMenu(QMenu *color);
    void fillJumpMenu(QMenu *go);
    void showRecentMenu(const QPoint &globalPos); // Open Recent as a menu of its own (D-125)
    void fillRecentMenu(QMenu *menu); // the recent files and "Clear List": the context menu's and the toolbar's
    void fillGridLinesMenu(QMenu *menu, bool withCommands);
    void showGridLinesMenu(const QPoint &globalPos);
    void installMenuBar();   // macOS: the menu bar, with About and Settings in the application menu
    void translateMenuBar(); // ... in the language shown
    void updateMenuBar();    // ... its keys, ticks and greyed items as they are now
    void toggleCheckerboard();
    void toggleLockZoom();
    void showSettings();
    void showAbout();
    bool currentFileIsShown() const; // the displayed image is the current entry of the folder

    // files.cpp
    void showInFolder();
    void openWithOtherApplication();
    void copyImage();
    void startCopy(const QString &path, int frame); // frame: of an animation, the one on screen
    void imageCopied();
    void copyPath();
    void renameFile();
    void moveToTrash();
    void deletePermanently();
    void undoTrash();

    Renderer m_renderer;
    bool m_rendererReady = false;
    bool m_rendererFailed = false;
    Settings m_settings;
    QString m_lastDirectory;
    QStringList m_recent; // Open Recent, most recent first

    QStringList m_files;
    int m_index = -1;
    int m_direction = 1; // of the last step: the neighbour ahead is preloaded first
    QString m_textureCapPath; // the file whose upload the GPU refused...
    int m_textureCap = 0;     // ...and the size that file is decoded at now
    // Decodes run on their own thread: decodeImage() itself fans out on the global pool
    // with blockingMap, which deadlocks if the decode occupies the pool's only thread.
    // One decode at a time: they cannot be cancelled, and each needs a full image of memory.
    QThreadPool m_decodePool;
    QFutureWatcher<Image> m_watcher;
    // Animation (playback.cpp): the next frame is decoded on its own thread while the shown
    // one is on screen; a frame is shown when both its turn has come and it is ready.
    std::shared_ptr<Animation> m_animation;
    QThreadPool m_framePool;
    QFutureWatcher<FrameResult> m_frameWatcher;
    bool m_frameBusy = false;   // as m_decodeBusy, for m_frameWatcher
    int m_frameGeneration = 0;  // changes when the animation shown changes
    int m_frameIndex = 0;       // the frame on screen
    PixelBuffer m_framePixels;  // ...its pixels (none for the first frame, which m_image's file gives), for the clipboard
    std::shared_ptr<const Histogram> m_frameHistogram; // ...and its histogram (none for the first frame)
    std::shared_ptr<const Waveform> m_frameWaveform; // ...and its waveform (likewise)
    int m_frameDurationMs = 0;  // ...and how long it stays
    QElapsedTimer m_panelRefreshed; // while playing, the panel's frame number follows at intervals
    int m_wantedFrame = -1;     // the frame to show next; -1: none
    std::optional<Animation::Frame> m_readyFrame; // decoded, waiting for its turn
    bool m_frameDue = false;    // its turn has come: show it as soon as it is decoded
    bool m_animationPaused = false;
    bool m_slideshowLeavesFullScreen = false; // it entered full screen (Settings::slideshowFullScreen)
    int m_loopsDone = 0;
    bool m_frameWaitsForScreen = false; // nothing is drawn while the window is off the screen
    QTimer m_frameTimer;
    Slideshow m_slideshow;
    Toolbar m_slideshowBar;       // the slideshow's toolbar (D-65, D-113)
    AutoHide m_toolbarHide;       // ...hidden while the pointer is still (Settings::slideshowToolbarAutoHide)
    qint64 m_slideshowBarTexture = 0; // the cache key of the texture the renderer has; 0: none
    bool m_slideshowBarShown = false;
    Toolbar m_mainToolbar;        // the toolbar at the top (D-112)
    AutoHide m_mainToolbarHide;   // ...hidden while the pointer is still (Settings::toolbarAutoHide)
    qint64 m_mainToolbarTexture = 0; // as m_slideshowBarTexture
    bool m_slideshowInMainToolbar = false; // as last laid out
    QTimer m_tooltipTimer;        // a button's or a thumbnail's tooltip, once the pointer rests on it
    QString m_galleryTipPath;     // the file under the pointer in the gallery, whose tooltip is due or shown (D-124)
    TipSource m_tipSource = TipSource::None; // the tooltip shown...
    QString m_tipText;
    QRectF m_tipAnchor;           // ...what it names, logical pixels...
    TipPlace m_tipPlace = TipPlace::Below;
    QSize m_tipSize;              // ...its texture's size, device pixels...
    qreal m_tipDpr = 1.0;         // ...at this pixel ratio
    QTimer m_tipExpiry;           // kTooltipTimeoutMs from when a tooltip shows (D-154)
    TipSource m_tipExpired = TipSource::None; // the tooltip that timed out, not shown again...
    QString m_tipExpiredText;     // ...until the pointer leaves what it names
    AutoHide m_galleryHide;       // the gallery (Settings::galleryAutoHide)
    AutoHide m_infoBarHide;       // the information bar (Settings::infoBarAutoHide, D-113)
    AutoHide m_panelHide;         // the information panel (Settings::panelAutoHide); its notices stay
    // Set from startDecode() until decodeFinished(). Not m_watcher.isRunning(): that is false
    // as soon as the worker ends, while the finished signal is still queued, and setting a
    // new future then would discard the result that was never delivered.
    bool m_decodeBusy = false;
    int m_jobLimit = 0;                   // texture limit of the running decode
    int m_jobGeneration = 0;              // ...and the m_decodeGeneration it started in
    QString m_jobPath;                    // ...its file
    // ...set when its image is no longer wanted: a decode in a worker process ends at once (D-93)
    std::shared_ptr<std::atomic_bool> m_jobCancel;
    QSize m_jobRedraw; // ...the window it draws the SVG on screen again for (D-106); empty: no redraw
    // The SVG on screen drawn again for a window that outgrew it (D-106): the window wanted, asked
    // for once it has stayed as long as a detail waits for its view; one that failed, or gave no
    // larger image, is not asked for again while the window stays.
    QSize m_redrawWanted;
    QTimer m_redrawTimer;
    QString m_redrawFailedPath;
    QSize m_redrawFailed;
    VectorDetails m_details; // the zoom's detail of an SVG, drawn beside the decodes
    struct MenuBar { // macOS: the application's menu bar (installMenuBar())
        std::unique_ptr<QMenuBar> bar;
        std::unique_ptr<QTranslator> translator; // the application menu's About and Settings in our words
        QAction *about = nullptr, *updates = nullptr, *settings = nullptr; // the application menu's own
        QMenu *file = nullptr, *edit = nullptr, *view = nullptr, *image = nullptr, *color = nullptr;
        QMenu *window = nullptr, *help = nullptr, *jump = nullptr, *recent = nullptr, *openWith = nullptr;
    } m_menuBar; // its items name their command, or their grid lines' choice, in a property (updateMenuBar())
    int m_decodeGeneration = 0;           // changes when decoded descriptions become outdated (language)
    QFutureWatcher<QImage> m_copyWatcher; // full-resolution decode for the clipboard
    bool m_copyBusy = false;              // as m_decodeBusy, for m_copyWatcher
    QString m_copyPath;                   // being copied
    int m_copyFrame = 0;                  // ...that frame of it
    QString m_copyNext;                   // asked for while another copy ran; empty: none
    int m_copyNextFrame = 0;
    ImageCache m_cache;
    Gallery m_gallery; // reads m_settings and m_files, declared before it
    Image m_image; // metadata of the displayed image (pixels live on the GPU and in the cache)
    int m_shownLimit = 0;     // texture limit m_image was decoded at
    bool m_imageStale = false; // the shown image must be decoded or uploaded again
    QString m_folder;
    QFileSystemWatcher m_folderWatcher; // the folder and the shown file
    QTimer m_folderTimer;               // changes come in bursts: re-list once they settle
    quint64 m_listing = 0;              // generation of the latest folder listing
    struct TrashedFile {
        QString original;
        QString inTrash;
        qint64 size = -1;   // what was moved, so Undo never restores another file that
        QDateTime modified; // later took the same name in the trash
    };
    QList<TrashedFile> m_trashed; // for Undo, most recent last
    QString m_message; // status (an image reduced for the GPU), with the notices; cleared when an image arrives
    QString m_error;   // why no image is shown, in the middle of the window; cleared likewise
    QString m_awaitedPath; // asked for while another image is on screen; empty: none
    QString m_notice;  // confirmation of a command; disappears after a few seconds
    QTimer m_noticeTimer;

    // The zoom follows the window in this mode (D-51); without one, it is m_zoom.
    std::optional<FitMode> m_fit = m_settings.fitMode; // the first image follows the setting, locked or not
    double m_zoom = 1.0; // when not fitting: the zoom over naturalZoom(), 1 at 100 %
    bool m_windowMatched = false; // the window took the first image's size (WindowFit::FirstImage)
    QPointF m_pan;       // offset of the image centre from the window centre, device pixels
    QSizeF m_laidOutIn;  // the device size m_pan was last laid out in (resizeEvent)
    int m_quarterTurns = 0;
    bool m_mirrored = false;
    float m_exposureEv = 0.0f;
    QSize m_panelSize; // the information panel's, device pixels; empty when it is not shown
    QSize m_messageSize; // likewise for the error in the middle of the window
    QString m_messageKey;
    QString m_overlayOutput; // output description the panel and the information bar were built with
    QSize m_infoBarSize;  // device pixels; empty when there is nothing to show
    QString m_infoBarKey; // what the information bar's texture shows, to skip identical uploads
    QString m_panelKey;      // likewise for the information panel
    QRectF m_histogramChoice; // the panel's histogram choice, logical pixels in its texture; empty: none (D-116)
    bool m_histogramChoiceHover = false;
    bool m_grabbing = false;  // the image follows a drag: the closed hand (D-116)
    bool m_pointerAtTop = false; // on-hover mode: the information bar is shown
    QTimer m_infoBarTimer;    // hides it after the pointer has left the top band
    QRect m_normalGeometry;  // last geometry while neither maximized nor full screen
    QRectF m_glideFrom;      // where the image was on the screen, global logical pixels (D-114)
    QElapsedTimer m_glideClock; // running while the image glides to its new place
    bool m_glidePending = false; // the window is about to change: the glide starts when it has
    bool m_maximizedBeforeFullScreen = false;
    bool m_centreOnceNormal = false; // Center chosen in full screen: placed once full screen is left (D-158)
    Qt::WindowStates m_statesBeforeMinimize; // full screen or maximized: given back by returnFromMinimized()
    std::function<void()> m_menuChoice; // what a menu chose: run once the menu is gone (popUpMenu(), D-85)
    MenuStyle m_menuStyle; // every menu's of ours (D-148): outlives them, as a widget's style must

    bool m_dragging = false;
    QPointF m_dragOrigin;
    QPointF m_panOrigin;
    Zone m_hoverZone = Zone::None;
    QTimer m_pointerTimer;       // hides a still pointer (Settings::pointerAutoHide, autoHideMs)
    bool m_pointerHidden = false;
    Zone m_pressZone = Zone::None; // a press that may become a click on a side zone
    bool m_pressMoved = false;     // the press turned into a drag
    QPointF m_pointer;             // where the pointer is, logical pixels...
    bool m_pointerIn = false;      // ...when it is over the window

    ColorPicker m_picker;          // the color picker (D-115)
    Magnifier m_magnifier;         // the magnifier (D-125)
    bool m_pickerOn = false;
    qint64 m_pickerTexture = 0;    // the cache key of its panel's texture the renderer has; 0: none
    QSize m_pickerTextureSize;     // ...and its size
    int m_pickerPress = -1;        // a value pressed, copied when released on it
    bool m_pickPress = false;      // a press on the image that picks when released without a drag
    bool m_pressOnImage = false;   // the last press fell on the image: no control, panel or side took it
    bool m_previousPressOnImage = false; // ...and the one before: a double click needs both (mouseDoubleClickEvent())
    QString m_pickPath;            // the file of the pixel picked
    double m_pickerOffset = 0;     // logical pixels from the information layer's bottom to the panel's

    // The file's own samples, decoded again for the picker's value of the file (D-115), on m_samplesPool.
    std::shared_ptr<const FileSamples> m_fileSamples; // of m_image's file; null: not read
    QThreadPool m_samplesPool;
    QFutureWatcher<std::shared_ptr<const FileSamples>> m_samplesWatcher;
    bool m_samplesBusy = false;    // as m_decodeBusy
    QString m_samplesPath;         // the file being read

    // The quality checks (D-169, qualitycheck.cpp).
    bool m_falseColor = false;
    QTimer m_headroomTimer;        // macOS: the display's headroom read again (followHeadroom())
    QSize m_scopesSize;            // the texture of the waveform's and the legend's panels, device pixels; empty: none
    QString m_scopesKey;           // what it shows...
    std::shared_ptr<const Waveform> m_scopesWaveform; // ...and the waveform drawn
    struct ScopesPlace { // logical pixels
        enum class At { Nowhere, Stack, Beside, Opposite }; // over the panels at the window's side, next to them, or at the other side
        At at = At::Nowhere;
        double width = 0, waveformHeight = 0, legendHeight = 0; // as drawn; a height of 0: that panel has no room
        double inward = 0;     // from the window's side, its margin aside
        double up = 0;         // from the gallery or the window's bottom, likewise
        double height() const { return waveformHeight + legendHeight + (waveformHeight > 0 && legendHeight > 0 ? kComponentSpacing : 0.0); }
        bool operator==(const ScopesPlace &) const = default;
    } m_scopesPlace;

#ifdef IMAGEVIEWER_COMPARISON
    // comparing.cpp: the A/B comparison (m_comparison, D-138, D-140). B beside the image shown (A): chosen
    // with Ctrl+B, following A by name, decoded through A's path and the preload cache, shown only together
    // with its A; its commands and menu, the divider and the labels.
    static bool isComparisonCommand(Command command);
    QString comparisonCommandText(Command command) const;
    bool isComparisonCommandEnabled(Command command) const;
    bool isComparisonCommandChecked(Command command) const;
    void executeComparison(Command command);
    void fillComparisonMenu(QMenu *menu); // the Image menu's A/B Comparison and the toolbar button's
    void showComparisonMenu(const QPoint &globalPos);
    void setComparisonOn(bool on);
    void setComparisonMode(Comparison::Mode mode);
    void loadComparisonImage(bool second, const QString &forA = QString()); // Ctrl+A (A, as Open) and Ctrl+B (B)
    void setUpComparison();                   // the constructor: B's folder and file watched
    QString secondPathFor(const QString &aPath) const; // B for A: its counterpart or the B chosen; empty: none
    bool secondKnown() const;                 // B's folder's names are known (or B stays)
    void listSecondFolder(bool again = false); // ...listed off the interface's thread; `again`: changed on disk
    void forgetSecondFolder();
    void watchSecond();                       // B's folder and the B shown, watched as A's (D-142)
    void refreshSecond();                     // ...changed on disk
    bool comparingReference() const;          // a B that stays: the arrows move it, A stays (D-142)
    bool secondAwaited() const;               // ...moved, and not on screen yet
    bool secondHasNeighbour(int delta) const; // ...another image of B's folder that way
    bool hasOtherSecond() const;              // ...any other
    void stepSecond(int delta);
    void endSecond(bool last);                // ...B's folder's first or last image
    void moveSecond(qsizetype index, int direction);
    QStringList comparedNeighbourhood() const; // A, its B, then each neighbour and its B
    bool secondReady(const QString &bPath);   // on screen, decoded and waiting, or in the cache
    bool scheduleComparison();                // scheduleWork(): B first, then the pair together
    void secondDecoded(const Image &image, int limit); // decodeFinished()
    bool holdForSecond(Image &image, int limit);       // showImage(): a new A waits for its B
    void showSecond();                        // B as wanted for the A on screen
    void clearSecond();
    void checkSecondUpload();                 // render(): B refused by the GPU shows as B's error
    bool secondShown() const;                 // B drawn beside the A on screen
    double comparisonUnit() const;            // A's zoom at 100 %: the larger image one pixel per device pixel
    QSizeF orientedSecondSize() const;        // B's texture as the view turns it
    Comparison::Layout comparisonLayout(const QRectF &aRect) const; // device pixels, A at `aRect`
    void placeComparison(Renderer::Frame *frame); // holds side by side's line (D-165)
    void fillSecondStage(Renderer::Frame *frame) const; // B's peaks, for the output stage the panel describes
    void updateComparisonLabels();
    QRectF comparisonLabelsRect() const;      // device pixels; empty: none
    bool overDivider(const QPointF &position) const; // logical pixels: on the wipe's divider or its handle
    bool pressDivider(const QPointF &position);
    bool dragDivider(const QPointF &position);
    bool releaseDivider();
    bool flipsOnClick(const QPointF &position) const; // toggling: a click on the image flips A and B (D-143)
    // While two images are compared, the one the view shows at `position` (logical pixels), 'A' or 'B', or
    // 0 for neither (the background, or an image hidden there); with `side`, whose side it is on. -1: none compared.
    int comparedImageAt(const QPointF &position, bool side = false) const;
    QPointF comparisonViewPoint(const QPointF &devicePos) const; // side by side: a point of B's half in A's
    bool pickCompared(const QPointF &position); // the color picker's click on B (true: handled)
    void keepSecondPixels();                    // the picker on: B's pixels kept, as A's
    void followPointerImage();                  // the information panel follows the image under the pointer
    bool panelShowsSecond() const;              // ...B is there now (D-160)
    qsizetype secondPosition() const;           // B's place among its folder's images; -1: unknown (D-160)
    // The toggle's hint (D-145): how to flip A and B, in the window's middle when Toggle A/B starts, for two
    // seconds and while the pointer is on it, gone at the first flip; its "Don't show again" turns
    // Settings::toggleHint off.
    void showToggleHint();
    void hideToggleHint();
    bool updateToggleHint();       // updateMessage(): drawn in the message's place; false: not shown
    QRectF toggleHintRect() const; // device pixels; empty: none
    bool overToggleHintCheck(const QPointF &position) const; // logical pixels: on its "Don't show again"
    void tickToggleHint();         // ...clicked

    Comparison m_comparison;
    Image m_second;             // B on screen (its pixels on the GPU; kept while the color picker reads them)
    int m_secondLimit = 0;      // ...the texture limit it was decoded at
    bool m_secondStale = false; // ...to be uploaded again (a lost device) or decoded again (changed on disk)
    std::optional<Image> m_secondWaiting; // B decoded, waiting for its A
    struct WaitingImage {
        Image image;
        int limit = 0;
    };
    std::optional<WaitingImage> m_firstWaiting; // A decoded, waiting for its B
    struct SecondListing { // what B's folder is listed with (listSecondFolder())
        QString folder;    // empty: none
        bool follows = false;
        FolderSort sort = FolderSort::Name;
        bool descending = false;
        QSet<QString> only;
        bool operator==(const SecondListing &) const = default;
    };
    SecondListing wantedSecondListing() const;
    void applySecondListing(QStringList files); // a listing arrived
    SecondListing m_secondListed;  // m_secondFiles' listing
    QStringList m_secondFiles;     // B's folder's images: a batch's to follow by name, a reference's to step through
    qsizetype m_secondIndex = -1;  // ...the B chosen among them; -1: not listed
    SecondListing m_secondListing; // being listed
    quint64 m_secondListingGeneration = 0;
    mutable QHash<QString, QString> m_counterparts; // secondPathFor()'s answers for m_secondFiles
    QFileSystemWatcher m_secondWatcher; // B's folder and the B shown (D-142)
    QTimer m_secondTimer;               // as m_folderTimer
    int m_secondDirection = 1;          // the arrows' last way through B's folder: preloaded first
    bool m_dividerDrag = false;
    bool m_flipPress = false;      // a press that flips A and B when released without a drag (D-143)
    bool m_panelSecond = false;    // the pointer is over B: the information panel describes it
    QString m_panelDescribed;      // ...what it described last, logged when it changes (D-160)
    QSize m_comparisonLabelsSize;  // the labels' texture, device pixels; empty: none
    QString m_comparisonLabelsKey; // what it shows
    bool m_toggleHint = false;       // the toggle's hint shown (D-145)
    bool m_toggleHintTicked = false; // ...its "Don't show again" ticked
    bool m_toggleHintPress = false;  // ...a press on it: a click when released there
    QRectF m_toggleHintCheck;        // ...its place in the message's texture, device pixels
    QTimer m_toggleHintTimer;
#endif
};
