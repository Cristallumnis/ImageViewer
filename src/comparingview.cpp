// ViewerWindow, part 13: the A/B comparison on screen (D-140), split from comparing.cpp (D-142) and built with
// it (IMAGEVIEWER_COMPARISON). B in the frame (Renderer::Frame::second) with A's view: the layout of each
// mode, 100 % as the larger image's pixels, the output stage of both; the wipe's divider, the labels at the
// window's top corners and the difference's legend; the color picker and the information panel on B.
#include "viewer.h"

#include <QFileInfo>
#include <QFontMetricsF>
#include <QGuiApplication>
#include <QLocale>
#include <QLoggingCategory>
#include <QPainter>
#include <QPainterPath>

#include <algorithm>
#include <cmath>
#include <utility>

Q_DECLARE_LOGGING_CATEGORY(lcComparison)

namespace {
constexpr double kHandleRadius = 14.0;  // the divider's round handle, logical pixels
constexpr double kDividerReach = 4.0;   // logical pixels around the line and the handle that take a press
constexpr double kLabelPaddingX = 14.0; // as the information bar's
constexpr double kLabelPaddingY = 6.0;
constexpr double kSwatch = 12.0;        // the legend's colour squares, logical pixels
constexpr double kLegendGap = 8.0;      // before each of its squares
constexpr double kHintPadding = 10.0;   // the toggle's hint, as the error's in the window's middle
constexpr double kHintRowGap = 10.0;    // ...between its text and its "Don't show again"
constexpr double kHintBoxGap = 8.0;     // ...between that check box and its label
} // namespace

bool ViewerWindow::secondShown() const
{
    // A batch's B with its own A only; a reference's B stays on screen while the arrows' next one is
    // decoded, as A does (D-142).
    return m_comparison.on() && m_image.width > 0 && m_second.width > 0 && m_second.error.isEmpty()
           && (!m_comparison.pairing().follows || m_second.path == secondPathFor(m_image.path));
}

void ViewerWindow::checkSecondUpload()
{
    if (!m_renderer.takeSecondImageUploadFailure() || m_second.width <= 0)
        return;
    // Rare: B is decoded once the renderer exists, within its texture limit (D-140).
    m_second.error = tr("The GPU did not accept the image.");
    m_second.pixels.reset();
    m_renderer.clearSecondImage();
    qCInfo(lcComparison) << "B refused by the GPU";
    updateOverlay();
    requestUpdate();
}

double ViewerWindow::comparisonUnit() const
{
    // Never through naturalZoom(), which this scales.
    if (!m_comparison.on() || m_image.width <= 0 || m_second.width <= 0 || !m_second.error.isEmpty())
        return 1.0;
    const QSizeF a = displayedImageSize() * (m_image.vector ? sourceScale() : 1.0);
    QSizeF b(m_second.width, m_second.height);
    if (m_quarterTurns % 2)
        b.transpose();
    if (m_second.vector && m_second.documentScale > 0.0)
        b /= m_second.documentScale; // an SVG's own size, as A's
    return Comparison::unitFactor(a, b);
}

QSizeF ViewerWindow::orientedSecondSize() const
{
    const QSizeF b(m_second.width, m_second.height);
    return (m_quarterTurns % 2) ? b.transposed() : b;
}

Comparison::Layout ViewerWindow::comparisonLayout(const QRectF &aRect) const
{
    Comparison::Layout layout = m_comparison.layout(aRect, orientedSecondSize(), deviceSize());
    // Whole device pixels, as A's: equal sizes land texel on texel.
    layout.b.moveTopLeft(QPointF(std::round(layout.b.left()), std::round(layout.b.top())));
    return layout;
}

