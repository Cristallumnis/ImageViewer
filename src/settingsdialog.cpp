// The Settings dialog (decision D-29): one tab per group of preferences; Apply and OK hand
// the values to the viewer, which applies them at once.
#include "settings.h"

#include "about.h"
#include "appearance.h"

#include <QApplication>
#include <QButtonGroup>
#include <QCheckBox>
#include <QComboBox>
#include <QDialogButtonBox>
#include <QDoubleSpinBox>
#include <QFormLayout>
#include <QGroupBox>
#include <QHBoxLayout>
#include <QKeySequence>
#include <QLabel>
#include <QLineEdit>
#include <QListWidget>
#include <QPushButton>
#include <QShortcut>
#include <QSpinBox>
#include <QTabWidget>
#include <QVBoxLayout>

#include <algorithm>
#include <cmath>
#include <memory>
#include <utility>

// Every number moves by one of the two steps of Settings (sizes by 5, times by half a second; the
// magnifier's radius by its own, D-126), and a typed value goes to the nearest one, as it is stored:
// a typed 22 becomes 20.
QSpinBox *SettingsDialog::sizeBox(int minimum, int maximum, const QString &suffix, int step)
{
    auto *box = new QSpinBox;
    box->setRange(minimum, maximum);
    box->setSingleStep(step);
    box->setSuffix(suffix);
    QObject::connect(box, &QSpinBox::editingFinished, box, [box, step] {
        box->setValue(int(std::lround(double(box->value()) / step)) * step);
    });
    return box;
}

QDoubleSpinBox *SettingsDialog::secondsBox(double minimum, double maximum)
{
    constexpr double step = Settings::kTimeStepMs / 1000.0;
    auto *box = new QDoubleSpinBox;
    box->setRange(minimum, maximum);
    box->setDecimals(1);
    box->setSingleStep(step);
    //: Unit after a number of seconds; keep the leading space if your language separates units.
    box->setSuffix(QCoreApplication::translate("SettingsDialog", " s"));
    QObject::connect(box, &QDoubleSpinBox::editingFinished, box,
                     [box, step] { box->setValue(std::round(box->value() / step) * step); });
    return box;
}

QString SettingsDialog::percent()
{
    //: Unit after a percentage; keep the leading space if your language separates it.
    return QCoreApplication::translate("SettingsDialog", " %");
}

QString SettingsDialog::pixels()
{
    //: Unit after a number of pixels; keep the leading space if your language separates units.
    return QCoreApplication::translate("SettingsDialog", " px");
}

SettingsDialog::SettingsDialog(const Settings &settings, std::function<QList<ShortcutCommand>()> commands)
    : m_initial(settings), m_commandsSource(std::move(commands))
{
    buildUi();
    m_tabs->setCurrentIndex(std::clamp(loadSettingsTab(), 0, m_tabs->count() - 1)); // where it was last closed
    setValues(settings);
    m_applied = this->settings(); // as the dialog shows them (normalised), so nothing reads as changed
    updateApplyButton();
    resize(sizeHint() + QSize(qRound(100 * fontScale()), 0)); // room for the longer labels of some languages, at every font size (D-89)
}

