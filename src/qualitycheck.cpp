// ViewerWindow: the HDR quality checks (O7; D-147 (6), D-169), the glue of FalseColor and Waveform.
// False Color and the Gamut Warning are drawn on the image by the renderer; their legend and the waveform
// are two panels in one texture, at the window's right or, as the Settings choose, over the information panel
// and the color picker's at its left (D-150, D-170, D-171). All three measure what the file holds, before
// exposure and tone mapping, of the image alone or of the two compared (D-140), but in the comparison's
// difference, whose colours already mean ΔE.
#include "viewer.h"

#include "histogram.h"
#include "waveform.h"

#include <QActionGroup>
#include <QFontMetricsF>
#include <QGuiApplication>
#include <QLocale>
#include <QMenu>
#include <QPainter>

#include <algorithm>
#include <cmath>
#include <utility>

Q_LOGGING_CATEGORY(lcQuality, "imageviewer.quality", QtWarningMsg) // what the panels show: the tests read it

namespace {
// Logical pixels.
constexpr double kPanelWidth = 340.0; // both panels': the waveform's axis and one plot pixel for each of its 288 columns
constexpr double kPadding = 10.0;     // as the information panel's
constexpr double kPlotHeight = 192.0;
constexpr double kTitleGap = 4.0;     // between the title and the plot
constexpr double kAxisGap = 6.0;      // between a mark's number and the plot
constexpr int kHeadroomMs = 250;      // how often macOS's headroom is read again (followHeadroom())
const QString kUnit = QStringLiteral("cd/m²");

QLocale axisLocale() // its numbers without separators, as an axis' are written
{
    QLocale locale;
    locale.setNumberOptions(locale.numberOptions() | QLocale::OmitGroupSeparator);
    return locale;
}
} // namespace

void ViewerWindow::setUpQualityChecks()
{
    // macOS changes the display's headroom with its brightness, and tells no one: read again a few times a
    // second while what shows depends on it, a frame drawn where it changed (Renderer::ensureSwapChain()).
    m_headroomTimer.setInterval(kHeadroomMs);
    connect(&m_headroomTimer, &QTimer::timeout, this, [this] {
        if (onScreen() && m_renderer.headroomChanged())
            requestUpdate();
    });
}

void ViewerWindow::followHeadroom()
{
#ifdef Q_OS_MACOS
    // False Color's stripes and legend (D-169), and how much of a gain map shows (D-183).
    bool follow = m_falseColor || gainMapOf(m_image);
#ifdef IMAGEVIEWER_COMPARISON
    follow = follow || (secondShown() && gainMapOf(m_second)); // A/B comparison (D-140)
#endif
    if (follow != m_headroomTimer.isActive())
        follow ? m_headroomTimer.start() : m_headroomTimer.stop();
#endif
}

bool ViewerWindow::qualityChecksAvailable() const
{
#ifdef IMAGEVIEWER_COMPARISON
    if (m_comparison.on() && m_comparison.mode() == Comparison::Mode::Difference) // A/B comparison (D-140)
        return false;
#endif
    return m_image.width > 0;
}

void ViewerWindow::setFalseColor(bool on)
{
    m_falseColor = on;
    updateOverlay();
}

void ViewerWindow::toggleGamutWarning()
{
    savePreference([on = !m_settings.showGamutWarning](Settings &s) { s.showGamutWarning = on; });
    updateOverlay();
}

void ViewerWindow::toggleWaveform()
{
    savePreference([on = !m_settings.showWaveform](Settings &s) { s.showWaveform = on; });
    updateOverlay();
}

void ViewerWindow::chooseGamut(GamutTarget target)
{
    savePreference([target](Settings &s) {
        s.gamutTarget = target;
        s.showGamutWarning = true; // a choice shows at once, as the grid lines'
    });
    updateOverlay();
}

QString ViewerWindow::gamutMenuTitle() const
{
    //: The Color & HDR menu's submenu that chooses the gamut (sRGB, Display P3, BT.2020) the Gamut Warning compares the image's colours with.
    return tr("Warning Gamut");
}

void ViewerWindow::fillGamutMenu(QMenu *menu)
{
    auto *choices = new QActionGroup(menu);
    for (const GamutTarget target : {GamutTarget::Srgb, GamutTarget::DisplayP3, GamutTarget::Bt2020}) {
        QAction *action = menu->addAction(FalseColor::gamutName(target));
        action->setCheckable(true);
        action->setChecked(target == m_settings.gamutTarget);
        action->setEnabled(qualityChecksAvailable());
        action->setProperty("gamut", int(target)); // the menu bar's tick is brought up to date by it
        choices->addAction(action);
        connect(action, &QAction::triggered, this, [this, target] { m_menuChoice = [this, target] { chooseGamut(target); }; });
    }
}

