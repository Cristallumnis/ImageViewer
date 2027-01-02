// Preferences and session state stored with QSettings (decision D-29), recent files, and the
// user-interface languages (decision D-27). The Settings dialog is in settingsdialog.cpp.
#include "settings.h"

#include <QApplication>
#include <QKeySequence>
#include <QLibraryInfo>
#include <QLocale>
#include <QSettings>
#include <QTranslator>

#include <algorithm>
#include <cmath>
#include <iterator>
#include <utility>

namespace {

// Stored names of the enumerations; the first is written for a value missing from its table.
constexpr std::pair<Renderer::OutputPreference, const char *> kOutputs[] = {
    {Renderer::OutputPreference::Automatic, "automatic"}, {Renderer::OutputPreference::Sdr, "sdr"},
    {Renderer::OutputPreference::Hdr10, "hdr10"}};
constexpr std::pair<InfoBarVisibility, const char *> kVisibilities[] = {
    {InfoBarVisibility::Hover, "hover"}, {InfoBarVisibility::Always, "always"}, {InfoBarVisibility::Hidden, "hidden"}};
constexpr std::pair<InfoBarField, const char *> kFields[] = {
    {InfoBarField::Name, "name"},         {InfoBarField::Dimensions, "dimensions"}, {InfoBarField::FileSize, "fileSize"},
    {InfoBarField::Zoom, "zoom"},         {InfoBarField::ColorSpace, "colorSpace"}, {InfoBarField::Modified, "modified"},
    {InfoBarField::Position, "position"}, {InfoBarField::Output, "output"}};
constexpr std::pair<FolderSort, const char *> kSorts[] = {
    {FolderSort::Name, "name"}, {FolderSort::Modified, "modified"}, {FolderSort::Size, "size"}};
constexpr std::pair<FolderFilter, const char *> kFilters[] = {
    {FolderFilter::All, "all"},   {FolderFilter::Raw, "raw"}, {FolderFilter::NonRaw, "nonRaw"},
    {FolderFilter::Jpeg, "jpeg"}, {FolderFilter::Png, "png"}, {FolderFilter::Gif, "gif"},
    {FolderFilter::Svg, "svg"},   {FolderFilter::Extensions, "extensions"}};
// The view preferences of D-51.
constexpr std::pair<FitMode, const char *> kFitModes[] = {
    {FitMode::Window, "window"}, {FitMode::Width, "width"}, {FitMode::Height, "height"}, {FitMode::Fill, "fill"},
    {FitMode::Actual, "actual"}};
constexpr std::pair<WindowFit, const char *> kWindowFits[] = {
    {WindowFit::Never, "never"}, {WindowFit::FirstImage, "first"}, {WindowFit::EveryImage, "every"}};
constexpr std::pair<TitleMode, const char *> kTitleModes[] = {{TitleMode::InfoBar, "infoBar"},
                                                              {TitleMode::Name, "name"},
                                                              {TitleMode::Details, "details"},
                                                              {TitleMode::Everything, "everything"}};
constexpr std::pair<HistogramMode, const char *> kHistograms[] = {
    {HistogramMode::Colors, "colors"}, {HistogramMode::Luminance, "luminance"}, {HistogramMode::Off, "off"}};
constexpr std::pair<GamutTarget, const char *> kGamuts[] = {
    {GamutTarget::Srgb, "srgb"}, {GamutTarget::DisplayP3, "p3"}, {GamutTarget::Bt2020, "bt2020"}};
constexpr std::pair<GridLines, const char *> kGridLines[] = {
    {GridLines::None, "none"},          {GridLines::Halves, "halves"},
    {GridLines::Thirds, "thirds"},      {GridLines::Quarters, "quarters"},
    {GridLines::Fifths, "fifths"},      {GridLines::Sixths, "sixths"},
    {GridLines::Eighths, "eighths"},    {GridLines::Sixteenths, "sixteenths"},
    {GridLines::ThirtySeconds, "thirtySeconds"}};
constexpr std::pair<GridLineSize, const char *> kGridLineSizes[] = {
    {GridLineSize::Small, "small"}, {GridLineSize::Medium, "medium"}, {GridLineSize::Large, "large"}};
constexpr std::pair<GalleryZoomPosition, const char *> kGalleryZoomPositions[] = {
    {GalleryZoomPosition::Above, "above"}, {GalleryZoomPosition::Center, "center"}};
constexpr std::pair<ScopesSide, const char *> kScopesSides[] = {{ScopesSide::Panels, "panels"}, {ScopesSide::Opposite, "opposite"}};
constexpr std::pair<ThemeMode, const char *> kThemes[] = {
    {ThemeMode::System, "system"}, {ThemeMode::Light, "light"}, {ThemeMode::Dark, "dark"}};
constexpr std::pair<FontSize, const char *> kFontSizes[] = {
    {FontSize::Small, "small"}, {FontSize::Medium, "medium"}, {FontSize::Large, "large"}};

template <typename Enum, std::size_t N>
const char *keyOf(const std::pair<Enum, const char *> (&table)[N], Enum value)
{
    for (const auto &[e, key] : table)
        if (e == value)
            return key;
    return table[0].second;
}

template <typename Enum, std::size_t N>
Enum fromKey(const std::pair<Enum, const char *> (&table)[N], const QString &key, Enum fallback)
{
    for (const auto &[e, name] : table)
        if (key == QLatin1String(name))
            return e;
    return fallback;
}

bool boolValue(const QSettings &store, const QString &key, bool fallback)
{
    // Anything but true/false/1/0 (a hand-edited or corrupt file) is the default.
    const QVariant value = store.value(key);
    if (value.typeId() == QMetaType::Bool)
        return value.toBool();
    const QString text = value.toString().trimmed().toLower();
    if (text == QLatin1String("true") || text == QLatin1String("1"))
        return true;
    if (text == QLatin1String("false") || text == QLatin1String("0"))
        return false;
    return fallback;
}

// As the dialog shows it: within the range, on its step (the range's ends are on it).
int steppedInt(const QSettings &store, const QString &key, int fallback, int low, int high, int step)
{
    bool ok = false;
    const int value = store.value(key, fallback).toInt(&ok);
    return ok ? int(std::lround(double(std::clamp(value, low, high)) / step)) * step : fallback;
}

int sizeValue(const QSettings &store, const QString &key, int fallback, int low, int high)
{
    return steppedInt(store, key, fallback, low, high, Settings::kSizeStep);
}

int timeValue(const QSettings &store, const QString &key, int fallback, int low, int high)
{
    return steppedInt(store, key, fallback, low, high, Settings::kTimeStepMs);
}

// "#rrggbb", opaque.
QColor colorValue(const QSettings &store, const QString &key, const QColor &fallback)
{
    QColor color(store.value(key).toString());
    if (!color.isValid())
        return fallback;
    color = color.toRgb();
    color.setAlpha(255);
    return color;
}

bool isKnownLanguage(const QString &code)
{
    const QList<UiLanguage> &languages = uiLanguages();
    return std::any_of(languages.cbegin(), languages.cend(), [&code](const UiLanguage &l) { return l.code == code; });
}

} // namespace