void ViewerWindow::placeComparison(Renderer::Frame *frame)
{
    if (m_comparison.on())
        frame->overlayRects[Renderer::ComparisonLayer] = comparisonLabelsRect();
    if (!secondShown() || frame->imageRect.isEmpty())
        return;
    const Comparison::Layout layout = comparisonLayout(frame->imageRect);
    const double dpr = devicePixelRatio();
    fillSecondStage(frame);
    frame->secondRect = layout.b;
    frame->firstClip = layout.clipA;
    frame->secondClip = layout.clipB;
    frame->difference = layout.difference;
    // B's own zoom: without interpolation from 200 %, or at exactly 100 % (D-P09); never an SVG's.
    const double bScale = layout.b.width() / orientedSecondSize().width();
    frame->secondNearest = !m_second.vector && (bScale >= 2.0 || std::abs(bScale - 1.0) < 1e-6);
    if (m_settings.checkerboard && m_second.hasAlpha) { // cells of 8 logical pixels, as A's
        const double cell = 8.0 * dpr;
        frame->secondCheckerCells[0] = float(m_second.width * bScale / cell);
        frame->secondCheckerCells[1] = float(m_second.height * bScale / cell);
    }
    // The wipe's divider over the two images with its handle at its middle; side by side, a line where the
    // halves meet; each as tall as the images, side by side's never shorter than it was drawn for this
    // pair in this window, so that zooming out shrinks the images alone (the owner, D-165). Held where
    // the images settle, not where they glide (D-114).
    const double divider = layout.dividerX >= 0.0 ? layout.dividerX : layout.border;
    QRectF span = layout.dividerSpan;
    if (layout.border >= 0.0) {
        const QSizeF window = deviceSize();
        const QString key = m_image.path + QLatin1Char('\n') + m_second.path + QLatin1Char('\n')
                            + QString::number(window.width()) + QLatin1Char('x') + QString::number(window.height());
        span = m_comparison.holdLine(comparisonLayout(imageRect()).dividerSpan, key);
    }
    if (divider >= 0.0) {
        frame->dividerX = divider;
        frame->dividerWidth = float(std::round(2.0 * dpr));
        frame->dividerGrey = float(activeTheme().valueGrey) / 255.0f; // the panels' text grey (D-49)
        frame->dividerOpacity = float(m_settings.textOpacity) / 100.0f;
        frame->dividerLine = float(std::max(1.0, std::round(dpr)));
        frame->dividerHandle = layout.dividerX >= 0.0 ? float(std::round(kHandleRadius * dpr)) : 0.0f;
        frame->dividerTop = float(span.top());
        frame->dividerBottom = float(span.bottom());
        frame->dividerHandleY = float(std::round(span.center().y()));
    }
    // The color picker's loupe reads the image whose side holds the pointer, beyond its edge too, as A's
    // alone (placePicker(), D-140); where neither shows, nothing: never the image hidden there.
    if (m_pickerOn && m_pointerIn) {
        const char side = Comparison::sideAt(layout, m_pointer * dpr);
        if (side == 'B') {
            Renderer::Frame b = *frame;
            b.imageRect = layout.b;
            const QPointF uv = Renderer::textureCoordinates(b, m_pointer * dpr);
            frame->loupeOnSecond = true;
            frame->loupeTexel = QPoint(int(std::floor(uv.x() * m_second.width)), int(std::floor(uv.y() * m_second.height)));
        } else if (side == 0) {
            frame->loupeTexel = QPoint(-1000000, -1000000); // as away from the window: the checks alone
        }
    }
}

void ViewerWindow::fillSecondStage(Renderer::Frame *frame) const
{
    // What the output stage needs of B: the brighter of the two sets the EETF's source (D-140).
    if (!secondShown())
        return;
    frame->second = true;
    frame->secondContentPeak = m_second.maxComponent;
    frame->secondContentLuminancePeak = m_second.maxLuminance;
    frame->secondAbsoluteLuminance = m_second.colour.isAbsolute();
}

QRectF ViewerWindow::comparisonLabelsRect() const
{
    if (!m_comparison.on() || m_comparisonLabelsSize.isEmpty())
        return {};
    // Across the window's top, below the toolbar; below the information bar where it is shown over them.
    const double dpr = devicePixelRatio();
    const double margin = kComponentSpacing * dpr;
    double top = std::round((kComponentSpacing + mainToolbarReserve()) * dpr);
    if (const QRectF bar = infoBarRect(); !bar.isEmpty())
        top = std::max(top, bar.bottom() + margin);
    return QRectF(QPointF(std::round(margin), top), QSizeF(m_comparisonLabelsSize));
}