FalseColor::Checks ViewerWindow::qualityChecks() const
{
    FalseColor::Checks checks;
    if (!qualityChecksAvailable())
        return checks;
    checks.falseColor = m_falseColor;
    checks.gamutWarning = m_settings.showGamutWarning;
    checks.target = m_settings.gamutTarget;
    checks.period = float(std::max(2.0, std::round(FalseColor::kStripePeriod * devicePixelRatio())));
    return checks;
}

QString ViewerWindow::displayLimitText(const QLocale &locale) const
{
    // The display's peak in the content's cd/m², to compare with the zones: content relative to SDR white
    // is shown at the system's SDR white, PQ content at its own luminance where the output allows it.
    const Renderer::Output &output = m_renderer.output();
    const auto limit = [&](const Image &image) {
        // (...as a mix of an image's two versions is, D-183.)
        const bool absolute = image.colour.isAbsolute() && !(Renderer::gainWeight(output, gainMapOf(image)) > 0.0f);
        const float scale = absolute ? output.absoluteScale : output.scale;
        // In single precision: the peak as the information panel's Output row rounds it (D-174).
        return locale.toString(double(output.peak * (color::kSdrReferenceWhiteNits / scale)), 'f', 0);
    };
    QString text = limit(m_image);
#ifdef IMAGEVIEWER_COMPARISON
    if (secondShown()) // A/B comparison (D-140): each its own, where they differ
        if (const QString second = limit(m_second); second != text)
            text = QStringLiteral("A %1 · B %2").arg(text, second);
#endif
    text += QStringLiteral(" cd/m²");
    if (!output.measured)
        //: After the display's peak luminance, where the system does not tell it and a usual value stands for it: "1000 cd/m² · not measured".
        text += QStringLiteral(" · ") + tr("not measured");
    return text;
}

ViewerWindow::Scopes ViewerWindow::scopesWanted() const
{
    Scopes wanted;
    const QLocale locale = axisLocale();
    FalseColor::Legend &legend = wanted.legend;
    const FalseColor::Checks checks = qualityChecks();
    if (checks.falseColor) {
        legend.zones = true;
        legend.bounds[0] = locale.toString(0);
        for (std::size_t i = 0; i < FalseColor::kBoundNits.size(); ++i)
            legend.bounds[i + 1] = locale.toString(int(FalseColor::kBoundNits[i]));
        legend.bounds.back() = kUnit;
        //: False Color's legend: what its stripes mark. Followed by a luminance, e.g. "1000 cd/m²".
        legend.peak = tr("Above this display's peak");
        legend.peakValue = displayLimitText(locale);
    }
    if (checks.gamutWarning) {
        //: The Gamut Warning's legend: what its stripes mark. Followed by a gamut's name, e.g. "Display P3".
        legend.gamut = tr("Outside gamut");
        legend.gamutValue = FalseColor::gamutName(checks.target);
    }

    // The waveform of the image the information panel describes, the frame on screen of an animation.
    if (m_settings.showWaveform && qualityChecksAvailable()) {
        const Image &image = panelImage();
        const AlternateVersion *hdr = hdrVersion(image); // (D-183)
        wanted.waveform = m_frameWaveform && &image == &m_image ? m_frameWaveform : hdr ? hdr->waveform : image.waveform;
        wanted.title = commandText(Command::Waveform);
#ifdef IMAGEVIEWER_COMPARISON
        if (secondShown()) // A/B comparison (D-140)
            wanted.title += &image == &m_image ? QStringLiteral(" · A") : QStringLiteral(" · B");
#endif
    }

    if (legend.isEmpty() && !wanted.waveform)
        return wanted;
    const QFont font = QGuiApplication::font();
    const QSizeF legendSize = FalseColor::legendSize(legend, font);
    wanted.width = std::ceil(std::max(kPanelWidth, legendSize.width() + 2 * kPadding));
    if (wanted.waveform)
        wanted.waveformHeight = 2 * kPadding + std::ceil(QFontMetricsF(font).height()) + kTitleGap + kPlotHeight;
    if (!legend.isEmpty())
        wanted.legendHeight = std::ceil(legendSize.height()) + 2 * kPadding;
    // What is on at the window's top keeps its place while it hides by itself, so that the panels do not
    // come and go with the pointer.
    wanted.room = height() - 2 * kComponentSpacing - m_gallery.reserve();
    if (m_settings.showToolbar)
        wanted.room -= m_mainToolbar.size().height() + kComponentSpacing;
    if (infoBarMode() == InfoBarVisibility::Always && !m_infoBarSize.isEmpty())
        wanted.room -= m_infoBarSize.height() / devicePixelRatio() + kComponentSpacing;
#ifdef IMAGEVIEWER_COMPARISON
    if (m_comparison.on()) // A/B comparison (D-140): its labels
        wanted.room -= m_comparisonLabelsSize.height() / devicePixelRatio() + kComponentSpacing;
#endif
    return wanted;
}