QStringList Settings::normalizedToolbar(const QStringList &buttons)
{
    const QString separator(kToolbarSeparator);
    const QStringList last = finalToolbarGroup();
    // Each command once, a separator between two: far fewer than this. A longer list is a damaged
    // or hand-made file, whose names, each checked against those kept, would take the square of its
    // length (50,000 names: 22 s before the window opened).
    constexpr qsizetype kMaxEntries = 256;
    QStringList result, ending;
    for (const QString &name : buttons) {
        if (result.size() + ending.size() >= kMaxEntries)
            break;
        const bool word = !name.isEmpty() && std::all_of(name.cbegin(), name.cend(), [](QChar c) {
            return (c >= QLatin1Char('A') && c <= QLatin1Char('Z')) || (c >= QLatin1Char('a') && c <= QLatin1Char('z'));
        });
        if (!word)
            continue;
        if (name == separator) {
            if (!result.isEmpty() && result.last() != separator)
                result << name;
        } else if (last.contains(name)) {
            if (!ending.contains(name))
                ending << name;
        } else if (!result.contains(name)) {
            result << name;
        }
    }
    while (!result.isEmpty() && result.last() == separator)
        result.removeLast();
    // The last group in its own order, after a separator of its own (the owner, D-115).
    if (!ending.isEmpty() && !result.isEmpty())
        result << separator;
    for (const QString &name : last)
        if (ending.contains(name))
            result << name;
    return result;
}

const QList<InfoBarField> &Settings::allInfoBarFields()
{
    static const QList<InfoBarField> all = {InfoBarField::Name, InfoBarField::Dimensions, InfoBarField::FileSize,
                                            InfoBarField::Zoom, InfoBarField::ColorSpace, InfoBarField::Modified,
                                            InfoBarField::Position, InfoBarField::Output};
    return all;
}

QString gridLinesName(GridLines lines)
{
    // The Settings' words (their context, SettingsDialog, keeps the translations), for the toolbar's menu
    // and the notices too (D-135).
    switch (lines) {
    //: Grid lines over the image: none.
    case GridLines::None: return QCoreApplication::translate("SettingsDialog", "None", "grid lines");
    //: Grid lines over the image: the image cut into two equal parts across and down.
    case GridLines::Halves: return QCoreApplication::translate("SettingsDialog", "Halves");
    case GridLines::Thirds: return QCoreApplication::translate("SettingsDialog", "Thirds");
    case GridLines::Quarters: return QCoreApplication::translate("SettingsDialog", "Quarters");
    case GridLines::Fifths: return QCoreApplication::translate("SettingsDialog", "Fifths");
    case GridLines::Sixths: return QCoreApplication::translate("SettingsDialog", "Sixths");
    case GridLines::Eighths: return QCoreApplication::translate("SettingsDialog", "Eighths");
    case GridLines::Sixteenths: return QCoreApplication::translate("SettingsDialog", "Sixteenths");
    //: Grid lines over the image: the image cut into 32 equal parts across and down.
    case GridLines::ThirtySeconds: return QCoreApplication::translate("SettingsDialog", "Thirty-seconds");
    }
    return {};
}