void SettingsDialog::buildUi()
{
    setWindowTitle(tr("Settings"));
    auto *tabs = new QTabWidget;
    tabs->setUsesScrollButtons(false); // every tab in sight: the dialog widens to fit them
    m_tabs = tabs;

    // General (the owner, D-113, D-114, D-124): the language and the text's size; startup; then, on their
    // own below them, the confirmation before the trash and the A/B comparison's toggle hint (D-145).
    auto *general = new QWidget;
    auto *generalLayout = new QVBoxLayout(general);
    auto *languageBox = new QGroupBox(tr("Language and text"));
    auto *languageForm = new QFormLayout(languageBox);
    m_language = new QComboBox;
    m_language->addItem(tr("System default"), QString());
    for (const UiLanguage &language : uiLanguages())
        m_language->addItem(language.nativeName, language.code);
    languageForm->addRow(tr("Language:"), m_language);
    auto *translationNote = new QLabel(tr("Languages other than English are machine translations "
                                          "awaiting review by native speakers."));
    translationNote->setWordWrap(true);
    translationNote->setForegroundRole(QPalette::PlaceholderText); // secondary, but still read by screen readers
    languageForm->addRow(QString(), translationNote);
    m_fontSize = new QComboBox; // D-85: the system's size, then 2 and 4 pixels more
    m_fontSize->addItem(tr("Small", "font size"), int(FontSize::Small));
    m_fontSize->addItem(tr("Medium", "font size"), int(FontSize::Medium));
    m_fontSize->addItem(tr("Large", "font size"), int(FontSize::Large));
    languageForm->addRow(tr("Font size:"), m_fontSize);
    generalLayout->addWidget(languageBox);
    auto *startupBox = new QGroupBox(tr("Startup"));
    auto *startupForm = new QFormLayout(startupBox);
    m_welcomeScreen = new QCheckBox(tr("Show the welcome screen at startup"));
    startupForm->addRow(m_welcomeScreen);
    m_reopenLast = new QCheckBox(tr("Reopen the last image at startup"));
    startupForm->addRow(m_reopenLast);
    generalLayout->addWidget(startupBox);
    m_confirmTrash = new QCheckBox(tr("Confirm before moving an image to the trash"));
    generalLayout->addWidget(m_confirmTrash);
#ifdef IMAGEVIEWER_COMPARISON
    // A/B comparison (D-145): the toggle's hint, which its own "Don't show again" turns off.
    //: "Toggle A/B" is the A/B comparison's mode, named as in its menu.
    m_toggleHint = new QCheckBox(tr("Show how to switch between A and B when Toggle A/B starts"));
    generalLayout->addWidget(m_toggleHint);
#endif
    generalLayout->addStretch();
    tabs->addTab(general, tr("General"));

    // Window: its colours, its zoom and what is drawn over the image (windowsettings.cpp).
    tabs->addTab(buildWindowTab(), tr("Window"));

    // Information (D-34): the detailed panel and the compact information bar at the top, a group each,
    // each ending with its hiding while the pointer is still (the owner, D-139), then the title bar's
    // text (D-137).
    auto *information = new QWidget;
    auto *informationLayout = new QVBoxLayout(information);
    auto *panelBox = new QGroupBox(tr("Information panel"));
    auto *panelForm = new QFormLayout(panelBox);
    m_showInfo = new QCheckBox; // its text names the command's shortcut (refreshShortcutTexts)
    panelForm->addRow(m_showInfo);
    m_histogram = new QComboBox; // at the top of the panel (D-115)
    //: The information panel's histogram: the red, green and blue channels.
    m_histogram->addItem(tr("Colors", "histogram"), int(HistogramMode::Colors));
    //: The information panel's histogram: the luminance alone.
    m_histogram->addItem(tr("Luminance", "histogram"), int(HistogramMode::Luminance));
    //: The information panel's histogram: not shown.
    m_histogram->addItem(tr("None", "histogram"), int(HistogramMode::Off));
    panelForm->addRow(tr("Histogram:"), m_histogram);
    m_panelAutoHide = new QCheckBox(tr("Auto-hide the information panel"));
    panelForm->addRow(m_panelAutoHide);
    informationLayout->addWidget(panelBox);
    auto *infoBarBox = new QGroupBox(tr("Information bar"));
    auto *infoBarForm = new QFormLayout(infoBarBox);
    m_showInfoBar = new QCheckBox; // its text names the command's shortcut (refreshShortcutTexts)
    infoBarForm->addRow(m_showInfoBar);
    // One choice for a window and full screen; never is the box above, and I (the owner, D-113).
    m_infoBarVisibility = new QComboBox;
    m_infoBarVisibility->addItem(tr("Always"), int(InfoBarVisibility::Always));
    m_infoBarVisibility->addItem(tr("When the pointer is at the top"), int(InfoBarVisibility::Hover));
    infoBarForm->addRow(tr("Display the bar:"), m_infoBarVisibility);
    m_infoBarFields = new QListWidget;
    m_infoBarFields->setDragDropMode(QAbstractItemView::InternalMove);
    m_infoBarFields->setDefaultDropAction(Qt::MoveAction);
    m_infoBarFields->setSelectionMode(QAbstractItemView::SingleSelection);
    m_infoBarFields->setAccessibleName(tr("Fields"));
    auto *moveUp = new QPushButton(tr("Move Up"));
    auto *moveDown = new QPushButton(tr("Move Down"));
    connect(moveUp, &QPushButton::clicked, this, [this] { moveInfoBarField(-1); });
    connect(moveDown, &QPushButton::clicked, this, [this] { moveInfoBarField(+1); });
    auto *moveButtons = new QVBoxLayout;
    moveButtons->addWidget(moveUp);
    moveButtons->addWidget(moveDown);
    moveButtons->addStretch();
    auto *fieldsRow = new QHBoxLayout;
    fieldsRow->addWidget(m_infoBarFields, 1);
    fieldsRow->addLayout(moveButtons);
    infoBarForm->addRow(tr("Fields:"), fieldsRow);
    m_infoBarAutoHide = new QCheckBox(tr("Auto-hide the information bar"));
    infoBarForm->addRow(m_infoBarAutoHide);
    informationLayout->addWidget(infoBarBox);
    // What the title bar says (D-51, D-58), after the information bar, whose fields it can show (the
    // owner, D-137).
    auto *titleBox = new QGroupBox(tr("Title bar"));
    auto *titleForm = new QFormLayout(titleBox);
    m_titleMode = new QComboBox;
    m_titleMode->addItem(tr("The file name"), int(TitleMode::Name));
    m_titleMode->addItem(tr("Name, position and dimensions"), int(TitleMode::Details));
    m_titleMode->addItem(tr("Name, position, dimensions, file size and zoom"), int(TitleMode::Everything));
    m_titleMode->addItem(tr("The same as the information bar"), int(TitleMode::InfoBar));
    titleForm->addRow(tr("Title bar text:"), m_titleMode);
    informationLayout->addWidget(titleBox);
    // Dormant, not deleted (the owner, D-139): the "Appearance" group and its one option, the text's
    // outline over HDR highlights (D-58), commented out until the owner wants them back; the drawing of
    // the outline stays in overlays.cpp, and the setting stays at its default, off (Settings::load()). To
    // bring them back, undo the comments marked D-139 here, in setValues() and settings(), in the
    // dialog's members (settings.h) and in Settings::load() and save().
    // auto *styleBox = new QGroupBox(tr("Appearance"));
    // auto *styleForm = new QFormLayout(styleBox);
    // m_overlayOutline = new QCheckBox(tr("Outline the text"));
    // styleForm->addRow(m_overlayOutline);
    // informationLayout->addWidget(styleBox);
    informationLayout->addStretch();
    tabs->addTab(information, tr("Information"));

    // Navigation: a group each for moving between images (the loop for everything that steps through
    // the folder among them, D-117), the slideshow and the gallery.
    auto *navigation = new QWidget;
    auto *navigationLayout = new QVBoxLayout(navigation);
    auto *imagesBox = new QGroupBox(tr("Images"));
    auto *imagesForm = new QFormLayout(imagesBox);
    m_sortBy = new QComboBox;
    m_sortBy->addItem(tr("Name"), int(FolderSort::Name));
    m_sortBy->addItem(tr("Date modified"), int(FolderSort::Modified));
    m_sortBy->addItem(tr("Size"), int(FolderSort::Size));
    m_sortDescending = new QCheckBox(tr("Descending"));
    auto *sortRow = new QHBoxLayout;
    sortRow->addWidget(m_sortBy);
    sortRow->addWidget(m_sortDescending);
    sortRow->addStretch();
    imagesForm->addRow(tr("Sort images by:"), sortRow);
    // Which formats the folder shows, the group's second row, below their order (the owner, D-130,
    // D-135): a group takes every extension of its formats; the field beside it, the extensions written,
    // while chosen.
    m_folderFilter = new QComboBox;
    m_folderFilter->addItem(tr("All supported formats"), int(FolderFilter::All));
    //: Camera RAW files; RAW is a format's name: keep it as written (D-59).
    m_folderFilter->addItem(tr("RAW files only"), int(FolderFilter::Raw));
    //: Every supported image but camera RAW files; keep "RAW" as written.
    m_folderFilter->addItem(tr("Non-RAW files only"), int(FolderFilter::NonRaw));
    //: JPEG is a format's name: keep it as written.
    m_folderFilter->addItem(tr("JPEG files only"), int(FolderFilter::Jpeg));
    //: PNG is a format's name: keep it as written.
    m_folderFilter->addItem(tr("PNG files only"), int(FolderFilter::Png));
    //: GIF is a format's name: keep it as written.
    m_folderFilter->addItem(tr("GIF files only"), int(FolderFilter::Gif));
    //: SVG is a format's name: keep it as written.
    m_folderFilter->addItem(tr("SVG files only"), int(FolderFilter::Svg));
    //: Chooses the file name extensions written in the field beside it.
    m_folderFilter->addItem(tr("Specify extensions"), int(FolderFilter::Extensions));
    m_filterExtensions = new QLineEdit;
    // Extensions are written as they are in every language, left to right (D-59).
    m_filterExtensions->setPlaceholderText(leftToRight(QStringLiteral(".jpg, .png, …")));
    m_filterExtensions->setAccessibleName(tr("Specify extensions"));
    // As stored once the field is left: ".jpg, .png", what this build does not open left out.
    connect(m_filterExtensions, &QLineEdit::editingFinished, m_filterExtensions, [this] {
        m_filterExtensions->setText(extensionsText(parseExtensions(m_filterExtensions->text())));
    });
    connect(m_filterExtensions, &QLineEdit::textChanged, this, &SettingsDialog::updateApplyButton);
    connect(m_folderFilter, &QComboBox::currentIndexChanged, m_filterExtensions, [this] {
        m_filterExtensions->setEnabled(FolderFilter(m_folderFilter->currentData().toInt()) == FolderFilter::Extensions);
    });
    // Chosen by the user, "Specify extensions" gives its field the focus at once, the caret blinking in
    // it (the owner, D-137); not when the dialog shows the stored choice. Once the list has closed.
    connect(m_folderFilter, &QComboBox::activated, m_filterExtensions, [this] {
        if (FolderFilter(m_folderFilter->currentData().toInt()) == FolderFilter::Extensions)
            m_filterExtensions->setFocus(Qt::OtherFocusReason);
    }, Qt::QueuedConnection);
    auto *filterRow = new QHBoxLayout;
    filterRow->addWidget(m_folderFilter);
    filterRow->addWidget(m_filterExtensions, 1);
    //: Settings → Navigation → Images: which images the folder shows, as "Sort images by:" orders them.
    imagesForm->addRow(tr("Filter images:"), filterRow);
    alignFilterAndSort();
    // Everything that steps through the folder follows the loop (D-117).
    m_loop = new QCheckBox(tr("After the last image, continue with the first"));
    imagesForm->addRow(m_loop);
    m_preload = new QCheckBox(tr("Load the next and previous images in advance"));
    imagesForm->addRow(m_preload);
    // The side zones and their width the group's last rows (the owner, D-124).
    m_sideZones = new QCheckBox(tr("Click the left or right side of the window for the previous or next image"));
    imagesForm->addRow(m_sideZones);
    m_sideZoneWidth = sizeBox(Settings::kMinSideZoneWidth, Settings::kMaxSideZoneWidth, pixels());
    imagesForm->addRow(tr("Width of each side:"), m_sideZoneWidth);
    connect(m_sideZones, &QCheckBox::toggled, m_sideZoneWidth, &QWidget::setEnabled);
    navigationLayout->addWidget(imagesBox);
    m_slideshowBox = new QGroupBox; // its title names the command's key (refreshShortcutTexts)
    auto *slideshowForm = new QFormLayout(m_slideshowBox);
    m_slideshowFullScreen = new QCheckBox(tr("Start the slideshow in full screen"));
    slideshowForm->addRow(m_slideshowFullScreen);
    m_slideshowSeconds = secondsBox(Settings::kMinSlideshowSeconds, Settings::kMaxSlideshowSeconds);
    slideshowForm->addRow(tr("Time per image:"), m_slideshowSeconds);
    m_toolbarAutoHide = new QCheckBox(tr("Auto-hide the slideshow toolbar"));
    slideshowForm->addRow(m_toolbarAutoHide);
    navigationLayout->addWidget(m_slideshowBox);
    // The gallery (D-60, D-61).
    m_galleryBox = new QGroupBox; // its title names the command's key (refreshShortcutTexts)
    auto *galleryForm = new QFormLayout(m_galleryBox);
    m_showGallery = new QCheckBox(tr("Show the gallery"));
    galleryForm->addRow(m_showGallery);
    m_galleryThumbnailSize = new QComboBox;
    const QString sizeNames[] = {tr("Small"), tr("Medium"), tr("Large")};
    for (std::size_t i = 0; i < Settings::kGalleryThumbnailSizes.size(); ++i)
        m_galleryThumbnailSize->addItem(sizeNames[i], Settings::kGalleryThumbnailSizes[i]);
    galleryForm->addRow(tr("Thumbnail size:"), m_galleryThumbnailSize);
    m_galleryZoom = new QCheckBox(tr("Enlarge the thumbnail under the pointer"));
    galleryForm->addRow(m_galleryZoom);
    m_galleryEnlargement = sizeBox(Settings::kMinGalleryEnlargement, Settings::kMaxGalleryEnlargement, pixels());
    // Beside it, where the enlarged thumbnail grows (the owner, D-159): Above, upward from its bottom, the
    // gallery at the components' spacing from the window's bottom; Center, about the bar's middle line.
    m_galleryZoomPosition = new QComboBox;
    //: Where the gallery's enlarged thumbnail grows: upward, its bottom staying where it was.
    m_galleryZoomPosition->addItem(tr("Above", "gallery enlargement"), int(GalleryZoomPosition::Above));
    //: Where the gallery's enlarged thumbnail grows: evenly about the gallery's middle line.
    m_galleryZoomPosition->addItem(tr("Center", "gallery enlargement"), int(GalleryZoomPosition::Center));
    //: Beside "Enlargement:": where the gallery's enlarged thumbnail grows.
    auto *galleryPositionLabel = new QLabel(tr("Position:", "gallery enlargement"));
    galleryPositionLabel->setBuddy(m_galleryZoomPosition);
    auto *enlargementRow = new QHBoxLayout;
    enlargementRow->addWidget(m_galleryEnlargement);
    enlargementRow->addSpacing(12);
    enlargementRow->addWidget(galleryPositionLabel);
    enlargementRow->addWidget(m_galleryZoomPosition);
    enlargementRow->addStretch();
    auto *enlargementLabel = new QLabel(tr("Enlargement:"));
    enlargementLabel->setBuddy(m_galleryEnlargement); // as when the field was the row's alone
    galleryForm->addRow(enlargementLabel, enlargementRow);
    connect(m_galleryZoom, &QCheckBox::toggled, m_galleryEnlargement, &QWidget::setEnabled);
    connect(m_galleryZoom, &QCheckBox::toggled, m_galleryZoomPosition, &QWidget::setEnabled);
    m_galleryTooltips = new QCheckBox(tr("Show the image's tooltip information"));
    galleryForm->addRow(m_galleryTooltips);
    m_galleryAutoHide = new QCheckBox(tr("Auto-hide the gallery"));
    galleryForm->addRow(m_galleryAutoHide);

    navigationLayout->addWidget(m_galleryBox);
    navigationLayout->addStretch();
    tabs->addTab(navigation, tr("Navigation"));
    // After Navigation (the owner, 2026-11-18).
    tabs->addTab(buildToolbarTab(), tr("Toolbar"));

    // Color & HDR, in two groups (the owner, D-172): how the image is put on this display, then the checks
    // of what the image holds and of what the display's output alters in it.
    auto *color = new QWidget;
    auto *colorLayout = new QVBoxLayout(color);
    //: Settings → Color & HDR: the group of how images are put on the display (its output, the tone mapping); a noun, the screen.
    auto *displayBox = new QGroupBox(tr("Display"));
    auto *displayForm = new QFormLayout(displayBox);
    m_output = new QComboBox;
    m_output->addItem(tr("Automatic (HDR when the display supports it)"),
                      int(Renderer::OutputPreference::Automatic));
    m_output->addItem(tr("SDR (sRGB)"), int(Renderer::OutputPreference::Sdr));
    m_output->addItem(tr("HDR10 (PQ)"), int(Renderer::OutputPreference::Hdr10));
    displayForm->addRow(tr("Display output:"), m_output);
    m_toneMap = new QCheckBox; // its text names the command's shortcut (refreshShortcutTexts)
    displayForm->addRow(m_toneMap);
    colorLayout->addWidget(displayBox);
    //: Settings → Color & HDR: the group of the checks of an image's technical quality (altered pixels, Gamut Warning, waveform).
    auto *checksBox = new QGroupBox(tr("Quality checks"));
    auto *checksForm = new QFormLayout(checksBox);
    m_clipWarning = new QCheckBox; // its text names the command's shortcut (refreshShortcutTexts)
    checksForm->addRow(m_clipWarning);
    // Their colour under it (the owner, D-175), not waiting for the box: the key switches them on at any time.
    //: Settings → Color & HDR: what the pixels altered by clipping or tone mapping are painted with. A row of color swatches follows.
    checksForm->addRow(tr("Color of the altered pixels:"),
                       //: The title of the window that chooses a color of the user's own.
                       accentRow(m_clipColor, tr("Color of the Altered Pixels")));
    m_showWaveform = new QCheckBox; // its text names the command's shortcut
    checksForm->addRow(m_showWaveform);
    // The first is the side of the other panels, the window's right one in right-to-left languages (D-170).
    m_scopesSide = new QComboBox;
    //: A side of the window: where the waveform and the legend show.
    const QString left = tr("Left", "window side");
    //: A side of the window: where the waveform and the legend show.
    const QString right = tr("Right", "window side");
    const bool rtl = QGuiApplication::layoutDirection() == Qt::RightToLeft;
    m_scopesSide->addItem(rtl ? right : left, int(ScopesSide::Panels));
    m_scopesSide->addItem(rtl ? left : right, int(ScopesSide::Opposite));
    //: Settings → Color & HDR: the window's side (Left, Right) where the waveform's panel and the legend of False Color and the Gamut Warning show.
    checksForm->addRow(tr("Position of the waveform and the legend:"), m_scopesSide);
    // The Gamut Warning last (the owner, D-174): its switch, then its gamut (the owner, D-180).
    m_showGamutWarning = new QCheckBox; // its text names the command's shortcut
    checksForm->addRow(m_showGamutWarning);
    m_gamutTarget = new QComboBox;
    for (const GamutTarget target : {GamutTarget::Srgb, GamutTarget::DisplayP3, GamutTarget::Bt2020})
        m_gamutTarget->addItem(FalseColor::gamutName(target), int(target));
    m_gamutTargetLabel = new QLabel; // its text names the command's shortcut, as the boxes'
    m_gamutTargetLabel->setBuddy(m_gamutTarget);
    checksForm->addRow(m_gamutTargetLabel, m_gamutTarget);
    colorLayout->addWidget(checksBox);
    colorLayout->addStretch();
    //: "&&" is shown as a single "&".
    tabs->addTab(color, tr("Color && HDR"));

    // Image formats (D-58): what this build opens, straight from the format registry (formatsettings.cpp).
    tabs->addTab(buildFormatsTab(), tr("Image Formats"));
    tabs->addTab(buildShortcutsTab(), tr("Shortcuts"));
    // The last tab, About ImageViewer as its dialog shows it, from the same place (the owner, D-130): from
    // the reading side, the text running to the other side, in the middle of the tab's height (D-131), as
    // the panel itself places it (D-135); the tab gives it only its margins.
    auto *about = new QWidget;
    auto *aboutLayout = new QVBoxLayout(about);
    const int aboutSide = aboutMargin(AboutPlace::SettingsTab);
    aboutLayout->setContentsMargins(aboutSide, aboutSide, aboutSide, aboutSide);
    aboutLayout->addWidget(aboutPanel(AboutPlace::SettingsTab));
    //: The Settings' last tab: about the application.
    tabs->addTab(about, tr("About"));

    auto *buttons = new QDialogButtonBox;
    QPushButton *ok = buttons->addButton(tr("OK"), QDialogButtonBox::AcceptRole);
    buttons->addButton(tr("Cancel"), QDialogButtonBox::RejectRole);
    m_apply = buttons->addButton(tr("Apply"), QDialogButtonBox::ApplyRole);
    m_defaultsButton = buttons->addButton(QString(), QDialogButtonBox::ResetRole); // its text names the command's shortcut
    ok->setDefault(true);
    connect(buttons, &QDialogButtonBox::accepted, this, [this] {
        apply();
        accept();
    });
    connect(buttons, &QDialogButtonBox::rejected, this, &QDialog::reject); // keeps what Apply applied
    connect(m_apply, &QPushButton::clicked, this, &SettingsDialog::apply);
    connect(m_defaultsButton, &QPushButton::clicked, this, &SettingsDialog::restoreDefaults); // Apply or OK then applies them
    // Its key, the one the Shortcuts tab shows (refreshShortcutTexts), restores and applies at once (the
    // owner, D-180). A field that records a key takes this one as any other.
    m_defaultsShortcut = new QShortcut(m_defaultsButton);
    m_defaultsShortcut->setAutoRepeat(false);
    connect(m_defaultsShortcut, &QShortcut::activated, this, [this] {
        restoreDefaults();
        apply();
    });

    auto *layout = new QVBoxLayout(this);
    layout->addWidget(tabs);
    layout->addWidget(buttons);

    // Every group's rows from the left and the top, on every system: macOS's style centres a form's
    // rows (QFormLayout's formAlignment), which left the General tab's first group in the middle
    // (the owner, D-117).
    for (QFormLayout *form : findChildren<QFormLayout *>())
        form->setFormAlignment(Qt::AlignLeft | Qt::AlignTop);

    // Apply is enabled while the dialog shows anything other than what the viewer uses.
    // (Every widget is the dialog's descendant only from here on, through the layout.)
    for (QAbstractButton *button : findChildren<QAbstractButton *>())
        if (button->isCheckable())
            connect(button, &QAbstractButton::toggled, this, &SettingsDialog::updateApplyButton);
    for (QComboBox *combo : findChildren<QComboBox *>())
        connect(combo, &QComboBox::currentIndexChanged, this, &SettingsDialog::updateApplyButton);
    for (QSpinBox *spin : findChildren<QSpinBox *>())
        connect(spin, &QSpinBox::valueChanged, this, &SettingsDialog::updateApplyButton);
    for (QDoubleSpinBox *spin : findChildren<QDoubleSpinBox *>())
        connect(spin, &QDoubleSpinBox::valueChanged, this, &SettingsDialog::updateApplyButton);
    connect(m_infoBarFields, &QListWidget::itemChanged, this, &SettingsDialog::updateApplyButton);
    // Reordering: by dragging (rows moved) or with Move Up/Down (taken and inserted).
    QAbstractItemModel *fields = m_infoBarFields->model();
    connect(fields, &QAbstractItemModel::rowsMoved, this, &SettingsDialog::updateApplyButton);
    connect(fields, &QAbstractItemModel::rowsInserted, this, &SettingsDialog::updateApplyButton);
    connect(m_toolbarButtons, &QListWidget::itemChanged, this, &SettingsDialog::updateApplyButton);
    QAbstractItemModel *buttonsModel = m_toolbarButtons->model();
    connect(buttonsModel, &QAbstractItemModel::rowsMoved, this, &SettingsDialog::updateApplyButton);
    connect(buttonsModel, &QAbstractItemModel::rowsInserted, this, &SettingsDialog::updateApplyButton);
    connect(buttonsModel, &QAbstractItemModel::rowsRemoved, this, &SettingsDialog::updateApplyButton);
}

