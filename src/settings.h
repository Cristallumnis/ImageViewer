// User preferences and session state, persisted with QSettings (decision D-29), the
// Settings dialog, and the user-interface languages (decision D-27).
#pragma once

#include "folder.h"
#include "glyphs.h"
#include "magnifier.h"
#include "renderer.h"

#include <algorithm>
#include <array>
#include <cmath>
#include <functional>
#include <iterator>
#include <optional>

#include <QColor>
#include <QDialog>
#include <QKeySequence>
#include <QList>
#include <QMap>
#include <QRect>
#include <QString>
#include <QStringList>

class QButtonGroup;
class QCheckBox;
class QComboBox;
class QDoubleSpinBox;
class QGroupBox;
class QKeySequenceEdit;
class QLabel;
class QLineEdit;
class QListWidget;
class QListWidgetItem;
class QPushButton;
class QShortcut;
class QSpinBox;
class QTabWidget;
class QToolButton;
class QTreeWidget;

// When the information bar at the top (E14, decision D-34) is shown.
enum class InfoBarVisibility { Always, Hover, Hidden };

// The facts the information bar can show, in the order the user chose.
enum class InfoBarField { Name, Dimensions, FileSize, Zoom, ColorSpace, Modified, Position, Output };

// How a newly shown image is zoomed (D-51): to fit the window, its width or its height, or to
// fill it. Images smaller than that stay at 100 % unless Settings::enlargeSmallImages.
enum class FitMode { Window, Width, Height, Fill, Actual }; // Actual: 100 %
// When the window takes the size of the image (D-51).
enum class WindowFit { Never, FirstImage, EveryImage };
// What the title bar shows (D-51, D-58): the information bar's fields, or a fixed set in its style.
enum class TitleMode { InfoBar, Name, Details, Everything };
// The information panel's histogram (D-115): the three colours (the owner's default), the luminance, or none.
enum class HistogramMode { Colors, Luminance, Off };
// The interface's text (D-85): the system's size, 2 or 4 pixels larger.
enum class FontSize { Small, Medium, Large };
// The grid lines over the image (the owner, D-132, D-134): none, or the image's width and height each
// cut into 2, 3, 4, 5, 6, 8, 16 or 32 equal parts; and their size: lines 1, 2 or 3 logical pixels wide,
// in dashes 4, 8 or 12 long, white and black in turn.
enum class GridLines { None, Halves, Thirds, Quarters, Fifths, Sixths, Eighths, Sixteenths, ThirtySeconds };
enum class GridLineSize { Small, Medium, Large };
// Where the gallery's enlarged thumbnail grows (the owner, D-159): upward from its square's bottom, which
// stays, the bar at the components' spacing from the window's bottom; or about the bar's middle line, the
// bar risen so that the enlarged tile touches the bottom (D-61, D-151).
enum class GalleryZoomPosition { Above, Center };

// Where the waveform's and the legend's panels go (the owner, D-170, D-171): the window's side of the other panels,
// its left, or the other one, the default; mirrored in right-to-left languages.
enum class ScopesSide { Panels, Opposite };
// The application's theme (the owner, D-164): the system's own, light or dark, followed as it changes;
// or one of the two whatever the system's.
enum class ThemeMode { System, Light, Dark };

