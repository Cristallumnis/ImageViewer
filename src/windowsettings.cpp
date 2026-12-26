// The Settings dialog's Window tab (D-114): the application's interface with its theme (D-164), the
// colours, the zoom and the magnifier's, and the overlay layers. Split from settingsdialog.cpp, past
// 800 lines (D-08, D-169).
#include "settings.h"

#include "appearance.h"
#include "magnifier.h"

#include <QButtonGroup>
#include <QCheckBox>
#include <QColorDialog>
#include <QComboBox>
#include <QDoubleSpinBox>
#include <QFormLayout>
#include <QGroupBox>
#include <QHBoxLayout>
#include <QKeySequence>
#include <QLabel>
#include <QPainter>
#include <QSpinBox>
#include <QToolButton>
#include <QVBoxLayout>

#include <algorithm>
#include <iterator>

namespace {
// Background presets, sRGB. The default (dark grey) keeps the image's own contrast readable.
const QColor kBackgroundPresets[] = {QColor(0x00, 0x00, 0x00), QColor(0x21, 0x21, 0x21), QColor(0x80, 0x80, 0x80),
                                     QColor(0xd0, 0xd0, 0xd0), QColor(0xff, 0xff, 0xff)};
// The accents, sRGB (D-65): ruby, emerald (the interface's default), sapphire (lighter than the stone's
// #0F52BA, which hardly shows on the black bar), gold and diamond. The interface's highlight is any of
// them; the altered pixels' colour (D-175) is magenta, the default, which photographs seldom hold, or any
// but diamond, nearly white as the highlights it would mark.
const QColor kAccents[] = {QColor(255, 0, 255), QColor(224, 17, 95), QColor(80, 200, 120),
                           QColor(30, 100, 220), QColor(255, 215, 0), QColor(235, 242, 255)};
constexpr int kAccentsShown = int(std::size(kAccents)) - 1;

QIcon swatchIcon(const QColor &color)
{
    QPixmap pixmap(28, 20);
    pixmap.fill(Qt::transparent);
    QPainter painter(&pixmap);
    painter.setRenderHint(QPainter::Antialiasing);
    painter.setPen(QColor(128, 128, 128));
    painter.setBrush(color);
    painter.drawRoundedRect(QRectF(0.5, 0.5, 27, 19), 3, 3);
    return QIcon(pixmap);
}
} // namespace