void ViewerWindow::updateComparisonLabels()
{
    if (!m_rendererReady)
        return;
    const QLocale locale;
    const QString dot = QStringLiteral(" · ");
    // "A · name" and "B · name" at the window's top corners, where each shows (A at the left unless
    // swapped); toggling, the one on screen alone, how to flip them told by the toggle's hint instead
    // (the owner, D-145); the difference's legend under the left one.
    QString left, right;
    const bool comparing = m_comparison.on() && !m_image.path.isEmpty();
    if (comparing) {
        const QString a = QStringLiteral("A") + dot + displayFileName(QFileInfo(m_image.path).fileName());
        // The B on screen: a reference's moved by the arrows is named once it shows, as A (D-142).
        const QString bPath = comparingReference() && !m_second.path.isEmpty() ? m_second.path : secondPathFor(m_image.path);
        QString b = QStringLiteral("B");
        if (!secondKnown())
            ; // its folder still being listed
        else if (bPath.isEmpty())
            //: The A/B comparison's label when the image open (A) has no image B of its name.
            b += dot + tr("no image with this name");
        else
            b += dot + displayFileName(QFileInfo(bPath).fileName());
        if (m_second.path == bPath && !bPath.isEmpty() && !m_second.error.isEmpty())
            b += dot + m_second.error;
        const bool swapped = m_comparison.swapped();
        if (m_comparison.mode() == Comparison::Mode::Toggle) {
            left = m_comparison.showsSecond() ? b : a;
        } else {
            left = swapped && m_comparison.mode() != Comparison::Mode::Difference ? b : a;
            right = swapped && m_comparison.mode() != Comparison::Mode::Difference ? a : b;
        }
    }
    const bool legend = comparing && m_comparison.mode() == Comparison::Mode::Difference;
    const qreal dpr = devicePixelRatio();
    const QFont font = QGuiApplication::font();
    const QString key = left.isEmpty() ? QString()
                                       : QStringList{left, right, legend ? QStringLiteral("legend") : QString()}.join(QChar(0x1f))
                                             + QStringLiteral("|%1|%2|%3|%4|%5|%6|%7|%8")
                                                   .arg(int(activeTheme().scheme)) // the theme's colours (D-164)
                                                   .arg(m_settings.backgroundOpacity)
                                                   .arg(m_settings.textOpacity)
                                                   .arg(m_settings.overlayOutline)
                                                   .arg(width())
                                                   .arg(dpr)
                                                   .arg(int(QGuiApplication::layoutDirection()))
                                                   .arg(font.key());
    if (key == m_comparisonLabelsKey)
        return;
    m_comparisonLabelsKey = key;
    if (!key.isEmpty())
        qCInfo(lcComparison).noquote() << "labels:" << left << "|" << right << (legend ? "| legend" : "");
    if (key.isEmpty()) {
        m_comparisonLabelsSize = {};
        m_renderer.setOverlay(Renderer::ComparisonLayer, QImage());
        requestUpdate();
        return;
    }

    const QFontMetricsF metrics(font);
    const double rowHeight = std::ceil(metrics.height() + 2 * kLabelPaddingY);
    const double span = std::max(120.0, width() - 2.0 * kComponentSpacing); // the layer: the window's width
    const double room = std::max(60.0, (span - kComponentSpacing) / (right.isEmpty() ? 1.0 : 2.0) - 2 * kLabelPaddingX);
    const auto fitted = [&](const QString &text) { return isolated(metrics.elidedText(text, Qt::ElideMiddle, room)); };
    left = fitted(left);
    if (!right.isEmpty())
        right = fitted(right);

    // The legend: "ΔE_ITP" (ITU-R BT.2124's name, D-59) and each band's colour with its lower end.
    QStringList captions = {locale.toString(0), QStringLiteral("< ") + locale.toString(1)};
    for (std::size_t i = 0; i < Comparison::kBandEdges.size(); ++i)
        captions << locale.toString(Comparison::kBandEdges[i], 'f', 0)
                        + (i + 1 == Comparison::kBandEdges.size() ? QStringLiteral("+") : QString());
    const QString title = QStringLiteral("ΔE") + QChar(0x2009) + QStringLiteral("ITP");
    double legendWidth = 0.0;
    if (legend) {
        legendWidth = 2 * kLabelPaddingX + metrics.horizontalAdvance(title);
        for (const QString &caption : std::as_const(captions))
            legendWidth += kLegendGap + kSwatch + 4.0 + metrics.horizontalAdvance(caption);
        legendWidth = std::ceil(legendWidth);
    }
    const double height = rowHeight + (legend ? kComponentSpacing + rowHeight : 0.0);

    QImage image = overlayCanvas(QSizeF(span, height), dpr);
    QPainter painter(&image);
    painter.setRenderHint(QPainter::Antialiasing);
    painter.setFont(font);
    const QColor ink = m_settings.panelText(activeTheme().valueGrey);
    const auto panel = [&](const QRectF &rect) {
        painter.setPen(Qt::NoPen);
        painter.setBrush(m_settings.panelBackground(activeTheme()));
        painter.drawRoundedRect(rect, kPanelRadius, kPanelRadius);
    };
    const auto label = [&](const QString &text, bool atRight) {
        const double w = std::ceil(metrics.horizontalAdvance(text) + 2 * kLabelPaddingX);
        const QRectF rect(atRight ? span - w : 0.0, 0.0, w, rowHeight);
        panel(rect);
        drawPanelText(painter, rect.adjusted(kLabelPaddingX, kLabelPaddingY, -kLabelPaddingX, -kLabelPaddingY),
                      Qt::AlignCenter, text, ink, m_settings.overlayOutline);
    };
    label(left, false);
    if (!right.isEmpty())
        label(right, true);
    if (legend) {
        const QRectF rect(0.0, rowHeight + kComponentSpacing, std::min(legendWidth, span), rowHeight);
        panel(rect);
        double x = rect.left() + kLabelPaddingX;
        const QRectF line(x, rect.top() + kLabelPaddingY, rect.width(), metrics.height());
        drawPanelText(painter, QRectF(x, line.top(), metrics.horizontalAdvance(title) + 1.0, line.height()),
                      Qt::AlignLeft | Qt::AlignVCenter, title, ink, m_settings.overlayOutline);
        x += metrics.horizontalAdvance(title);
        for (int band = 0; band < Comparison::kBands; ++band) {
            x += kLegendGap;
            const std::array<float, 3> c = Comparison::bandColour(band);
            painter.setPen(QPen(QColor(0, 0, 0, 160), 1.0));
            painter.setBrush(QColor::fromRgbF(c[0], c[1], c[2]));
            painter.drawRect(QRectF(x, line.center().y() - kSwatch / 2.0, kSwatch, kSwatch));
            x += kSwatch + 4.0;
            const QString &caption = captions.at(band);
            drawPanelText(painter, QRectF(x, line.top(), metrics.horizontalAdvance(caption) + 1.0, line.height()),
                          Qt::AlignLeft | Qt::AlignVCenter, caption, ink, m_settings.overlayOutline);
            x += metrics.horizontalAdvance(caption);
        }
    }
    painter.end();
    m_comparisonLabelsSize = image.size();
    m_renderer.setOverlay(Renderer::ComparisonLayer, image);
    requestUpdate();
}