// The two themes, each in one block (the owner, D-164): the scheme asked of the system, and every
// colour of ours in it. Over the image (the owner's group 1), the panels and their text and glyphs, at
// the overlay layers' opacities; everything else (his group 2) is the system's own in the theme's scheme,
// or Qt's own palette in Fusion where the system refuses that scheme (appearance.cpp), our menus on that
// palette's window colour. The light theme is the dark one's reverse.
struct Theme {
    Qt::ColorScheme scheme; // asked of the system
    QRgb panel;             // the panels over the image, at Settings::backgroundOpacity (D-49)
    int valueGrey;          // their values, names and glyphs; a menu's rows; the wipe's divider, the lens's ring
    int labelGrey;          // their labels; a menu's keys
    QRgb mark;              // what stands out of a panel, faintly: an unread thumbnail's tile
    QRgb background;        // the window's background at first (Settings::background(), one per theme)
    QRgb menuPanel;         // the menus' panel where the palette is not of this scheme (high contrast)
    int highlightOpacity;   // points of opacity the highlight's tiles and our tooltips take over the panels' (D-165)
    bool operator==(const Theme &) const = default;
};
// What the application looked like until 1.5: black panels, light text, the system's dark scheme
// (D-49, D-161).
inline constexpr Theme kDarkTheme{.scheme = Qt::ColorScheme::Dark,
                                  .panel = qRgb(0x00, 0x00, 0x00),
                                  .valueGrey = 240,
                                  .labelGrey = 190,
                                  .mark = qRgb(0xff, 0xff, 0xff),
                                  .background = qRgb(0x21, 0x21, 0x21),
                                  .menuPanel = qRgb(0x3f, 0x3f, 0x3f),
                                  .highlightOpacity = 0};
// Its reverse: white panels, dark text (255 less each grey), the system's light scheme; the highlight's
// tiles and our tooltips, made for the dark theme, 20 points more opaque, so darker over white (the
// owner, D-165: 10, then 10 more).
inline constexpr Theme kLightTheme{.scheme = Qt::ColorScheme::Light,
                                   .panel = qRgb(0xff, 0xff, 0xff),
                                   .valueGrey = 15,
                                   .labelGrey = 65,
                                   .mark = qRgb(0x00, 0x00, 0x00),
                                   .background = qRgb(0xd0, 0xd0, 0xd0),
                                   .menuPanel = qRgb(0xc0, 0xc0, 0xc0),
                                   .highlightOpacity = 20};