QString magnifierZoomText(int factor)
{
    const QLocale locale;
    return QStringLiteral("%1:%2").arg(locale.toString(factor), locale.toString(1));
}

QString infoBarFieldName(InfoBarField field)
{
    switch (field) {
    case InfoBarField::Name: return QCoreApplication::translate("InfoBar", "File name");
    case InfoBarField::Dimensions: return QCoreApplication::translate("InfoBar", "Dimensions");
    case InfoBarField::FileSize: return QCoreApplication::translate("InfoBar", "File size");
    case InfoBarField::Zoom: return QStringLiteral("Zoom"); // a technical name, never translated (D-59)
    case InfoBarField::ColorSpace: return QCoreApplication::translate("InfoBar", "Color space");
    case InfoBarField::Modified: return QCoreApplication::translate("InfoBar", "Date modified");
    case InfoBarField::Position: return QCoreApplication::translate("InfoBar", "Position in the folder");
    case InfoBarField::Output: return QCoreApplication::translate("InfoBar", "Display output");
    }
    return {};
}

Settings Settings::load()
{
    const QSettings store;
    const Settings defaults;
    Settings s;
    s.language = store.value(QStringLiteral("app/language")).toString();
    if (!s.language.isEmpty() && !isKnownLanguage(s.language))
        s.language.clear();
    s.fontSize = fromKey(kFontSizes, store.value(QStringLiteral("app/fontSize")).toString(), defaults.fontSize);
    s.confirmTrash = boolValue(store, QStringLiteral("app/confirmTrash"), defaults.confirmTrash);
#ifdef IMAGEVIEWER_COMPARISON
    s.toggleHint = boolValue(store, QStringLiteral("comparison/toggleHint"), defaults.toggleHint); // A/B comparison (D-145)
#endif
    s.reopenLastImage = boolValue(store, QStringLiteral("app/reopenLastImage"), defaults.reopenLastImage);
    s.welcomeScreen = boolValue(store, QStringLiteral("app/welcomeScreen"), defaults.welcomeScreen);
    s.autoHideMs = timeValue(store, QStringLiteral("app/autoHideMs"), defaults.autoHideMs, kMinAutoHideMs, kMaxAutoHideMs);

    s.theme = fromKey(kThemes, store.value(QStringLiteral("window/theme")).toString(), defaults.theme);
    s.darkBackground = colorValue(store, QStringLiteral("window/darkBackground"), defaults.darkBackground);
    s.lightBackground = colorValue(store, QStringLiteral("window/lightBackground"), defaults.lightBackground);
    s.checkerboard = boolValue(store, QStringLiteral("window/checkerboard"), defaults.checkerboard);
    s.rememberGeometry = boolValue(store, QStringLiteral("window/rememberGeometry"), defaults.rememberGeometry);
    s.fitMode = fromKey(kFitModes, store.value(QStringLiteral("view/fitMode")).toString(), defaults.fitMode);
    s.enlargeSmallImages = boolValue(store, QStringLiteral("view/enlargeSmallImages"), defaults.enlargeSmallImages);
    s.lockZoom = boolValue(store, QStringLiteral("view/lockZoom"), defaults.lockZoom);
    s.magnifierZoom = store.value(QStringLiteral("view/magnifierZoom")).toInt();
    if (std::find(Magnifier::kFactors.cbegin(), Magnifier::kFactors.cend(), s.magnifierZoom) == Magnifier::kFactors.cend())
        s.magnifierZoom = defaults.magnifierZoom;
    s.magnifierRadius = steppedInt(store, QStringLiteral("view/magnifierRadius"), defaults.magnifierRadius,
                                   Magnifier::kMinRadius, Magnifier::kMaxRadius, Magnifier::kRadiusStep);
    s.windowFit = fromKey(kWindowFits, store.value(QStringLiteral("window/matchImage")).toString(), defaults.windowFit);
    s.windowFitPercent = sizeValue(store, QStringLiteral("window/matchImagePercent"), defaults.windowFitPercent,
                                    kMinWindowFitPercent, kMaxWindowFitPercent);
    s.titleMode = fromKey(kTitleModes, store.value(QStringLiteral("window/title")).toString(), defaults.titleMode);
    s.gridLines = fromKey(kGridLines, store.value(QStringLiteral("window/gridLines")).toString(), defaults.gridLines);
    s.gridLineSize = fromKey(kGridLineSizes, store.value(QStringLiteral("window/gridLineSize")).toString(),
                             defaults.gridLineSize);
    s.gridLinesLast = fromKey(kGridLines, store.value(QStringLiteral("window/gridLinesLast")).toString(),
                              defaults.gridLinesLast);
    if (s.gridLinesLast == GridLines::None) // what L turns on: never none
        s.gridLinesLast = defaults.gridLinesLast;
    if (s.gridLines != GridLines::None)
        s.gridLinesLast = s.gridLines;
    s.pointerAutoHide = boolValue(store, QStringLiteral("window/pointerAutoHide"), defaults.pointerAutoHide);
    s.showInfo = boolValue(store, QStringLiteral("window/showInfo"), defaults.showInfo);
    s.histogram = fromKey(kHistograms, store.value(QStringLiteral("overlay/histogram")).toString(), defaults.histogram);
    s.showInfoBar = boolValue(store, QStringLiteral("window/showInfoBar"), defaults.showInfoBar);

    s.infoBarVisibility = fromKey(kVisibilities, store.value(QStringLiteral("infoBar/display")).toString(),
                                  defaults.infoBarVisibility);
    if (s.infoBarVisibility == InfoBarVisibility::Hidden) // not a choice: I and its box switch the bar off
        s.infoBarVisibility = defaults.infoBarVisibility;
    s.infoBarAutoHide = boolValue(store, QStringLiteral("infoBar/autoHide"), defaults.infoBarAutoHide);
    s.panelAutoHide = boolValue(store, QStringLiteral("overlay/panelAutoHide"), defaults.panelAutoHide);
    if (store.contains(QStringLiteral("infoBar/fields"))) {
        // Comma-separated ids; an empty value means "no fields". Unknown or repeated ids are dropped.
        s.infoBarFields.clear();
        // Written as one comma-separated string; a hand-edited file without quotes reads as a list.
        const QVariant stored = store.value(QStringLiteral("infoBar/fields"));
        const QString joined = stored.typeId() == QMetaType::QStringList ? stored.toStringList().join(QLatin1Char(','))
                                                                          : stored.toString();
        const QStringList ids = joined.split(QLatin1Char(','), Qt::SkipEmptyParts);
        for (const QString &id : ids)
            for (const auto &[field, key] : kFields)
                if (id == QLatin1String(key) && !s.infoBarFields.contains(field))
                    s.infoBarFields.append(field);
    }
    s.backgroundOpacity = sizeValue(store, QStringLiteral("window/backgroundOpacity"), defaults.backgroundOpacity, 0, 100);
    s.textOpacity = sizeValue(store, QStringLiteral("window/textOpacity"), defaults.textOpacity, kMinTextOpacity, 100);
    // Dormant (the owner, D-139): its option is commented out in the Settings, so the outline keeps its
    // default, off, whatever is stored; the stored value is left as it is for the day it comes back.
    // s.overlayOutline = boolValue(store, QStringLiteral("overlay/outline"), defaults.overlayOutline);

    s.loop = boolValue(store, QStringLiteral("navigation/loop"), defaults.loop);
    s.sideZones = boolValue(store, QStringLiteral("navigation/sideZones"), defaults.sideZones);
    s.sideZoneWidth = sizeValue(store, QStringLiteral("navigation/sideZoneWidth"), defaults.sideZoneWidth,
                                 kMinSideZoneWidth, kMaxSideZoneWidth);
    s.folderFilter = fromKey(kFilters, store.value(QStringLiteral("navigation/filter")).toString(), defaults.folderFilter);
    // Only extensions this build opens, each once (parseExtensions()), whatever was stored; a list
    // written by hand without quotes is read by QSettings as several values.
    const QVariant extensions = store.value(QStringLiteral("navigation/filterExtensions"));
    s.filterExtensions = parseExtensions(extensions.typeId() == QMetaType::QStringList
                                             ? extensions.toStringList().join(u',')
                                             : extensions.toString());
    s.sortBy = fromKey(kSorts, store.value(QStringLiteral("navigation/sortBy")).toString(), defaults.sortBy);
    s.sortDescending = boolValue(store, QStringLiteral("navigation/sortDescending"), defaults.sortDescending);
    s.preload = boolValue(store, QStringLiteral("navigation/preload"), defaults.preload);
    bool numeric = false;
    const double seconds = store.value(QStringLiteral("navigation/slideshowSeconds")).toDouble(&numeric);
    s.slideshowSeconds = numeric && seconds >= kMinSlideshowSeconds && seconds <= kMaxSlideshowSeconds
                             ? std::round(seconds * 1000.0 / kTimeStepMs) * kTimeStepMs / 1000.0 // on the step
                             : defaults.slideshowSeconds;
    s.slideshowFullScreen = boolValue(store, QStringLiteral("navigation/slideshowFullScreen"), defaults.slideshowFullScreen);
    s.slideshowToolbarAutoHide = boolValue(store, QStringLiteral("navigation/slideshowToolbarAutoHide"),
                                           defaults.slideshowToolbarAutoHide);
    s.showGallery = boolValue(store, QStringLiteral("gallery/show"), defaults.showGallery);
    s.galleryThumbnailSize = store.value(QStringLiteral("gallery/thumbnailSize")).toInt();
    if (std::find(kGalleryThumbnailSizes.cbegin(), kGalleryThumbnailSizes.cend(), s.galleryThumbnailSize)
        == kGalleryThumbnailSizes.cend())
        s.galleryThumbnailSize = defaults.galleryThumbnailSize;
    s.galleryZoom = boolValue(store, QStringLiteral("gallery/zoom"), defaults.galleryZoom);
    s.galleryEnlargement = sizeValue(store, QStringLiteral("gallery/enlargement"), defaults.galleryEnlargement,
                                     kMinGalleryEnlargement, kMaxGalleryEnlargement);
    s.galleryZoomPosition = fromKey(kGalleryZoomPositions, store.value(QStringLiteral("gallery/position")).toString(),
                                    defaults.galleryZoomPosition);
    s.galleryAutoHide = boolValue(store, QStringLiteral("gallery/autoHide"), defaults.galleryAutoHide);
    s.galleryTooltips = boolValue(store, QStringLiteral("gallery/tooltips"), defaults.galleryTooltips);
    s.highlight = colorValue(store, QStringLiteral("app/highlight"), defaults.highlight);
    s.showToolbar = boolValue(store, QStringLiteral("toolbar/show"), defaults.showToolbar);
    s.toolbarNames = boolValue(store, QStringLiteral("toolbar/names"), defaults.toolbarNames);
    s.toolbarAutoHide = boolValue(store, QStringLiteral("toolbar/autoHide"), defaults.toolbarAutoHide);
    if (store.contains(QStringLiteral("toolbar/buttons"))) {
        // Comma-separated command keys, as the information bar's fields; empty: no buttons.
        const QVariant stored = store.value(QStringLiteral("toolbar/buttons"));
        const QString joined = stored.typeId() == QMetaType::QStringList ? stored.toStringList().join(QLatin1Char(','))
                                                                          : stored.toString();
        s.toolbarButtons = normalizedToolbar(joined.split(QLatin1Char(','), Qt::SkipEmptyParts));
    }

    // "Ctrl+," has a comma, which QSettings may read back as a list: join it again.
    const QString group = QStringLiteral("shortcuts/");
    for (const QString &name : store.allKeys()) {
        if (!name.startsWith(group))
            continue;
        const QString key = name.mid(group.size());
        const QVariant stored = store.value(name);
        const QString text = stored.typeId() == QMetaType::QStringList ? stored.toStringList().join(QLatin1Char(','))
                                                                        : stored.toString();
        QList<QKeySequence> list;
        const QStringList parts = text.split(QStringLiteral("; "), Qt::SkipEmptyParts);
        for (const QString &part : parts) {
            const QKeySequence sequence = QKeySequence::fromString(part.trimmed(), QKeySequence::PortableText);
            // Single keys only (the viewer matches those); an unknown name parses as Key_unknown.
            const Qt::Key k = sequence.count() == 1 ? sequence[0].key() : Qt::Key_unknown;
            const bool modifierOnly = k == Qt::Key_Shift || k == Qt::Key_Control || k == Qt::Key_Meta
                                      || k == Qt::Key_Alt || k == Qt::Key_AltGr;
            if (k != Qt::Key_unknown && !modifierOnly
                && std::none_of(list.cbegin(), list.cend(), [&sequence](const QKeySequence &other) { return sameShortcut(other, sequence); }))
                list.append(sequence);
        }
        if (list.isEmpty() && !parts.isEmpty())
            continue; // nothing usable in a hand-edited value: the defaults stay
        s.shortcuts.insert(key, list); // empty: the user removed every shortcut of the command
    }
    s.toneMap = boolValue(store, QStringLiteral("color/toneMap"), defaults.toneMap);
    s.gainMap = boolValue(store, QStringLiteral("color/gainMap"), defaults.gainMap);
    s.clipWarning = boolValue(store, QStringLiteral("color/clipWarning"), defaults.clipWarning);
    s.clipColor = colorValue(store, QStringLiteral("color/clipColor"), defaults.clipColor);
    s.gamutTarget = fromKey(kGamuts, store.value(QStringLiteral("color/gamutTarget")).toString(), defaults.gamutTarget);
    s.showWaveform = boolValue(store, QStringLiteral("color/showWaveform"), defaults.showWaveform);
    s.showGamutWarning = boolValue(store, QStringLiteral("color/showGamutWarning"), defaults.showGamutWarning);
    s.scopesSide = fromKey(kScopesSides, store.value(QStringLiteral("color/waveformSide")).toString(), defaults.scopesSide);
    s.output = fromKey(kOutputs, store.value(QStringLiteral("color/output")).toString(), defaults.output);
    return s;
}