void SettingsDialog::restoreDefaults()
{
    // Every option the dialog shows, the language included; settings() keeps the rest, but for what
    // L turns on next, which goes with the grid lines' row (Thirds, D-134; the review before 1.5).
    m_initial.gridLinesLast = Settings().gridLinesLast;
    setValues(Settings());
    m_defaults = true;
    updateApplyButton(); // also when no row changed
}

void SettingsDialog::apply()
{
    const Settings values = settings();
    const bool defaults = std::exchange(m_defaults, false);
    if (values != m_applied) {
        m_applied = values;
        updateApplyButton();
        Q_EMIT applied(values);
    }
    if (defaults)
        Q_EMIT defaultsApplied(); // also when they were the values already
}

void SettingsDialog::updateApplyButton()
{
    if (m_apply)
        m_apply->setEnabled(settings() != m_applied);
}

void SettingsDialog::changeEvent(QEvent *event)
{
    // Applying another language retranslates everything else at once; this dialog is rebuilt
    // after the click that applied it has returned (its button is among what gets replaced). So too in
    // another theme's palette (D-164): what it drew in the palette's colours (About's grey, the
    // formats' search glyph, the toolbar's glyphs) and the background row, which shows the theme's.
    if ((event->type() == QEvent::LanguageChange || event->type() == QEvent::PaletteChange) && m_tabs
        && !m_rebuildQueued) {
        m_rebuildQueued = true;
        QMetaObject::invokeMethod(this, &SettingsDialog::rebuildUi, Qt::QueuedConnection);
    }
    // Another font size applied (D-85): measured once the widget classes' fonts have changed too.
    if (event->type() == QEvent::FontChange && m_tabs)
        QMetaObject::invokeMethod(this, &SettingsDialog::fitToFont, Qt::QueuedConnection);
    QDialog::changeEvent(event);
}