bool ViewerWindow::overDivider(const QPointF &position) const
{
    if (!secondShown() || m_comparison.mode() != Comparison::Mode::Wipe || !m_pointerIn)
        return false;
    // Its line, as tall as the images (D-165), and its handle at the line's middle, as placeComparison().
    const Comparison::Layout layout = comparisonLayout(imageRect());
    if (layout.dividerX < 0.0)
        return false;
    const double dpr = devicePixelRatio(), x = layout.dividerX / dpr;
    const double top = layout.dividerSpan.top() / dpr, bottom = layout.dividerSpan.bottom() / dpr;
    const QPointF handle(x, std::round(layout.dividerSpan.center().y()) / dpr);
    const QPointF d = position - handle;
    return (std::abs(position.x() - x) <= kDividerReach && position.y() >= top - kDividerReach
            && position.y() <= bottom + kDividerReach)
           || std::hypot(d.x(), d.y()) <= kHandleRadius + kDividerReach;
}

bool ViewerWindow::pressDivider(const QPointF &position)
{
    if (!overDivider(position))
        return false;
    m_dividerDrag = true;
    updateCursor();
    return true;
}

bool ViewerWindow::dragDivider(const QPointF &position)
{
    if (!m_dividerDrag)
        return false;
    // Across the two images alone (D-165): 0 at the left end of its reach, 1 at its right.
    const QRectF span = comparisonLayout(imageRect()).dividerSpan;
    if (span.width() > 0.0)
        m_comparison.setDivider((position.x() * devicePixelRatio() - span.left()) / span.width());
    requestUpdate();
    return true;
}