QKeyCombination comparableKey(QKeyCombination combination)
{
    Qt::KeyboardModifiers modifiers = combination.keyboardModifiers() & ~(Qt::KeypadModifier | Qt::GroupSwitchModifier);
    const int key = combination.key();
    const bool character = key > Qt::Key_Space && key < Qt::Key_Escape; // Key_Escape starts the function keys
    if (character && !QChar::isLetter(char32_t(key)))
        modifiers &= ~Qt::ShiftModifier;
    return QKeyCombination(modifiers, combination.key());
}

bool sameShortcut(const QKeySequence &a, const QKeySequence &b)
{
    return a.count() == 1 && b.count() == 1 && comparableKey(a[0]) == comparableKey(b[0]);
}

void Settings::save() const
{
    QSettings store;
    store.setValue(QStringLiteral("app/language"), language);
    store.setValue(QStringLiteral("app/fontSize"), QString::fromLatin1(keyOf(kFontSizes, fontSize)));
    store.setValue(QStringLiteral("app/confirmTrash"), confirmTrash);
#ifdef IMAGEVIEWER_COMPARISON
    store.setValue(QStringLiteral("comparison/toggleHint"), toggleHint); // A/B comparison (D-145)
#endif
    store.setValue(QStringLiteral("app/reopenLastImage"), reopenLastImage);
    store.setValue(QStringLiteral("app/welcomeScreen"), welcomeScreen);
    store.setValue(QStringLiteral("app/autoHideMs"), autoHideMs);
    store.setValue(QStringLiteral("window/theme"), QString::fromLatin1(keyOf(kThemes, theme)));
    store.setValue(QStringLiteral("window/darkBackground"), darkBackground.name(QColor::HexRgb));
    store.setValue(QStringLiteral("window/lightBackground"), lightBackground.name(QColor::HexRgb));
    store.setValue(QStringLiteral("window/checkerboard"), checkerboard);
    store.setValue(QStringLiteral("window/rememberGeometry"), rememberGeometry);
    store.setValue(QStringLiteral("view/fitMode"), QString::fromLatin1(keyOf(kFitModes, fitMode)));
    store.setValue(QStringLiteral("view/enlargeSmallImages"), enlargeSmallImages);
    store.setValue(QStringLiteral("view/lockZoom"), lockZoom);
    store.setValue(QStringLiteral("view/magnifierZoom"), magnifierZoom);
    store.setValue(QStringLiteral("view/magnifierRadius"), magnifierRadius);
    store.setValue(QStringLiteral("window/matchImage"), QString::fromLatin1(keyOf(kWindowFits, windowFit)));
    store.setValue(QStringLiteral("window/matchImagePercent"), windowFitPercent);
    store.setValue(QStringLiteral("window/title"), QString::fromLatin1(keyOf(kTitleModes, titleMode)));
    store.setValue(QStringLiteral("window/gridLines"), QString::fromLatin1(keyOf(kGridLines, gridLines)));
    store.setValue(QStringLiteral("window/gridLineSize"), QString::fromLatin1(keyOf(kGridLineSizes, gridLineSize)));
    store.setValue(QStringLiteral("window/gridLinesLast"), QString::fromLatin1(keyOf(kGridLines, gridLinesLast)));
    store.setValue(QStringLiteral("window/pointerAutoHide"), pointerAutoHide);
    store.setValue(QStringLiteral("window/showInfo"), showInfo);
    store.setValue(QStringLiteral("overlay/histogram"), QString::fromLatin1(keyOf(kHistograms, histogram)));
    store.setValue(QStringLiteral("window/showInfoBar"), showInfoBar);
    store.setValue(QStringLiteral("infoBar/display"), QString::fromLatin1(keyOf(kVisibilities, infoBarVisibility)));
    store.setValue(QStringLiteral("infoBar/autoHide"), infoBarAutoHide);
    store.setValue(QStringLiteral("overlay/panelAutoHide"), panelAutoHide);
    QStringList ids;
    for (InfoBarField field : infoBarFields)
        ids << QString::fromLatin1(keyOf(kFields, field));
    store.setValue(QStringLiteral("infoBar/fields"), ids.join(QLatin1Char(',')));
    store.setValue(QStringLiteral("window/backgroundOpacity"), backgroundOpacity);
    store.setValue(QStringLiteral("window/textOpacity"), textOpacity);
    // store.setValue(QStringLiteral("overlay/outline"), overlayOutline); // dormant (D-139), see load()
    store.setValue(QStringLiteral("navigation/loop"), loop);
    store.setValue(QStringLiteral("navigation/sideZones"), sideZones);
    store.setValue(QStringLiteral("navigation/sideZoneWidth"), sideZoneWidth);
    store.setValue(QStringLiteral("navigation/filter"), QString::fromLatin1(keyOf(kFilters, folderFilter)));
    store.setValue(QStringLiteral("navigation/filterExtensions"), extensionsText(filterExtensions));
    store.setValue(QStringLiteral("navigation/sortBy"), QString::fromLatin1(keyOf(kSorts, sortBy)));
    store.setValue(QStringLiteral("navigation/sortDescending"), sortDescending);
    store.setValue(QStringLiteral("navigation/preload"), preload);
    store.setValue(QStringLiteral("navigation/slideshowSeconds"), slideshowSeconds);
    store.setValue(QStringLiteral("navigation/slideshowFullScreen"), slideshowFullScreen);
    store.setValue(QStringLiteral("navigation/slideshowToolbarAutoHide"), slideshowToolbarAutoHide);
    store.setValue(QStringLiteral("gallery/show"), showGallery);
    store.setValue(QStringLiteral("gallery/thumbnailSize"), galleryThumbnailSize);
    store.setValue(QStringLiteral("gallery/zoom"), galleryZoom);
    store.setValue(QStringLiteral("gallery/enlargement"), galleryEnlargement);
    store.setValue(QStringLiteral("gallery/position"), QString::fromLatin1(keyOf(kGalleryZoomPositions, galleryZoomPosition)));
    store.setValue(QStringLiteral("gallery/autoHide"), galleryAutoHide);
    store.setValue(QStringLiteral("gallery/tooltips"), galleryTooltips);
    store.setValue(QStringLiteral("app/highlight"), highlight.name(QColor::HexRgb));
    store.setValue(QStringLiteral("toolbar/show"), showToolbar);
    store.setValue(QStringLiteral("toolbar/names"), toolbarNames);
    store.setValue(QStringLiteral("toolbar/autoHide"), toolbarAutoHide);
    store.setValue(QStringLiteral("toolbar/buttons"), toolbarButtons.join(QLatin1Char(',')));
    store.remove(QStringLiteral("shortcuts"));
    for (auto it = shortcuts.cbegin(); it != shortcuts.cend(); ++it) {
        QStringList parts;
        for (const QKeySequence &sequence : it.value())
            parts << sequence.toString(QKeySequence::PortableText);
        store.setValue(QStringLiteral("shortcuts/") + it.key(), parts.join(QStringLiteral("; ")));
    }
    store.setValue(QStringLiteral("color/toneMap"), toneMap);
    store.setValue(QStringLiteral("color/gainMap"), gainMap);
    store.setValue(QStringLiteral("color/clipWarning"), clipWarning);
    store.setValue(QStringLiteral("color/clipColor"), clipColor.name(QColor::HexRgb));
    store.setValue(QStringLiteral("color/gamutTarget"), QString::fromLatin1(keyOf(kGamuts, gamutTarget)));
    store.setValue(QStringLiteral("color/showWaveform"), showWaveform);
    store.setValue(QStringLiteral("color/showGamutWarning"), showGamutWarning);
    store.setValue(QStringLiteral("color/waveformSide"), QString::fromLatin1(keyOf(kScopesSides, scopesSide)));
    store.setValue(QStringLiteral("color/output"), QString::fromLatin1(keyOf(kOutputs, output)));
}