double ViewerWindow::placeScopes(const Scopes &wanted, const QSizeF &stack)
{
    // Over the panels stacked at the window's side, as one of them (D-150); where the window is not tall
    // enough for that, next to them. They keep their room: without any left the waveform goes, then the
    // legend.
    const double window = width() - 2 * kComponentSpacing;
    const double past = stack.width() > 0.0 ? stack.width() + kComponentSpacing : 0.0;
    const double over = stack.height() > 0.0 ? stack.height() + kComponentSpacing : 0.0;
    ScopesPlace place;
    const auto fits = [&](double waveformHeight) {
        ScopesPlace tried;
        tried.width = wanted.width;
        tried.waveformHeight = waveformHeight;
        tried.legendHeight = wanted.legendHeight;
        const double height = tried.height();
        if (height <= 0.0)
            return false;
        const bool beside = wanted.width <= window - past && height <= wanted.room;
        if (m_settings.scopesSide == ScopesSide::Opposite) {
            tried.at = beside ? ScopesPlace::At::Opposite : ScopesPlace::At::Nowhere;
        } else if (wanted.width <= window && height <= wanted.room - over) {
            tried.at = ScopesPlace::At::Stack;
            tried.width = std::max(wanted.width, stack.width());
            tried.up = over;
        } else if (beside) {
            tried.at = ScopesPlace::At::Beside;
            tried.inward = past;
        }
        if (tried.at == ScopesPlace::At::Nowhere)
            return false;
        place = tried;
        return true;
    };
    if (!fits(wanted.waveformHeight))
        fits(0.0);
    if (place != m_scopesPlace) {
        m_scopesPlace = place;
        constexpr const char *kPlaces[] = {"nowhere", "stacked", "beside", "opposite"};
        qCInfo(lcQuality).nospace() << "panels placed: " << kPlaces[int(place.at)] << ", " << int(place.width) << " px wide, "
                                    << int(place.inward) << " px in, " << int(place.up) << " px up";
    }
    return place.at == ScopesPlace::At::Stack ? place.width : stack.width();
}