bool ViewerWindow::releaseDivider()
{
    if (!std::exchange(m_dividerDrag, false))
        return false;
    qCInfo(lcComparison) << "divider" << m_comparison.divider();
    updateCursor();
    followPointerImage(); // the side under the pointer, now the divider stays (D-160)
    return true;
}

bool ViewerWindow::flipsOnClick(const QPointF &position) const
{
    // Toggling, a click on the image shows the other, as Shift+A, and a drag still pans (the owner, D-143);
    // A's place, whichever shows (B inside it), so a missing B can be flipped back. Never while picking.
    return m_comparison.on() && m_comparison.mode() == Comparison::Mode::Toggle && !m_image.path.isEmpty()
           && !m_pickerOn && imageRect().contains(position * devicePixelRatio());
}

int ViewerWindow::comparedImageAt(const QPointF &position, bool side) const
{
    if (!secondShown())
        return -1; // A alone, as without the comparison
    const Comparison::Layout layout = comparisonLayout(imageRect());
    const QPointF p = position * devicePixelRatio();
    return side ? Comparison::sideAt(layout, p) : Comparison::imageAt(layout, p);
}

QPointF ViewerWindow::comparisonViewPoint(const QPointF &devicePos) const
{
    // Side by side, a point of B's half stands for the same point of A's: the wheel zooms both about it.
    if (!m_comparison.on() || m_comparison.mode() != Comparison::Mode::SideBySide)
        return devicePos;
    const Comparison::Layout layout = m_comparison.layout(QRectF(), QSizeF(), deviceSize());
    if (!layout.clipB.contains(devicePos))
        return devicePos;
    return devicePos + QPointF(layout.clipA.left() - layout.clipB.left(), 0.0);
}

bool ViewerWindow::pickCompared(const QPointF &position)
{
    // While comparing, a click picks the image shown under it: B, or nothing where neither shows; A
    // through pickAt() as before.
    if (!secondShown())
        return false;
    const Comparison::Layout layout = comparisonLayout(imageRect());
    const char under = Comparison::imageAt(layout, position * devicePixelRatio());
    if (under == 'A')
        return false;
    if (under != 'B')
        return true;
    if (!m_second.pixels)
        return true; // being decoded again for the picker (keepSecondPixels())
    Renderer::Frame frame;
    frame.imageRect = layout.b;
    frame.quarterTurns = m_quarterTurns;
    frame.mirrored = m_mirrored;
    const QPointF uv = Renderer::textureCoordinates(frame, position * devicePixelRatio());
    if (!(uv.x() >= 0.0 && uv.y() >= 0.0 && uv.x() < 1.0 && uv.y() < 1.0))
        return true;
    const QPoint texel(std::min(int(uv.x() * m_second.width), m_second.width - 1),
                       std::min(int(uv.y() * m_second.height), m_second.height - 1));
    const std::size_t count = std::size_t(m_second.width) * std::size_t(m_second.height);
    if (m_second.pixels->size() < count * 4)
        return true;
    const qfloat16 *p =
        m_second.pixels->data() + (std::size_t(texel.y()) * std::size_t(m_second.width) + std::size_t(texel.x())) * 4;
    ColorPicker::Sample sample;
    sample.alpha = float(p[3]);
    for (int c = 0; c < 3; ++c)
        sample.rgb[c] = sample.alpha > 0.0f ? float(p[c]) / sample.alpha : 0.0f;
    const double scale = m_second.vector && m_second.documentScale > 0.0 ? 1.0 / m_second.documentScale : 0.0;
    sample.position = ColorPicker::filePixel(texel, QSize(m_second.width, m_second.height),
                                             QSize(m_second.sourceWidth, m_second.sourceHeight), scale);
    // As pickerSource(), for B: its first frame is the one shown (D-140 (2e)).
    ColorPicker::Source source;
    source.colour = m_second.colour;
    source.cmyk = m_second.sourceCmyk;
    source.gray = m_second.sourceGray;
    source.isFloat = m_second.sourceFloat;
    source.bits = m_second.sourceBits;
    source.hasAlpha = m_second.hasAlpha;
    source.hdr = m_second.colour.isHdr() || m_second.maxComponent > 1.0f;
    source.firstFrame = true;
    m_picker.pick(sample, source, QLocale());
    m_pickPath = m_second.path;
    QStringList values;
    for (const ColorPicker::Row &row : m_picker.rows())
        values << row.label + QLatin1Char('=') + row.copy;
    qCInfo(lcComparison).noquote() << "picked B" << QFileInfo(m_second.path).fileName() << values.join(QStringLiteral("; "));
    fillFileValue();
    updateOverlay();
    return true;
}