// Preferences the user sets (Settings dialog and a few toggles that persist).
struct Settings {
    // General
    QString language;          // empty: follow the system; otherwise a code from uiLanguages()
    FontSize fontSize = FontSize::Small; // dialogs, menus and the panels over the image
    bool confirmTrash = true;  // ask before moving a file to the trash
#ifdef IMAGEVIEWER_COMPARISON
    bool toggleHint = true;    // A/B comparison (D-145): how to flip A and B, shown when Toggle A/B starts
#endif
    bool reopenLastImage = false;
    bool welcomeScreen = false; // the logo for 2 s before the window opens (the owner, D-113)
    // How long the pointer stays still before what hides by itself hides: the toolbars, the
    // information bar, the information panel and the pointer, each by its own switch (the owner, D-113).
    int autoHideMs = 2000;
    // sRGB, the interface's accent over the image: behind the gallery's current and hovered
    // thumbnails (D-65) and a toolbar's switch that is on (D-112). Emerald.
    static constexpr QColor kDefaultHighlight{80, 200, 120};
    QColor highlight = kDefaultHighlight;
    // Window
    ThemeMode theme = ThemeMode::System; // the Application interface group's second row (the owner, D-164)
    // The background, one per theme (the owner, D-164): sRGB, shown at SDR white.
    QColor darkBackground = QColor(kDarkTheme.background);
    QColor lightBackground = QColor(kLightTheme.background);
    bool checkerboard = false; // checks behind transparent pixels instead of the plain background
    bool rememberGeometry = true;
    FitMode fitMode = FitMode::Window; // the zoom mode chosen last: new images open in it (D-65)
    bool enlargeSmallImages = false;
    bool lockZoom = false;           // new images keep the zoom, free or fitted (a toggle, Z)
    // The magnifier (D-125 to D-127): its zoom, one of Magnifier::kFactors, and its radius in logical
    // pixels, Magnifier::kMinRadius to kMaxRadius by kRadiusStep. The wheel over the lens and Ctrl
    // with the wheel change them as the Settings do (the owner, D-126).
    int magnifierZoom = 2;
    int magnifierRadius = 75;
    WindowFit windowFit = WindowFit::Never;
    int windowFitPercent = 80;       // largest share of the screen the window takes for an image
    TitleMode titleMode = TitleMode::InfoBar; // the owner's default (2026-11-18)
    GridLines gridLines = GridLines::None;    // the Application interface group's last row (D-132, D-135)
    GridLineSize gridLineSize = GridLineSize::Small;
    // The parts L turns on (D-134, D-135): the grid lines chosen last, never None;
    // Thirds until one is chosen. It follows `gridLines` whenever that is not None.
    GridLines gridLinesLast = GridLines::Thirds;
    bool pointerAutoHide = true;     // the pointer hides while it is still (autoHideMs)
    // Everything drawn over the image, the overlay layers (D-49, D-114): the panels, the information
    // bar, the gallery, the toolbars and their "…" panel, the side buttons; one background and one
    // text and icon opacity.
    int backgroundOpacity = 75; // percent (the owner, D-164)
    int textOpacity = 100;      // percent
    // Information
    bool showInfo = false;     // the information panel (P)
    HistogramMode histogram = HistogramMode::Colors; // at the top of the information panel (D-115)
    bool showInfoBar = false;  // the information bar (I); off at first: the toolbar and the gallery only (the owner, D-114)
    InfoBarVisibility infoBarVisibility = InfoBarVisibility::Always; // in a window and in full screen: always or at the top (D-113)
    bool infoBarAutoHide = false;    // the information bar hides while the pointer is still
    bool panelAutoHide = false;      // the information panel likewise (its notices stay)
    QList<InfoBarField> infoBarFields = defaultInfoBarFields(); // shown, in this order
    bool overlayOutline = false;       // dark outline around the text, for HDR highlights (D-58); dormant
                                       // (D-139): no option shows it, nothing loads or saves it
    // Navigation
    bool loop = true;          // wrap from the last image to the first and back: keys, mouse, slideshow, gallery
    bool sideZones = true;     // click the left/right edge of the window for previous/next
    int sideZoneWidth = 100;   // logical pixels (200 until 0.2, D-36)
    // Which formats the folder shows (the owner, D-130): all, a group, or the extensions written,
    // lower case and without the dot (parseExtensions()); the extensions are kept whatever is chosen.
    FolderFilter folderFilter = FolderFilter::All;
    QStringList filterExtensions;
    FolderSort sortBy = FolderSort::Name;
    bool sortDescending = false;
    bool preload = true;       // decode the next and previous images in advance (D-33)
    double slideshowSeconds = 2.0; // between images in the slideshow (E11); 2 s, the owner (D-126)
    bool slideshowFullScreen = false; // the slideshow starts in full screen (and leaves it when it ends)
    bool slideshowToolbarAutoHide = false; // its toolbar hides while the pointer is still (D-65); the user opts in
    bool galleryAutoHide = false;     // likewise the gallery (D-112)
    bool galleryTooltips = true;      // a thumbnail's file's facts above it, once the pointer rests on it (D-116)
    bool showGallery = true;          // the thumbnails at the bottom (G, D-60)
    int galleryThumbnailSize = 96;    // logical pixels, one of kGalleryThumbnailSizes (D-63)
    bool galleryZoom = false;         // the thumbnail under the pointer enlarges
    int galleryEnlargement = 50;      // logical pixels added to the thumbnail under the pointer
    GalleryZoomPosition galleryZoomPosition = GalleryZoomPosition::Above; // where it grows (the owner, D-159)
    // Toolbar (D-87, D-112).
    bool showToolbar = true;          // a toggle, T; on at first, with the gallery (the owner, D-114)
    bool toolbarNames = true;         // each button's name under it
    bool toolbarAutoHide = false;     // it hides while the pointer is still; the user opts in
    QStringList toolbarButtons = defaultToolbarButtons(); // command keys (D-52), kToolbarSeparator between groups
    // Color & HDR
    bool toneMap = true;       // BT.2390 tone mapping (a toggle, Ctrl+T)
    bool clipWarning = false;  // clipped or tone-mapped pixels painted in clipColor (a toggle, C)
    // A choice of its own (the owner, D-175), with the interface's highlight's colours and default (D-178).
    QColor clipColor = kDefaultHighlight;
    bool showWaveform = false; // the waveform's panel (a toggle, Shift+P, D-169)
    ScopesSide scopesSide = ScopesSide::Opposite; // its place and the legend's (the owner, D-171)
    bool showGamutWarning = false; // a toggle, Shift+K, kept as the waveform's (the owner, D-180)
    GamutTarget gamutTarget = GamutTarget::DisplayP3; // what it compares with (D-169)
    Renderer::OutputPreference output = Renderer::OutputPreference::Automatic;
    // Shortcuts (D-52): the user's own, per command key; a command not listed has its defaults.
    QMap<QString, QList<QKeySequence>> shortcuts;