SessionState SessionState::load()
{
    const QSettings store;
    SessionState s;
    const QRect geometry = store.value(QStringLiteral("session/geometry")).toRect();
    if (geometry.isValid() && geometry.width() >= 160 && geometry.height() >= 120)
        s.geometry = geometry;
    s.maximized = boolValue(store, QStringLiteral("session/maximized"), false);
    s.fullScreen = boolValue(store, QStringLiteral("session/fullScreen"), false);
    s.lastFile = store.value(QStringLiteral("session/lastFile")).toString();
    s.lastDirectory = store.value(QStringLiteral("session/lastDirectory")).toString();
    return s;
}

void SessionState::save() const
{
    QSettings store;
    if (geometry.isValid())
        store.setValue(QStringLiteral("session/geometry"), geometry);
    store.setValue(QStringLiteral("session/maximized"), maximized);
    store.setValue(QStringLiteral("session/fullScreen"), fullScreen);
    store.setValue(QStringLiteral("session/lastFile"), lastFile);
    store.setValue(QStringLiteral("session/lastDirectory"), lastDirectory);
}

QStringList loadRecentFiles()
{
    const QSettings store;
    QStringList files;
    for (const QString &file : store.value(QStringLiteral("recent/files")).toStringList())
        if (!file.isEmpty() && !files.contains(file) && files.size() < kMaxRecentFiles)
            files << file;
    return files;
}