QWidget *SettingsDialog::buildWindowTab()
{
    // Window, in four groups (the owner, D-114, D-116, D-124, D-125): the application's interface (the
    // window's size and place, the grid lines); the colours; the zoom; the overlay layers, what is drawn
    // over the image: their opacity and their hiding, the one place for every element. The title bar's
    // text is with the information it shows, in Information (the owner, D-137).
    auto *window = new QWidget;
    auto *windowLayout = new QVBoxLayout(window);
    //: The Settings group of the window's own options: its size, its position, the theme, the grid lines over the image.
    auto *frameBox = new QGroupBox(tr("Application interface"));
    auto *frameForm = new QFormLayout(frameBox);
    // The theme, the group's first row (the owner, D-164, D-165): the system's, followed as it changes, or
    // light or dark whatever the system's.
    m_theme = new QComboBox;
    //: The application's theme: light or dark as the operating system is, following its changes.
    m_theme->addItem(tr("Follow system"), int(ThemeMode::System));
    m_theme->addItem(tr("Light theme"), int(ThemeMode::Light));
    m_theme->addItem(tr("Dark theme"), int(ThemeMode::Dark));
    frameForm->addRow(tr("Theme:"), m_theme);
    connect(m_theme, &QComboBox::currentIndexChanged, this, [this] {
        if (m_backgroundTheme) // the background row shows the chosen theme's (none while the list is set)
            showBackgroundOf(backgroundTheme());
    });
    m_windowFit = new QComboBox;
    m_windowFit->addItem(tr("Keep its size"), int(WindowFit::Never));
    m_windowFit->addItem(tr("Fit it to the first image"), int(WindowFit::FirstImage));
    m_windowFit->addItem(tr("Fit it to every image"), int(WindowFit::EveryImage));
    m_windowFitPercent = sizeBox(Settings::kMinWindowFitPercent, Settings::kMaxWindowFitPercent,
                                 //: Unit after a percentage of the screen's size; keep the leading space if your language separates it.
                                 tr(" % of the screen"));
    // Beside the window's size, the most a fitted window may take of the screen, which waits while the
    // window keeps its size (the owner, D-139: one row, the dialog shorter, as the grid lines' of D-135).
    auto *windowFitLabel = new QLabel(tr("Window size:"));
    windowFitLabel->setBuddy(m_windowFit);
    auto *atMostLabel = new QLabel(tr("At most:"));
    atMostLabel->setBuddy(m_windowFitPercent);
    auto *windowFitRow = new QHBoxLayout;
    windowFitRow->addWidget(m_windowFit);
    windowFitRow->addSpacing(12);
    windowFitRow->addWidget(atMostLabel);
    windowFitRow->addWidget(m_windowFitPercent);
    windowFitRow->addStretch();
    frameForm->addRow(windowFitLabel, windowFitRow);
    // Remembering the window's size and place, the group's third row (the owner, D-165).
    m_rememberGeometry = new QCheckBox(tr("Remember the window size and position"));
    frameForm->addRow(m_rememberGeometry);
    connect(m_windowFit, &QComboBox::currentIndexChanged, this,
            [this] { m_windowFitPercent->setEnabled(WindowFit(m_windowFit->currentData().toInt()) != WindowFit::Never); });
    // The grid lines over the image, the group's last row (the owner, D-132): how many parts, and beside
    // them the lines' size, which waits while there are none (the owner, D-135: one row, the dialog
    // shorter).
    m_gridLines = new QComboBox;
    for (int lines = int(GridLines::None); lines <= int(GridLines::ThirtySeconds); ++lines)
        m_gridLines->addItem(gridLinesName(GridLines(lines)), lines);
    m_gridLinesLabel = new QLabel; // its text names the command's key (refreshShortcutTexts)
    m_gridLinesLabel->setBuddy(m_gridLines);
    // Its names alone (the owner, D-132): lines 1, 2 or 3 pixels wide, in dashes 4, 8 or 12 long.
    m_gridLineSize = new QComboBox;
    //: The grid lines' size: thin lines in short dashes.
    m_gridLineSize->addItem(tr("Small", "grid line size"), int(GridLineSize::Small));
    m_gridLineSize->addItem(tr("Medium", "grid line size"), int(GridLineSize::Medium));
    m_gridLineSize->addItem(tr("Large", "grid line size"), int(GridLineSize::Large));
    //: The grid lines' size, beside the list of "Grid lines:".
    auto *gridSizeLabel = new QLabel(tr("Size:", "grid lines"));
    gridSizeLabel->setBuddy(m_gridLineSize);
    auto *gridRow = new QHBoxLayout;
    gridRow->addWidget(m_gridLines);
    gridRow->addSpacing(12);
    gridRow->addWidget(gridSizeLabel);
    gridRow->addWidget(m_gridLineSize);
    gridRow->addStretch();
    frameForm->addRow(m_gridLinesLabel, gridRow);
    connect(m_gridLines, &QComboBox::currentIndexChanged, this, [this] {
        m_gridLineSize->setEnabled(GridLines(m_gridLines->currentData().toInt()) != GridLines::None);
    });
    windowLayout->addWidget(frameBox);
    auto *colorsBox = new QGroupBox(tr("Colors"));
    auto *colorsForm = new QFormLayout(colorsBox);
    const QString backgroundNames[] = {tr("Black"), tr("Dark gray"), tr("Gray"), tr("Light gray"), tr("White")};
    colorsForm->addRow(tr("Background:"), colorRow(m_background, kBackgroundPresets, backgroundNames,
                                                   int(std::size(kBackgroundPresets)), tr("Background Color")));
    // The interface's accent over the image: the gallery's highlight, a toolbar's button (D-112, D-114).
    colorsForm->addRow(tr("Highlight color:"), accentRow(m_highlight, 1, tr("Highlight Color")));
    m_checkerboard = new QCheckBox; // its text names the command's shortcut (refreshShortcutTexts)
    colorsForm->addRow(m_checkerboard);
    windowLayout->addWidget(colorsBox);
    // D-51: the zoom of a new image.
    auto *zoomBox = new QGroupBox(QStringLiteral("Zoom")); // a technical name, never translated (D-59)
    auto *zoomForm = new QFormLayout(zoomBox);
    m_fitMode = new QComboBox;
    m_fitMode->addItem(tr("Fit to the window"), int(FitMode::Window));
    m_fitMode->addItem(tr("Fit to the width"), int(FitMode::Width));
    m_fitMode->addItem(tr("Fit to the height"), int(FitMode::Height));
    m_fitMode->addItem(tr("Fill the window"), int(FitMode::Fill));
    m_fitMode->addItem(tr("Actual size (100 %)"), int(FitMode::Actual));
    zoomForm->addRow(tr("Zoom of a new image:"), m_fitMode);
    m_enlargeSmall = new QCheckBox(tr("Enlarge images smaller than the window"));
    zoomForm->addRow(m_enlargeSmall);
    m_lockZoom = new QCheckBox; // its text names the command's shortcut (refreshShortcutTexts)
    zoomForm->addRow(m_lockZoom);
    // The magnifier, the group's last rows: its zoom, then its radius, each with a tooltip on the wheel,
    // which changes both over the lens (the owner, D-125 to D-127; a tooltip, not a row, D-165).
    m_magnifierZoom = new QComboBox;
    for (const int factor : Magnifier::kFactors)
        m_magnifierZoom->addItem(magnifierZoomText(factor), factor);
    //: The magnifier's own zoom, 2:1 to 32:1; say "zoom" as your language does in "Zoom of a new image:".
    zoomForm->addRow(tr("Magnifier zoom:"), m_magnifierZoom);
    m_magnifierRadius = sizeBox(Magnifier::kMinRadius, Magnifier::kMaxRadius, pixels(), Magnifier::kRadiusStep);
    zoomForm->addRow(tr("Magnifier radius:"), m_magnifierRadius);
    // Ctrl as this system names it: "Ctrl" here, "⌘" on macOS (Qt's Ctrl is Command there).
    QString ctrl = QKeySequence(Qt::CTRL | Qt::Key_A).toString(QKeySequence::NativeText).chopped(1);
    if (ctrl.endsWith(u'+'))
        ctrl.chop(1);
    //: The tooltip of the magnifier's settings. %1 is the modifier key as the system names it, "Ctrl" or "⌘".
    const QString magnifierTip = tr("Control the magnifier's zoom with the mouse wheel, and its radius with "
                                    "%1 + mouse wheel.").arg(ctrl);
    for (QWidget *field : {static_cast<QWidget *>(m_magnifierZoom), static_cast<QWidget *>(m_magnifierRadius)}) {
        field->setToolTip(magnifierTip);
        if (QWidget *label = zoomForm->labelForField(field))
            label->setToolTip(magnifierTip);
    }
    windowLayout->addWidget(zoomBox);
    // One opacity for every background and one for every text and icon over the image, and one
    // delay for everything that hides while the pointer is still (D-113, D-114).
    //: The Settings group of what is drawn over the image: the panels, the bars, the gallery, the buttons.
    auto *overImageBox = new QGroupBox(tr("Overlay layers"));
    auto *overImageForm = new QFormLayout(overImageBox);
    m_backgroundOpacity = sizeBox(0, 100, percent());
    m_backgroundOpacity->setToolTip(tr("The panels, the information bar, the gallery, the toolbars and the side buttons"));
    overImageForm->addRow(tr("Background opacity:"), m_backgroundOpacity);
    m_textOpacity = sizeBox(Settings::kMinTextOpacity, 100, percent());
    overImageForm->addRow(tr("Text and icon opacity:"), m_textOpacity);
    m_pointerAutoHide = new QCheckBox(tr("Auto-hide the mouse pointer while it is still"));
    overImageForm->addRow(m_pointerAutoHide);
    m_autoHide = secondsBox(Settings::kMinAutoHideMs / 1000.0, Settings::kMaxAutoHideMs / 1000.0);
    m_autoHide->setToolTip(tr("For everything set to auto-hide: the toolbars, the information bar, the gallery, "
                              "the panel and the mouse pointer."));
    overImageForm->addRow(tr("Auto-hide UI elements after:"), m_autoHide);
    windowLayout->addWidget(overImageBox);
    windowLayout->addStretch();
    return window;
}