void ViewerWindow::keepSecondPixels()
{
    // As A's (togglePicker()): the window keeps B's pixels while the picker is on (showSecond()), the
    // cache's copy, or B decoded again when the cache holds none (A and B over its budget).
    if (m_second.width <= 0 || !m_second.error.isEmpty() || m_second.pixels)
        return;
    const std::optional<Image> kept = m_cache.find(m_second.path, m_secondLimit);
    if (kept && kept->pixels && kept->width == m_second.width && kept->height == m_second.height) {
        m_second.pixels = kept->pixels;
    } else {
        m_secondStale = true;
        scheduleWork();
    }
}

void ViewerWindow::followPointerImage()
{
    // The information panel and the waveform (D-169) describe the image under the pointer (D-140), the image
    // on its side beside it (toggling, the one shown): drawn again when it changes under the pointer that
    // moves. A click, a key or a menu that changes it draws them again, which asks again (updateOverlay(),
    // D-160).
    const bool second = panelShowsSecond();
    if (second == m_panelSecond)
        return;
    m_panelSecond = second;
    if (m_settings.showInfo || m_settings.showWaveform)
        updateOverlay();
}

bool ViewerWindow::panelShowsSecond() const
{
    return m_pointerIn && comparedImageAt(m_pointer, true) == 'B';
}

qsizetype ViewerWindow::secondPosition() const
{
    // B's place among its folder's images as last listed (D-142), as A's in the information bar (D-58):
    // a reference's, the B chosen (found by its name as listed); a batch's, the B that follows A by name.
    if (m_second.path.isEmpty() || !secondKnown())
        return -1;
    if (!m_comparison.pairing().follows)
        return m_second.path == m_comparison.chosen() ? m_secondIndex : -1;
    return m_secondFiles.indexOf(m_second.path);
}