    // Every number in the Settings moves by one of two steps, so the whole interface responds the
    // same way: sizes (pixels and percentages) by 5, times by half a second; the one exception is the
    // magnifier's radius, by Magnifier::kRadiusStep (the owner, D-126).
    static constexpr int kSizeStep = 5;
    static constexpr int kTimeStepMs = 500;
    static constexpr int kMinWindowFitPercent = 20;
    static constexpr int kMaxWindowFitPercent = 100;
    static constexpr int kMinSideZoneWidth = 80;
    static constexpr int kMaxSideZoneWidth = 400;
    static constexpr double kMinSlideshowSeconds = 0.5;
    static constexpr double kMaxSlideshowSeconds = 3600.0;
    static constexpr int kMinGalleryEnlargement = 10;
    static constexpr int kMaxGalleryEnlargement = 100;
    static constexpr std::array<int, 3> kGalleryThumbnailSizes = {64, 96, 128}; // small, medium, large
    static constexpr int kMinTextOpacity = 20; // never invisible
    // The highlight under the pointer: 20 points fainter than under what is current or on (D-85).
    static constexpr int kHoverFade = 20;
    // In the header, as defaultInfoBarFields(): the gallery's unit tests use them without settings.cpp.
    // The panels (D-49): the theme's colour at backgroundOpacity, its values and labels in its greys
    // (Theme::valueGrey, labelGrey). At the default 75 % the labels keep 4.5:1 over the image each theme
    // reads worst on: 5.6:1 over white in the dark theme, and over black in the light one (D-164).
    QColor panelBackground(const Theme &theme) const
    {
        QColor panel(theme.panel);
        panel.setAlpha(int(std::lround(backgroundOpacity * 2.55)));
        return panel;
    }
    QColor panelText(int grey) const { return QColor(grey, grey, grey, int(std::lround(textOpacity * 2.55))); }
    QColor background(const Theme &theme) const
    {
        return theme.scheme == Qt::ColorScheme::Light ? lightBackground : darkBackground;
    }
    // The highlight colour at the background's opacity (what is current, a switch that is on), or
    // kHoverFade fainter (what is under the pointer): the gallery's tiles, the toolbars' discs, the
    // menus' rows and our tooltips alike; the theme's highlightOpacity more opaque (D-165).
    QColor highlightTile(const Theme &theme, bool hovered) const
    {
        QColor tile = highlight;
        const int opacity = backgroundOpacity - (hovered ? kHoverFade : 0) + theme.highlightOpacity;
        tile.setAlpha(int(std::lround(std::clamp(opacity, 0, 100) * 2.55)));
        return tile;
    }
    // The grid lines' parts across the image (0: none), and a line's width and a dash's length in
    // logical pixels (D-132).
    static int gridParts(GridLines lines)
    {
        constexpr int parts[] = {0, 2, 3, 4, 5, 6, 8, 16, 32};
        static_assert(std::size(parts) == std::size_t(GridLines::ThirtySeconds) + 1, "one count for every choice");
        return parts[std::clamp(int(lines), 0, int(std::size(parts)) - 1)];
    }
    static int gridLineWidth(GridLineSize size) { return int(size) + 1; }    // 1, 2, 3
    static int gridDashLength(GridLineSize size) { return 4 * gridLineWidth(size); } // 4, 8, 12
    static constexpr int kMinAutoHideMs = 500;
    static constexpr int kMaxAutoHideMs = 10000;