void saveRecentFiles(const QStringList &files)
{
    QSettings store;
    if (files.isEmpty())
        store.remove(QStringLiteral("recent/files"));
    else
        store.setValue(QStringLiteral("recent/files"), files.mid(0, kMaxRecentFiles));
}

int loadSettingsTab()
{
    bool numeric = false;
    const int tab = QSettings().value(QStringLiteral("session/settingsTab")).toInt(&numeric);
    return numeric ? tab : 0; // the dialog keeps it to its tabs
}

void saveSettingsTab(int tab)
{
    QSettings().setValue(QStringLiteral("session/settingsTab"), tab);
}

const QList<UiLanguage> &uiLanguages()
{
    // Sorted by the English name of the language, so the order is the same whatever the
    // interface language (D-32): the 16 most spoken languages (D-27), Korean, Italian and
    // Turkish, and every official language of the European Union.
    static const QList<UiLanguage> languages = {
        {QStringLiteral("ar"), QStringLiteral("العربية")},
        {QStringLiteral("bn"), QStringLiteral("বাংলা")},
        {QStringLiteral("bg"), QStringLiteral("Български")},
        {QStringLiteral("zh_CN"), QStringLiteral("简体中文")},
        {QStringLiteral("hr"), QStringLiteral("Hrvatski")},
        {QStringLiteral("cs"), QStringLiteral("Čeština")},
        {QStringLiteral("da"), QStringLiteral("Dansk")},
        {QStringLiteral("nl"), QStringLiteral("Nederlands")},
        {QStringLiteral("en"), QStringLiteral("English")},
        {QStringLiteral("et"), QStringLiteral("Eesti")},
        {QStringLiteral("fi"), QStringLiteral("Suomi")},
        {QStringLiteral("fr"), QStringLiteral("Français")},
        {QStringLiteral("de"), QStringLiteral("Deutsch")},
        {QStringLiteral("el"), QStringLiteral("Ελληνικά")},
        {QStringLiteral("hi"), QStringLiteral("हिन्दी")},
        {QStringLiteral("hu"), QStringLiteral("Magyar")},
        {QStringLiteral("id"), QStringLiteral("Bahasa Indonesia")},
        {QStringLiteral("ga"), QStringLiteral("Gaeilge")},
        {QStringLiteral("it"), QStringLiteral("Italiano")},
        {QStringLiteral("ja"), QStringLiteral("日本語")},
        {QStringLiteral("ko"), QStringLiteral("한국어")},
        {QStringLiteral("lv"), QStringLiteral("Latviešu")},
        {QStringLiteral("lt"), QStringLiteral("Lietuvių")},
        {QStringLiteral("mt"), QStringLiteral("Malti")},
        {QStringLiteral("mr"), QStringLiteral("मराठी")},
        {QStringLiteral("pl"), QStringLiteral("Polski")},
        {QStringLiteral("pt"), QStringLiteral("Português")},
        {QStringLiteral("ro"), QStringLiteral("Română")},
        {QStringLiteral("ru"), QStringLiteral("Русский")},
        {QStringLiteral("sk"), QStringLiteral("Slovenčina")},
        {QStringLiteral("sl"), QStringLiteral("Slovenščina")},
        {QStringLiteral("es"), QStringLiteral("Español")},
        {QStringLiteral("sv"), QStringLiteral("Svenska")},
        {QStringLiteral("te"), QStringLiteral("తెలుగు")},
        {QStringLiteral("tr"), QStringLiteral("Türkçe")},
        {QStringLiteral("ur"), QStringLiteral("اردو")},
        {QStringLiteral("vi"), QStringLiteral("Tiếng Việt")},
    };
    return languages;
}

QString applyLanguage(const QString &code)
{
    // Installed for the lifetime of the application; reloading replaces their contents.
    static QTranslator app;
    static QTranslator qt;
    QCoreApplication::removeTranslator(&app);
    QCoreApplication::removeTranslator(&qt);

    // The system locale lists the user's preferred languages in order. An English catalog
    // ships too (plural forms only), so an English-first user never falls through to a
    // later preference.
    const QLocale locale = code.isEmpty() ? QLocale::system() : QLocale(code);
    QString used = QStringLiteral("en");
    if (app.load(locale, QStringLiteral("imageviewer"), QStringLiteral("_"), QStringLiteral(":/i18n"))) {
        QCoreApplication::installTranslator(&app);
        used = app.language();
    }
    // Qt's own strings (standard dialogs); present only where the Qt translations are installed.
    if (qt.load(QLocale(used), QStringLiteral("qtbase"), QStringLiteral("_"),
                QLibraryInfo::path(QLibraryInfo::TranslationsPath)))
        QCoreApplication::installTranslator(&qt);
    QLocale::setDefault(code.isEmpty() ? QLocale::system() : QLocale(used)); // numbers follow the UI
    QGuiApplication::setLayoutDirection(QLocale(used).textDirection());
    return used;
}