QLayout *SettingsDialog::colorRow(ColorChoice &choice, const QColor *presets, const QString *names, int count,
                                  const QString &dialogTitle)
{
    choice.presets = presets;
    choice.presetCount = count;
    choice.dialogTitle = dialogTitle;
    choice.group = new QButtonGroup(this);
    choice.group->setExclusive(true);
    auto *row = new QHBoxLayout;
    for (int i = 0; i < count; ++i) {
        auto *button = new QToolButton;
        button->setCheckable(true);
        button->setIcon(swatchIcon(presets[i]));
        button->setIconSize(QSize(28, 20));
        button->setToolTip(names[i]);
        button->setAccessibleName(names[i]);
        choice.group->addButton(button, i);
        row->addWidget(button);
        connect(button, &QToolButton::clicked, this, [this, &choice, i] { setColor(choice, choice.presets[i]); });
    }
    choice.custom = new QToolButton;
    choice.custom->setCheckable(true);
    choice.custom->setText(tr("Custom…"));
    choice.custom->setToolButtonStyle(Qt::ToolButtonTextBesideIcon);
    choice.custom->setIconSize(QSize(28, 20));
    choice.group->addButton(choice.custom, count);
    row->addWidget(choice.custom);
    row->addStretch();
    connect(choice.custom, &QToolButton::clicked, this, [this, &choice] {
        const QColor chosen = QColorDialog::getColor(choice.color, this, choice.dialogTitle);
        setColor(choice, chosen.isValid() ? chosen.toRgb() : choice.color); // cancelled: restore the selection
    });
    return row;
}