    // The toolbar's buttons as the owner designed them (2026-11-18, 2026-11-24, 2026-11-29, 2026-11-30,
    // 2026-12-02, 2026-12-07, 2026-12-10): open, then open recent and open with, both off at first; first,
    // previous, the slideshow, next, last; the rotations, the flips, the A/B comparison, the color picker
    // and the magnifier; the grid lines, off at first, the checkerboard, the gallery, full screen; settings
    // and quit, the last group. A button of this layout that is not on the bar keeps its place in the
    // Settings' Toolbar tab (D-127, D-134, D-142, D-149).
    static constexpr QLatin1StringView kToolbarSeparator{"Separator"};
    static QStringList toolbarLayout() // in the header, as defaultInfoBarFields()
    {
        const QString separator(kToolbarSeparator);
        return {QStringLiteral("Open"), QStringLiteral("OpenRecent"), QStringLiteral("OpenWith"), separator,
                QStringLiteral("First"), QStringLiteral("Previous"), QStringLiteral("Slideshow"), QStringLiteral("Next"),
                QStringLiteral("Last"), separator, QStringLiteral("RotateCounterclockwise"),
                QStringLiteral("RotateClockwise"), QStringLiteral("FlipHorizontal"), QStringLiteral("FlipVertical"),
#ifdef IMAGEVIEWER_COMPARISON
                QStringLiteral("Comparison"), // A/B comparison (D-140): on at first, after the flips (the owner, D-142)
#endif
                QStringLiteral("ColorPicker"), QStringLiteral("Magnifier"), separator, QStringLiteral("GridLines"),
                QStringLiteral("Checkerboard"), QStringLiteral("Gallery"), QStringLiteral("FullScreen"), separator,
                QStringLiteral("Settings"), QStringLiteral("Quit")};
    }
    static QStringList defaultToolbarButtons() // the layout's buttons on the bar at first
    {
        QStringList buttons = toolbarLayout();
        buttons.removeAll(QStringLiteral("OpenRecent")); // off at first (the owner, D-127)
        buttons.removeAll(QStringLiteral("OpenWith"));
        buttons.removeAll(QStringLiteral("GridLines")); // off at first, the checkerboard on (the owner, D-149)
        return buttons;
    }
    // The last group, in its order: always at the end, after a separator of its own, and on the bar
    // when "…" takes other buttons (the owner, D-115).
    static QStringList finalToolbarGroup() { return {QStringLiteral("Settings"), QStringLiteral("Quit")}; }
    // `buttons` as the toolbar keeps them: each command once, no separator first, last or twice in
    // a row, and the last group at the end (finalToolbarGroup()). Names are not checked against the
    // commands, which the window does.
    static QStringList normalizedToolbar(const QStringList &buttons);

    // The six fields of ImageGlass issue #2475 (E14).
    static QList<InfoBarField> defaultInfoBarFields() // in the header: a Settings needs nothing else to be made (the unit tests)
    {
        return {InfoBarField::Name, InfoBarField::Dimensions, InfoBarField::FileSize,
                InfoBarField::Zoom, InfoBarField::ColorSpace, InfoBarField::Modified};
    }
    static const QList<InfoBarField> &allInfoBarFields();

    static Settings load(); // invalid or out-of-range stored values fall back to the defaults
    void save() const;

    bool operator==(const Settings &) const = default;
};