void SettingsDialog::done(int result)
{
    saveSettingsTab(m_tabs->currentIndex());
    QDialog::done(result);
}

void SettingsDialog::rebuildUi()
{
    m_rebuildQueued = false;
    const Settings shown = settings(); // including changes not applied yet
    const int tab = m_tabs->currentIndex();
    m_apply = nullptr; // updateApplyButton() is called while the new widgets are filled
    delete layout();
    delete m_background.group; // owned by the dialog, not by a widget
    delete m_highlight.group;
    delete m_clipColor.group;
    qDeleteAll(findChildren<QWidget *>(Qt::FindDirectChildrenOnly));
    buildUi();
    setValues(shown);
    m_tabs->setCurrentIndex(tab);
    m_tabs->setFocus(); // the focused widget was replaced: keep the keyboard in the dialog
    updateApplyButton();
}

void SettingsDialog::fitInfoBarFields()
{
    // Every field visible at once: the list is short, and scrolling would hide the order.
    m_infoBarFields->setMinimumHeight(m_infoBarFields->sizeHintForRow(0) * m_infoBarFields->count()
                                      + 2 * m_infoBarFields->frameWidth() + 2);
}

void SettingsDialog::alignFilterAndSort()
{
    // The two lists one under the other, as wide: the filter's names are the longer (D-130).
    m_sortBy->setMinimumWidth(m_folderFilter->sizeHint().width());
}