// Five of the accents, from the one at `first`: 1 for the interface's highlight, 0 for the altered pixels'.
QLayout *SettingsDialog::accentRow(ColorChoice &choice, int first, const QString &dialogTitle)
{
    const QString names[] = {tr("Magenta"), tr("Ruby"), tr("Emerald"), tr("Sapphire"), tr("Gold"), tr("Diamond")};
    static_assert(std::size(names) == std::size(kAccents));
    return colorRow(choice, kAccents + first, names + first, kAccentsShown, dialogTitle);
}

void SettingsDialog::setColor(ColorChoice &choice, const QColor &color)
{
    choice.color = color;
    const QColor *end = choice.presets + choice.presetCount;
    const QColor *preset = std::find(choice.presets, end, color);
    if (preset != end) {
        choice.group->button(int(preset - choice.presets))->setChecked(true);
        choice.custom->setIcon(QIcon());
    } else {
        choice.custom->setChecked(true);
        choice.custom->setIcon(swatchIcon(color));
    }
    updateApplyButton(); // a new custom colour toggles no button
}

const Theme &SettingsDialog::backgroundTheme() const
{
    switch (ThemeMode(m_theme->currentData().toInt())) {
    case ThemeMode::Light: return kLightTheme;
    case ThemeMode::Dark: return kDarkTheme;
    case ThemeMode::System: break;
    }
    return activeTheme(); // what the system gives now, as the application shows it
}

void SettingsDialog::showBackgroundOf(const Theme &theme)
{
    if (m_backgroundTheme == &theme)
        return;
    if (m_backgroundTheme) // what the row shows stays with its theme
        m_backgrounds[m_backgroundTheme->scheme == Qt::ColorScheme::Light] = m_background.color;
    m_backgroundTheme = &theme;
    setColor(m_background, m_backgrounds[theme.scheme == Qt::ColorScheme::Light]);
}