// Where the window was and what was open when the application last closed.
struct SessionState {
    QRect geometry;         // normal (not maximized) geometry, without the frame
    bool maximized = false;
    bool fullScreen = false;
    QString lastFile;
    QString lastDirectory;  // for the Open dialog

    static SessionState load();
    void save() const;
};

// Recently opened files, most recent first (the Open Recent menu, from the context menu and the
// toolbar, D-125). Saved at once, not at exit.
constexpr int kMaxRecentFiles = 16;
QStringList loadRecentFiles();
void saveRecentFiles(const QStringList &files);

// The Settings dialog's tab shown when it last closed; it opens there again. Saved at once.
int loadSettingsTab();
void saveSettingsTab(int tab);

// User-interface languages: English (the source language) and the translations that
// ship in the executable, with their names written in the language itself (D-27, D-32).
struct UiLanguage {
    QString code;       // Qt locale name, e.g. "pt" or "zh_CN"
    QString nativeName;
};
const QList<UiLanguage> &uiLanguages();

// Loads the translations for `code` (empty: the system's preferred languages), also Qt's
// own where they are installed, and sets the layout direction (right to left for Arabic
// and Urdu). Returns the language actually in use ("en" when nothing matched).
QString applyLanguage(const QString &code);

// The translated name of an information bar's field (also used by the viewer's tooltips).
QString infoBarFieldName(InfoBarField field);
// A magnifier's zoom as the interface writes it, "4:1": `factor` screen pixels for each pixel of the
// image, both numbers in the interface's digits (D-127).
QString magnifierZoomText(int factor);
// The grid lines' choice as the Settings name it, "Thirds" (D-132): their list, the toolbar's menu and
// the notices.
QString gridLinesName(GridLines lines);

// A key as shortcuts compare it, pressed or recorded: Shift is part of a printed symbol ("!" is
// Shift+1 and "+" Shift+= on a US keyboard), so it is ignored for every character key but
// letters and Space. The viewer's matching and the Settings' conflicts use the same rule.
QKeyCombination comparableKey(QKeyCombination combination);
bool sameShortcut(const QKeySequence &a, const QKeySequence &b);

// Text that reads left to right even in Arabic or Urdu, isolated (LRI … PDI) from the line around
// it: an extension, a key sequence ("Ctrl+," not ",Ctrl+") (shortcuts.cpp).
QString leftToRight(const QString &text);

// A command as the Shortcuts tab lists it: its stored key, its name in the interface language
// and its default shortcuts (the viewer's command table, D-30).
struct ShortcutCommand {
    QString key;
    QString name;
    QList<QKeySequence> defaults;
    std::optional<Glyph> glyph; // a button the toolbar can have (D-112), drawn so
    QString buttonName;         // ...and named so
};