bool ViewerWindow::updateToggleHint()
{
    // In the place of the error, which shows only without an image on screen (reportOpenFailure()): the
    // panels' look, how to flip A and B, and under it "Don't show again" with a check box of ours (D-86).
    if (!m_toggleHint || !m_error.isEmpty() || !m_comparison.on() || m_comparison.mode() != Comparison::Mode::Toggle
        || m_image.width <= 0) {
        m_toggleHintCheck = {};
        return false;
    }
    // The key the user gave Swap A and B, which flips them while toggling; none, the click alone.
    const QString key = shortcutText(Command::SwapComparison);
    const QString text = key.isEmpty()
                             //: The A/B comparison's hint when Toggle A/B starts, the command having no key.
                             ? tr("Mouse click to toggle between images A and B.")
                             //: The A/B comparison's hint when Toggle A/B starts. %1 is a key, as in "Shift+A".
                             : tr("Mouse click or %1 to toggle between images A and B.").arg(key);
    //: Under the A/B comparison's hint: ticked, the hint is not shown again (Settings → General turns it on again).
    const QString check = tr("Don't show again");
    const qreal dpr = devicePixelRatio();
    const QFont font = QGuiApplication::font();
    const QString cacheKey = QStringLiteral("toggle hint|%1|%2|%3|%4|%5|%6|%7|%8|%9|")
                                 .arg(int(activeTheme().scheme)) // the theme's colours (D-164)
                                 .arg(width())
                                 .arg(dpr)
                                 .arg(m_settings.backgroundOpacity)
                                 .arg(m_settings.textOpacity)
                                 .arg(m_settings.overlayOutline)
                                 .arg(int(QGuiApplication::layoutDirection()))
                                 .arg(font.key())
                                 .arg(m_toggleHintTicked)
                             + text + QLatin1Char('|') + check;
    if (cacheKey == m_messageKey)
        return true;
    m_messageKey = cacheKey;

    const QFontMetricsF metrics(font);
    const int flags = Qt::AlignHCenter | Qt::AlignTop | Qt::TextWordWrap;
    const double maxText = std::max(120.0, std::min(560.0, width() - 2 * kComponentSpacing - 2 * kHintPadding));
    const QSizeF textSize = metrics.boundingRect(QRectF(0, 0, maxText, 1e6), flags, text).size();
    const double box = std::round(metrics.ascent()); // the check box: the text's height
    const QString label = metrics.elidedText(check, Qt::ElideRight, maxText - box - kHintBoxGap);
    const double rowWidth = std::ceil(box + kHintBoxGap + metrics.horizontalAdvance(label));
    const double rowHeight = std::ceil(std::max(box, metrics.height()));
    const double inner = std::ceil(std::max(textSize.width(), rowWidth));
    const QSizeF logical(inner + 2 * kHintPadding,
                         std::ceil(textSize.height()) + kHintRowGap + rowHeight + 2 * kHintPadding);

    QImage image = overlayCanvas(logical, dpr);
    QPainter painter(&image);
    painter.setRenderHint(QPainter::Antialiasing);
    painter.setLayoutDirection(QGuiApplication::layoutDirection());
    painter.setPen(Qt::NoPen);
    painter.setBrush(m_settings.panelBackground(activeTheme()));
    painter.drawRoundedRect(QRectF(QPointF(), logical), kPanelRadius, kPanelRadius);
    painter.setFont(font);
    const QColor ink = m_settings.panelText(activeTheme().valueGrey);
    drawPanelText(painter, QRectF(kHintPadding, kHintPadding, inner, std::ceil(textSize.height())), flags, text, ink,
                  m_settings.overlayOutline);
    // The check box and its label centred under the text; right to left, the box at the right.
    const bool rtl = QGuiApplication::layoutDirection() == Qt::RightToLeft;
    const QRectF row((logical.width() - rowWidth) / 2.0, kHintPadding + std::ceil(textSize.height()) + kHintRowGap,
                     rowWidth, rowHeight);
    const QRectF boxRect(rtl ? row.right() - box : row.left(), row.top() + (rowHeight - box) / 2.0, box, box);
    const QRectF labelRect(rtl ? row.left() : boxRect.right() + kHintBoxGap, row.top(), rowWidth - box - kHintBoxGap,
                           rowHeight);
    painter.setBrush(Qt::NoBrush);
    painter.setPen(QPen(ink, 1.5));
    painter.drawRoundedRect(boxRect.adjusted(0.75, 0.75, -0.75, -0.75), 3.0, 3.0);
    if (m_toggleHintTicked) {
        QPainterPath tick;
        tick.moveTo(boxRect.left() + 0.24 * box, boxRect.top() + 0.52 * box);
        tick.lineTo(boxRect.left() + 0.43 * box, boxRect.top() + 0.72 * box);
        tick.lineTo(boxRect.left() + 0.78 * box, boxRect.top() + 0.30 * box);
        painter.setPen(QPen(ink, 2.0, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
        painter.drawPath(tick);
    }
    // Qt::AlignLeft is the leading edge: right to left, the label's right, beside the box.
    drawPanelText(painter, labelRect, Qt::AlignLeft | Qt::AlignVCenter, label, ink, m_settings.overlayOutline);
    painter.end();
    // A press anywhere on the row ticks it, as on a check box's label; 4 px around it too.
    m_toggleHintCheck = QRectF(row.adjusted(-4.0, -4.0, 4.0, 4.0).topLeft() * dpr, (row.size() + QSizeF(8.0, 8.0)) * dpr);
    m_messageSize = image.size();
    m_renderer.setOverlay(Renderer::MessageLayer, image);
    const QRectF place = messageRect();
    const QRectF checkPlace = m_toggleHintCheck.translated(place.topLeft());
    qCInfo(lcComparison).noquote() << QStringLiteral("toggle hint drawn: %1 | check at %2,%3 %4x%5")
                                          .arg(text)
                                          .arg(checkPlace.center().x() / dpr, 0, 'f', 0)
                                          .arg(checkPlace.center().y() / dpr, 0, 'f', 0)
                                          .arg(checkPlace.width() / dpr, 0, 'f', 0)
                                          .arg(checkPlace.height() / dpr, 0, 'f', 0);
    return true;
}

QRectF ViewerWindow::toggleHintRect() const
{
    return m_toggleHintCheck.isEmpty() ? QRectF() : messageRect();
}

bool ViewerWindow::overToggleHintCheck(const QPointF &position) const
{
    const QRectF hint = toggleHintRect();
    return !hint.isEmpty() && m_toggleHintCheck.translated(hint.topLeft()).contains(position * devicePixelRatio());
}