void SettingsDialog::fitToFont()
{
    fitInfoBarFields();
    alignFilterAndSort();
    resize(size().expandedTo(sizeHint() + QSize(qRound(100 * fontScale()), 0))); // as when opened
}

void SettingsDialog::setValues(const Settings &settings)
{
    m_language->setCurrentIndex(std::max(0, m_language->findData(settings.language)));
    m_fontSize->setCurrentIndex(std::max(0, m_fontSize->findData(int(settings.fontSize))));
    m_confirmTrash->setChecked(settings.confirmTrash);
#ifdef IMAGEVIEWER_COMPARISON
    m_toggleHint->setChecked(settings.toggleHint); // A/B comparison (D-145)
#endif
    m_reopenLast->setChecked(settings.reopenLastImage);
    m_welcomeScreen->setChecked(settings.welcomeScreen);
    m_autoHide->setValue(settings.autoHideMs / 1000.0);
    setColor(m_highlight, settings.highlight);
    m_backgroundTheme = nullptr; // the theme's list first, then the background of the theme it gives
    m_backgrounds = {settings.darkBackground, settings.lightBackground};
    m_theme->setCurrentIndex(std::max(0, m_theme->findData(int(settings.theme))));
    showBackgroundOf(backgroundTheme());
    m_checkerboard->setChecked(settings.checkerboard);
    m_rememberGeometry->setChecked(settings.rememberGeometry);
    m_fitMode->setCurrentIndex(std::max(0, m_fitMode->findData(int(settings.fitMode))));
    m_enlargeSmall->setChecked(settings.enlargeSmallImages);
    m_lockZoom->setChecked(settings.lockZoom);
    m_magnifierZoom->setCurrentIndex(std::max(0, m_magnifierZoom->findData(settings.magnifierZoom)));
    m_magnifierRadius->setValue(settings.magnifierRadius);
    m_windowFit->setCurrentIndex(std::max(0, m_windowFit->findData(int(settings.windowFit))));
    m_windowFitPercent->setValue(settings.windowFitPercent);
    m_windowFitPercent->setEnabled(settings.windowFit != WindowFit::Never);
    m_titleMode->setCurrentIndex(std::max(0, m_titleMode->findData(int(settings.titleMode))));
    m_gridLines->setCurrentIndex(std::max(0, m_gridLines->findData(int(settings.gridLines))));
    m_gridLineSize->setCurrentIndex(std::max(0, m_gridLineSize->findData(int(settings.gridLineSize))));
    m_gridLineSize->setEnabled(settings.gridLines != GridLines::None);
    m_showInfo->setChecked(settings.showInfo);
    m_showInfoBar->setChecked(settings.showInfoBar);
    m_infoBarVisibility->setCurrentIndex(std::max(0, m_infoBarVisibility->findData(int(settings.infoBarVisibility))));
    m_histogram->setCurrentIndex(std::max(0, m_histogram->findData(int(settings.histogram))));
    m_infoBarAutoHide->setChecked(settings.infoBarAutoHide);
    m_panelAutoHide->setChecked(settings.panelAutoHide);
    // The chosen fields first, in their order, then the others in their usual order.
    m_infoBarFields->clear();
    QList<InfoBarField> order = settings.infoBarFields;
    for (InfoBarField field : Settings::allInfoBarFields())
        if (!order.contains(field))
            order.append(field);
    for (InfoBarField field : order) {
        auto *item = new QListWidgetItem(infoBarFieldName(field), m_infoBarFields);
        item->setData(Qt::UserRole, int(field));
        item->setFlags((item->flags() | Qt::ItemIsUserCheckable | Qt::ItemIsDragEnabled) & ~Qt::ItemIsDropEnabled);
        item->setCheckState(settings.infoBarFields.contains(field) ? Qt::Checked : Qt::Unchecked);
    }
    fitInfoBarFields();
    m_backgroundOpacity->setValue(settings.backgroundOpacity);
    m_textOpacity->setValue(settings.textOpacity);
    // m_overlayOutline->setChecked(settings.overlayOutline); // dormant (D-139)
    m_pointerAutoHide->setChecked(settings.pointerAutoHide);
    m_loop->setChecked(settings.loop);
    m_sideZones->setChecked(settings.sideZones);
    m_sideZoneWidth->setValue(settings.sideZoneWidth);
    m_sideZoneWidth->setEnabled(settings.sideZones);
    m_folderFilter->setCurrentIndex(std::max(0, m_folderFilter->findData(int(settings.folderFilter))));
    m_filterExtensions->setText(extensionsText(settings.filterExtensions));
    m_filterExtensions->setEnabled(settings.folderFilter == FolderFilter::Extensions);
    m_sortBy->setCurrentIndex(std::max(0, m_sortBy->findData(int(settings.sortBy))));
    m_sortDescending->setChecked(settings.sortDescending);
    m_preload->setChecked(settings.preload);
    m_slideshowFullScreen->setChecked(settings.slideshowFullScreen);
    m_showGallery->setChecked(settings.showGallery);
    m_galleryThumbnailSize->setCurrentIndex(std::max(0, m_galleryThumbnailSize->findData(settings.galleryThumbnailSize)));
    m_galleryZoom->setChecked(settings.galleryZoom);
    m_galleryEnlargement->setEnabled(settings.galleryZoom);
    m_galleryEnlargement->setValue(settings.galleryEnlargement);
    m_galleryZoomPosition->setEnabled(settings.galleryZoom);
    m_galleryZoomPosition->setCurrentIndex(std::max(0, m_galleryZoomPosition->findData(int(settings.galleryZoomPosition))));
    m_galleryAutoHide->setChecked(settings.galleryAutoHide);
    m_galleryTooltips->setChecked(settings.galleryTooltips);
    m_showToolbar->setChecked(settings.showToolbar);
    m_toolbarNames->setChecked(settings.toolbarNames);
    m_mainToolbarAutoHide->setChecked(settings.toolbarAutoHide);
    m_slideshowSeconds->setValue(settings.slideshowSeconds);
    m_toolbarAutoHide->setChecked(settings.slideshowToolbarAutoHide);
    m_toneMap->setChecked(settings.toneMap);
    m_clipWarning->setChecked(settings.clipWarning);
    setColor(m_clipColor, settings.clipColor);
    m_showWaveform->setChecked(settings.showWaveform);
    m_showGamutWarning->setChecked(settings.showGamutWarning);
    m_gamutTarget->setCurrentIndex(std::max(0, m_gamutTarget->findData(int(settings.gamutTarget))));
    m_scopesSide->setCurrentIndex(std::max(0, m_scopesSide->findData(int(settings.scopesSide))));
    m_output->setCurrentIndex(std::max(0, m_output->findData(int(settings.output))));
    m_shortcuts.clear();
    for (const ShortcutCommand &command : std::as_const(m_commands))
        m_shortcuts.insert(command.key, settings.shortcuts.value(command.key, command.defaults));
    m_shortcutNote->clear();
    fillShortcutTable();
    fillToolbarButtons(settings.toolbarButtons); // with m_commands, which the Shortcuts tab asked for
}