class SettingsDialog : public QDialog {
    Q_OBJECT

public:
    // `commands` lists the commands in the current language (asked again after a language change).
    SettingsDialog(const Settings &settings, std::function<QList<ShortcutCommand>()> commands);
    Settings settings() const;

Q_SIGNALS:
    // Apply, or OK with changes not applied yet: the viewer takes the values at once.
    void applied(const Settings &settings);
    // Apply or OK after Restore Defaults, after `applied` if anything changed: the viewer closes
    // the panels no setting holds, as the reset closes those the settings hold (the owner, D-154).
    void defaultsApplied();

protected:
    void changeEvent(QEvent *event) override;
    void done(int result) override; // OK, Cancel, Esc or the close button: remembers the tab shown
    bool eventFilter(QObject *watched, QEvent *event) override;

private:
    void buildUi();
    void rebuildUi(); // in the new language, keeping what the dialog shows
    void restoreDefaults(); // in the dialog: Apply and OK apply them
    void apply();
    void updateApplyButton();
    void setValues(const Settings &settings);
    void fitInfoBarFields();
    void alignFilterAndSort(); // the filter's list and the sort's as wide, at every font size
    void fitToFont(); // after another font size: the information bar's fields all shown, room for the labels
    // A row of colour swatches and "Custom…" (the window's background, the interface's highlight, the
    // altered pixels' colour).
    struct ColorChoice {
        QButtonGroup *group = nullptr; // owned by the dialog, not by a widget
        QToolButton *custom = nullptr;
        const QColor *presets = nullptr;
        int presetCount = 0;
        QString dialogTitle;
        QColor color;
    };
    QLayout *colorRow(ColorChoice &choice, const QColor *presets, const QString *names, int count,
                      const QString &dialogTitle);
    QLayout *accentRow(ColorChoice &choice, const QString &dialogTitle);
    void setColor(ColorChoice &choice, const QColor &color);
    // The background row shows and edits the background of the theme chosen in the list above it, or
    // under "Follow system" of the theme the application is in (D-164).
    const Theme &backgroundTheme() const;
    void showBackgroundOf(const Theme &theme);
    void moveInfoBarField(int delta);
    // The fields every tab makes numbers with: sizes by Settings::kSizeStep (the magnifier's radius by its
    // own), times by half a second (D-61), and their units.
    static QSpinBox *sizeBox(int minimum, int maximum, const QString &suffix, int step = Settings::kSizeStep);
    static QDoubleSpinBox *secondsBox(double minimum, double maximum);
    static QString percent();
    static QString pixels();
    // windowsettings.cpp: the Window tab (D-114), with colorRow() to showBackgroundOf().
    QWidget *buildWindowTab();
    // formatsettings.cpp: the Image Formats tab (D-58).
    QWidget *buildFormatsTab();
    // toolbarsettings.cpp: the Toolbar tab (D-112).
    QWidget *buildToolbarTab();
    QListWidgetItem *separatorItem() const;
    void fillToolbarButtons(const QStringList &buttons);
    QStringList toolbarButtonsShown() const; // the chosen buttons and separators, in order
    void moveToolbarButton(int delta);
    // shortcuts.cpp: the Shortcuts tab (D-52).
    QWidget *buildShortcutsTab();
    void fillShortcutTable();
    int currentCommand() const;      // the selected row's index in m_commands; -1: none
    void refreshShortcutTexts();     // the table's shortcuts and the labels that name keys
    void showShortcutsOf(int row);   // in the two edit fields
    void setShortcuts(int row, QList<QKeySequence> shortcuts); // taken away from any other command

    Settings m_initial; // fields the dialog does not show are kept as they were
    Settings m_applied; // what the viewer uses now; Apply is enabled while the dialog differs
    bool m_defaults = false; // Restore Defaults pressed since the last Apply or OK
    bool m_rebuildQueued = false;

    std::function<QList<ShortcutCommand>()> m_commandsSource;
    QList<ShortcutCommand> m_commands;
    QMap<QString, QList<QKeySequence>> m_shortcuts; // what the Shortcuts tab shows, for every command
    QTreeWidget *m_shortcutTable = nullptr;
    QKeySequenceEdit *m_shortcutEdit = nullptr;
    QKeySequenceEdit *m_alternativeEdit = nullptr;
    QPushButton *m_shortcutDefault = nullptr;
    QLabel *m_shortcutNote = nullptr;
    bool m_keyInField = false; // a key press in a shortcut field is being handled
    QGroupBox *m_slideshowBox = nullptr; // their titles name the commands' keys
    QGroupBox *m_galleryBox = nullptr;
    QGroupBox *m_toolbarBox = nullptr;

    QTabWidget *m_tabs = nullptr;
    QPushButton *m_apply = nullptr;
    QPushButton *m_defaultsButton = nullptr; // names the command's key (refreshShortcutTexts)
    QShortcut *m_defaultsShortcut = nullptr; // the button's