void ViewerWindow::drawScopes(const Scopes &wanted)
{
    const FalseColor::Legend &legend = wanted.legend;
    const double width = m_scopesPlace.width, waveformHeight = m_scopesPlace.waveformHeight, legendHeight = m_scopesPlace.legendHeight;
    const std::shared_ptr<const Waveform> waveform = waveformHeight > 0.0 ? wanted.waveform : nullptr;
    const bool legendShown = legendHeight > 0.0;
    const QString &title = wanted.title;
    const QLocale locale = axisLocale();
    const QFont font = QGuiApplication::font();
    const QFontMetricsF metrics(font);
    const double textHeight = std::ceil(metrics.height());

    // Drawn again only when what the panels show changes, not at every frame of an animation.
    const qreal dpr = devicePixelRatio();
    const Theme &theme = activeTheme();
    QString key;
    if (waveform || legendShown) {
        key = QStringLiteral("%1|%2|%3|%4|%5|%6|%7|%8|%9")
                  .arg(int(theme.scheme))
                  .arg(m_settings.backgroundOpacity)
                  .arg(m_settings.textOpacity)
                  .arg(m_settings.overlayOutline)
                  .arg(dpr)
                  .arg(int(QGuiApplication::layoutDirection()))
                  .arg(width)
                  .arg(m_quarterTurns)
                  .arg(m_mirrored)
              + QChar(0x1d) + font.key() + QChar(0x1d) + (waveform ? title : QString());
        if (legendShown)
            for (const QString &text : {legend.zones ? legend.bounds[0] : QString(), legend.peak, legend.peakValue, legend.gamut, legend.gamutValue})
                key += QChar(0x1e) + text;
    }
    if (key == m_scopesKey && waveform == m_scopesWaveform)
        return;
    m_scopesKey = key;
    m_scopesWaveform = waveform; // held, so that no other takes its address while it is the one drawn
    if (key.isEmpty()) {
        qCInfo(lcQuality) << "panels: none";
        m_scopesSize = {};
        m_renderer.setOverlay(Renderer::ScopesLayer, QImage());
        requestUpdate();
        return;
    }

    QImage overlay = overlayCanvas(QSizeF(width, m_scopesPlace.height()), dpr);
    QPainter painter(&overlay);
    painter.setRenderHint(QPainter::Antialiasing);
    painter.setFont(font);
    const bool rtl = QGuiApplication::layoutDirection() == Qt::RightToLeft;
    const QColor ink = m_settings.panelText(theme.valueGrey), label = m_settings.panelText(theme.labelGrey);
    const auto panel = [&](double top, double height) { // its inside, within the padding
        painter.setPen(Qt::NoPen);
        painter.setBrush(m_settings.panelBackground(theme));
        painter.drawRoundedRect(QRectF(0.0, top, width, height), kPanelRadius, kPanelRadius);
        return QRectF(kPadding, top + kPadding, width - 2 * kPadding, height - 2 * kPadding);
    };
    QRectF plot;
    if (waveform) {
        const QRectF inside = panel(0.0, waveformHeight);
        const QRectF heading(inside.left(), inside.top(), inside.width(), textHeight);
        const int left = Qt::AlignLeft | Qt::AlignVCenter | Qt::AlignAbsolute, right = Qt::AlignRight | Qt::AlignVCenter | Qt::AlignAbsolute;
        const double room = inside.width() - metrics.horizontalAdvance(kUnit) - kPadding;
        drawPanelText(painter, heading, rtl ? right : left, metrics.elidedText(title, Qt::ElideRight, room), label, m_settings.overlayOutline);
        drawPanelText(painter, heading, rtl ? left : right, kUnit, ink, m_settings.overlayOutline);
        // The axis at the plot's left in every language, as a graph's.
        double axis = 0.0;
        for (const int nits : kWaveformMarks)
            axis = std::max(axis, metrics.horizontalAdvance(locale.toString(nits)));
        axis = std::ceil(axis);
        plot = QRectF(inside.left() + axis + kAxisGap, heading.bottom() + kTitleGap, inside.width() - axis - kAxisGap, kPlotHeight);
        const QColor plotInk = drawPlotWell(painter, plot);
        drawWaveform(painter, plot, waveform->turned(m_quarterTurns, m_mirrored), plotInk);
        for (const int nits : kWaveformMarks) {
            const double y = plot.top() + (1.0 - Waveform::position(nits)) * plot.height();
            drawPanelText(painter, QRectF(inside.left(), y - textHeight / 2.0, axis, textHeight), right, locale.toString(nits), ink,
                          m_settings.overlayOutline);
        }
    }
    if (legendShown) {
        FalseColor::Look look;
        look.font = font;
        look.ink = ink;
        look.label = label;
        look.edge = ink;
        look.edge.setAlphaF(ink.alphaF() * 0.45f);
        look.rightToLeft = rtl;
        look.devicePixelRatio = dpr;
        FalseColor::drawLegend(painter, panel(overlay.height() / dpr - legendHeight, legendHeight), legend, look);
    }
    painter.end();
    m_scopesSize = overlay.size();
    m_renderer.setOverlay(Renderer::ScopesLayer, overlay);
    qCInfo(lcQuality).noquote().nospace() << "panels: " << (waveform ? title : QStringLiteral("no waveform")) << " | "
                                          << (legendShown && legend.zones ? legend.peak + QStringLiteral(" ") + legend.peakValue
                                                                          : QStringLiteral("no zones"))
                                          << " | " << (legendShown && !legend.gamut.isEmpty() ? legend.gamut + QStringLiteral(" ") + legend.gamutValue
                                                                                             : QStringLiteral("no gamut"))
                                          << " | " << m_scopesSize.width() << "x" << m_scopesSize.height() << " plot "
                                          << (plot.topLeft() * dpr).toPoint().x() << "," << (plot.topLeft() * dpr).toPoint().y() << " "
                                          << int(std::lround(plot.width() * dpr)) << "x" << int(std::lround(plot.height() * dpr));
    requestUpdate();
}

QRectF ViewerWindow::scopesRect() const
{
    if (m_scopesSize.isEmpty())
        return {};
    const double dpr = devicePixelRatio();
    const double margin = (kComponentSpacing + m_scopesPlace.inward) * dpr;
    // At the information panel's side of the window or opposite it, and as it above the gallery while that shows.
    const bool right = (QGuiApplication::layoutDirection() == Qt::RightToLeft) != (m_scopesPlace.at == ScopesPlace::At::Opposite);
    const double x = right ? deviceSize().width() - margin - m_scopesSize.width() : margin;
    const double below = (kComponentSpacing + (galleryShown() ? m_gallery.reserve() : 0.0) + m_scopesPlace.up) * dpr;
    return QRectF(QPointF(std::round(x), std::round(deviceSize().height() - below - m_scopesSize.height())), QSizeF(m_scopesSize));
}