void SettingsDialog::moveInfoBarField(int delta)
{
    const int row = m_infoBarFields->currentRow();
    const int target = row + delta;
    if (row < 0 || target < 0 || target >= m_infoBarFields->count())
        return;
    QListWidgetItem *item = m_infoBarFields->takeItem(row);
    m_infoBarFields->insertItem(target, item);
    m_infoBarFields->setCurrentRow(target);
}

Settings SettingsDialog::settings() const
{
    Settings s = m_initial;
    s.language = m_language->currentData().toString();
    s.fontSize = FontSize(m_fontSize->currentData().toInt());
    s.confirmTrash = m_confirmTrash->isChecked();
#ifdef IMAGEVIEWER_COMPARISON
    s.toggleHint = m_toggleHint->isChecked(); // A/B comparison (D-145)
#endif
    s.reopenLastImage = m_reopenLast->isChecked();
    s.welcomeScreen = m_welcomeScreen->isChecked();
    s.autoHideMs = int(std::lround(m_autoHide->value() * 1000.0));
    s.highlight = m_highlight.color;
    s.theme = ThemeMode(m_theme->currentData().toInt());
    std::array<QColor, 2> backgrounds = m_backgrounds; // with the one the row shows, as it shows it
    if (m_backgroundTheme)
        backgrounds[m_backgroundTheme->scheme == Qt::ColorScheme::Light] = m_background.color;
    s.darkBackground = backgrounds[0];
    s.lightBackground = backgrounds[1];
    s.checkerboard = m_checkerboard->isChecked();
    s.rememberGeometry = m_rememberGeometry->isChecked();
    s.fitMode = FitMode(m_fitMode->currentData().toInt());
    s.enlargeSmallImages = m_enlargeSmall->isChecked();
    s.lockZoom = m_lockZoom->isChecked();
    s.magnifierZoom = m_magnifierZoom->currentData().toInt();
    s.magnifierRadius = m_magnifierRadius->value();
    s.windowFit = WindowFit(m_windowFit->currentData().toInt());
    s.windowFitPercent = m_windowFitPercent->value();
    s.titleMode = TitleMode(m_titleMode->currentData().toInt());
    s.gridLines = GridLines(m_gridLines->currentData().toInt());
    s.gridLineSize = GridLineSize(m_gridLineSize->currentData().toInt());
    s.pointerAutoHide = m_pointerAutoHide->isChecked();
    s.showInfo = m_showInfo->isChecked();
    s.showInfoBar = m_showInfoBar->isChecked();
    s.infoBarVisibility = InfoBarVisibility(m_infoBarVisibility->currentData().toInt());
    s.histogram = HistogramMode(m_histogram->currentData().toInt());
    s.infoBarAutoHide = m_infoBarAutoHide->isChecked();
    s.panelAutoHide = m_panelAutoHide->isChecked();
    s.infoBarFields.clear();
    for (int i = 0; i < m_infoBarFields->count(); ++i) {
        const QListWidgetItem *item = m_infoBarFields->item(i);
        if (item->checkState() == Qt::Checked)
            s.infoBarFields.append(InfoBarField(item->data(Qt::UserRole).toInt()));
    }
    s.backgroundOpacity = m_backgroundOpacity->value();
    s.textOpacity = m_textOpacity->value();
    // s.overlayOutline = m_overlayOutline->isChecked(); // dormant (D-139)
    s.loop = m_loop->isChecked();
    s.sideZones = m_sideZones->isChecked();
    s.sideZoneWidth = m_sideZoneWidth->value();
    s.folderFilter = FolderFilter(m_folderFilter->currentData().toInt());
    s.filterExtensions = parseExtensions(m_filterExtensions->text());
    s.sortBy = FolderSort(m_sortBy->currentData().toInt());
    s.sortDescending = m_sortDescending->isChecked();
    s.preload = m_preload->isChecked();
    s.slideshowSeconds = m_slideshowSeconds->value();
    s.slideshowFullScreen = m_slideshowFullScreen->isChecked();
    s.slideshowToolbarAutoHide = m_toolbarAutoHide->isChecked();
    s.showGallery = m_showGallery->isChecked();
    s.galleryThumbnailSize = m_galleryThumbnailSize->currentData().toInt();
    s.galleryZoom = m_galleryZoom->isChecked();
    s.galleryEnlargement = m_galleryEnlargement->value();
    s.galleryZoomPosition = GalleryZoomPosition(m_galleryZoomPosition->currentData().toInt());
    s.galleryAutoHide = m_galleryAutoHide->isChecked();
    s.galleryTooltips = m_galleryTooltips->isChecked();
    s.showToolbar = m_showToolbar->isChecked();
    s.toolbarNames = m_toolbarNames->isChecked();
    s.toolbarAutoHide = m_mainToolbarAutoHide->isChecked();
    s.toolbarButtons = toolbarButtonsShown();
    s.toneMap = m_toneMap->isChecked();
    s.clipWarning = m_clipWarning->isChecked();
    s.clipColor = m_clipColor.color;
    s.showWaveform = m_showWaveform->isChecked();
    s.showGamutWarning = m_showGamutWarning->isChecked();
    s.gamutTarget = GamutTarget(m_gamutTarget->currentData().toInt());
    s.scopesSide = ScopesSide(m_scopesSide->currentData().toInt());
    s.output = Renderer::OutputPreference(m_output->currentData().toInt());
    s.shortcuts.clear(); // the commands of this version only (D-59)
    for (const ShortcutCommand &command : std::as_const(m_commands)) {
        const QList<QKeySequence> list = m_shortcuts.value(command.key, command.defaults);
        if (list != command.defaults)
            s.shortcuts.insert(command.key, list);
    }
    return s;
}