    QComboBox *m_language = nullptr;
    QComboBox *m_fontSize = nullptr;
    QCheckBox *m_confirmTrash = nullptr;
#ifdef IMAGEVIEWER_COMPARISON
    QCheckBox *m_toggleHint = nullptr; // A/B comparison (D-145)
#endif
    QCheckBox *m_reopenLast = nullptr;
    QCheckBox *m_welcomeScreen = nullptr;
    QDoubleSpinBox *m_autoHide = nullptr;
    ColorChoice m_highlight;
    ColorChoice m_background;
    ColorChoice m_clipColor;
    std::array<QColor, 2> m_backgrounds; // the dark theme's and the light theme's (D-164)
    const Theme *m_backgroundTheme = nullptr; // whose m_background shows; none while the list is set
    QCheckBox *m_checkerboard = nullptr;
    QCheckBox *m_rememberGeometry = nullptr;
    QComboBox *m_theme = nullptr;
    QComboBox *m_fitMode = nullptr;
    QCheckBox *m_enlargeSmall = nullptr;
    QCheckBox *m_lockZoom = nullptr;
    QComboBox *m_magnifierZoom = nullptr;
    QSpinBox *m_magnifierRadius = nullptr;
    QComboBox *m_windowFit = nullptr;
    QSpinBox *m_windowFitPercent = nullptr;
    QComboBox *m_titleMode = nullptr;
    QLabel *m_gridLinesLabel = nullptr; // names the command's key (refreshShortcutTexts)
    QComboBox *m_gridLines = nullptr;
    QComboBox *m_gridLineSize = nullptr;
    QCheckBox *m_showInfo = nullptr;
    QComboBox *m_histogram = nullptr;
    QCheckBox *m_showInfoBar = nullptr;
    QComboBox *m_infoBarVisibility = nullptr;
    QCheckBox *m_infoBarAutoHide = nullptr;
    QCheckBox *m_panelAutoHide = nullptr;
    QListWidget *m_infoBarFields = nullptr;
    QSpinBox *m_backgroundOpacity = nullptr;
    QSpinBox *m_textOpacity = nullptr;
    // QCheckBox *m_overlayOutline = nullptr; // dormant (D-139)
    QCheckBox *m_pointerAutoHide = nullptr;
    QCheckBox *m_loop = nullptr;
    QCheckBox *m_sideZones = nullptr;
    QSpinBox *m_sideZoneWidth = nullptr;
    QComboBox *m_folderFilter = nullptr;
    QLineEdit *m_filterExtensions = nullptr;
    QComboBox *m_sortBy = nullptr;
    QCheckBox *m_sortDescending = nullptr;
    QCheckBox *m_preload = nullptr;
    QCheckBox *m_slideshowFullScreen = nullptr;
    QCheckBox *m_toolbarAutoHide = nullptr;
    QCheckBox *m_showGallery = nullptr;
    QComboBox *m_galleryThumbnailSize = nullptr;
    QCheckBox *m_galleryZoom = nullptr;
    QSpinBox *m_galleryEnlargement = nullptr;
    QComboBox *m_galleryZoomPosition = nullptr;
    QCheckBox *m_galleryAutoHide = nullptr;
    QCheckBox *m_galleryTooltips = nullptr;
    QCheckBox *m_showToolbar = nullptr;
    QCheckBox *m_toolbarNames = nullptr;
    QCheckBox *m_mainToolbarAutoHide = nullptr;
    QListWidget *m_toolbarButtons = nullptr;
    QDoubleSpinBox *m_slideshowSeconds = nullptr;
    QCheckBox *m_toneMap = nullptr;
    QCheckBox *m_clipWarning = nullptr;
    QLabel *m_gamutTargetLabel = nullptr;
    QComboBox *m_gamutTarget = nullptr;
    QCheckBox *m_showWaveform = nullptr;
    QCheckBox *m_showGamutWarning = nullptr;
    QComboBox *m_scopesSide = nullptr;
    QComboBox *m_output = nullptr;
};
