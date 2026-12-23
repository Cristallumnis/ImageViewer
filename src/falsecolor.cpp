#include "falsecolor.h"

#include <QFontMetricsF>
#include <QImage>
#include <QLinearGradient>
#include <QPainter>

#include <algorithm>
#include <cmath>

namespace {

// Linear BT.709 to each gamut's primaries, row-major: image.frag's own, to the same digits.
constexpr double kToDisplayP3[9] = {0.8224620, 0.1775380, 0.0,       0.0331942, 0.9668058, 0.0,
                                    0.0170826, 0.0723974, 0.9105199};
constexpr double kToBt2020[9] = {0.6274039, 0.3292830, 0.0433131, 0.0690973, 0.9195404, 0.0113623,
                                 0.0163914, 0.0880133, 0.8955953};

// The legend's measures, logical pixels.
constexpr double kBarHeight = 14.0;
constexpr double kBarGap = 2.0;        // between the zones and their bounds
constexpr double kRowGap = 6.0;        // before each row under them
constexpr double kSwatchWidth = 22.0;
constexpr double kSwatchHeight = 12.0;
constexpr double kColumnGap = 8.0;     // between a row's swatch and its label
constexpr double kValueGap = 14.0;     // between its label and its value

QColor colourOf(const std::array<float, 3> &c, float by = 1.0f)
{
    return QColor::fromRgbF(c[0] * by, c[1] * by, c[2] * by);
}

double rowHeight(const QFontMetricsF &metrics)
{
    return std::ceil(std::max(metrics.height(), kSwatchHeight));
}

// The stripes as the image shows them, device pixel by device pixel: `first` for `share` of the period, then
// `second`, along x + y (the peak's) or x - y (the gamut's).
QImage stripes(double devicePixelRatio, const QColor &first, const QColor &second, float share, bool sum)
{
    const QSize size = (QSizeF(kSwatchWidth, kSwatchHeight) * devicePixelRatio).toSize();
    const int period = std::max(2, int(std::lround(FalseColor::kStripePeriod * devicePixelRatio)));
    QImage image(size, QImage::Format_ARGB32_Premultiplied);
    for (int y = 0; y < size.height(); ++y)
        for (int x = 0; x < size.width(); ++x) {
            const int at = (((sum ? x + y : x - y) % period) + period) % period;
            image.setPixelColor(x, y, float(at) < share * float(period) ? first : second);
        }
    image.setDevicePixelRatio(devicePixelRatio);
    return image;
}

} // namespace

FalseColor::Zone FalseColor::zoneOf(float nits)
{
    if (nits > kBoundNits[2] * kTolerance)
        return Zone::Red;
    if (nits > kBoundNits[1] * kTolerance)
        return Zone::Orange;
    return nits > kBoundNits[0] * kTolerance ? Zone::Yellow : Zone::Sdr;
}

std::array<float, 3> FalseColor::zoneColour(Zone zone)
{
    // Darker from each zone to the next, so that they differ whatever the eye's colours (D-169).
    switch (zone) {
    case Zone::Yellow: return {1.0f, 214.0f / 255.0f, 10.0f / 255.0f};
    case Zone::Orange: return {1.0f, 138.0f / 255.0f, 0.0f};
    case Zone::Red: return {215.0f / 255.0f, 25.0f / 255.0f, 28.0f / 255.0f};
    case Zone::Sdr: break;
    }
    return {1.0f, 1.0f, 1.0f}; // its brightest grey
}

const color::Chromaticities &FalseColor::chromaticities(GamutTarget target)
{
    switch (target) {
    case GamutTarget::DisplayP3: return color::kDisplayP3;
    case GamutTarget::Bt2020: return color::kBt2020;
    case GamutTarget::Srgb: break;
    }
    return color::kBt709;
}

QString FalseColor::gamutName(GamutTarget target)
{
    switch (target) {
    case GamutTarget::DisplayP3: return QStringLiteral("Display P3");
    case GamutTarget::Bt2020: return QStringLiteral("BT.2020");
    case GamutTarget::Srgb: break;
    }
    return QStringLiteral("sRGB");
}

bool FalseColor::outsideGamut(const float rgb[3], GamutTarget target)
{
    float c[3] = {rgb[0], rgb[1], rgb[2]};
    if (target != GamutTarget::Srgb) {
        const double *m = target == GamutTarget::DisplayP3 ? kToDisplayP3 : kToBt2020;
        for (int i = 0; i < 3; ++i)
            c[i] = float(m[3 * i] * rgb[0] + m[3 * i + 1] * rgb[1] + m[3 * i + 2] * rgb[2]);
    }
    const float largest = std::max({c[0], c[1], c[2], 0.0f});
    return std::min({c[0], c[1], c[2]}) < -(kGamutTolerance * largest + kGamutFloor);
}

bool FalseColor::paint(const Checks &checks, const color::OutputStage &stage, float white, int x, int y,
                       const float texel[4], float rgb[3])
{
    const float alpha = texel[3];
    float straight[3];
    for (int c = 0; c < 3; ++c)
        straight[c] = alpha > 0.0f ? texel[c] / alpha : 0.0f;
    const auto positive = [&](int v) { // GLSL's mod(): never negative
        const float r = float(v) - checks.period * std::floor(float(v) / checks.period);
        return r;
    };
    std::array<float, 3> shown; // sRGB-encoded
    if (checks.gamutWarning && outsideGamut(straight, checks.target)
        && positive(x - y) < kGamutStripe * checks.period) {
        shown = kGamutColour;
    } else if (checks.falseColor) {
        const float luminance = color::luminance(straight[0], straight[1], straight[2]);
        const Zone zone = zoneOf(luminance * color::kSdrReferenceWhiteNits);
        if (zone == Zone::Sdr)
            shown.fill(color::linearToSrgb(std::clamp(luminance, 0.0f, 1.0f)));
        else
            shown = zoneColour(zone);
        // Above the display's peak, by the image's own scale: PQ content is absolute.
        if (luminance * stage.scale > stage.peak * kTolerance && positive(x + y + 1) < 0.5f * checks.period)
            for (float &v : shown)
                v *= kDarkStripe;
    } else {
        return false;
    }
    for (int c = 0; c < 3; ++c)
        rgb[c] = color::srgbToLinear(shown[std::size_t(c)]) * white * alpha + stage.background[c] * (1.0f - alpha);
    color::encodeOutput(stage.encoding, rgb);
    return true;
}

QSizeF FalseColor::legendSize(const Legend &legend, const QFont &font)
{
    const QFontMetricsF metrics(font);
    double width = 0.0, height = 0.0;
    if (legend.zones) {
        double widest = 0.0;
        for (std::size_t i = 0; i + 1 < legend.bounds.size(); ++i)
            widest = std::max(widest, metrics.horizontalAdvance(legend.bounds[i]));
        // Each zone as wide as a bound with room beside it, the last as its bound's half and the unit.
        const double zone = std::max(widest + kColumnGap, widest / 2.0 + kColumnGap + metrics.horizontalAdvance(legend.bounds.back()));
        width = std::ceil(4.0 * zone);
        height = kBarHeight + kBarGap + std::ceil(metrics.height());
    }
    for (const auto &[label, value] : {std::pair(legend.peak, legend.peakValue), std::pair(legend.gamut, legend.gamutValue)}) {
        if (label.isEmpty())
            continue;
        width = std::max(width, std::ceil(kSwatchWidth + kColumnGap + metrics.horizontalAdvance(label) + kValueGap
                                          + metrics.horizontalAdvance(value)));
        height += rowHeight(metrics) + (height > 0.0 ? kRowGap : 0.0);
    }
    return QSizeF(width, height);
}

void FalseColor::drawLegend(QPainter &painter, const QRectF &rect, const Legend &legend, const Look &look)
{
    painter.save();
    painter.setFont(look.font);
    const QFontMetricsF metrics(look.font);
    double y = rect.top();
    const auto outlined = [&](const QRectF &r) { // inside its edge, a device pixel wide
        const double line = 1.0 / look.devicePixelRatio;
        painter.setBrush(Qt::NoBrush);
        painter.setPen(QPen(look.edge, line));
        painter.drawRect(r.adjusted(line / 2, line / 2, -line / 2, -line / 2));
    };
    if (legend.zones) {
        // The zones side by side, dark to bright from left to right in every language, as the
        // histogram's axis; a bound under where two meet.
        const double zone = rect.width() / 4.0;
        for (int i = 0; i < 4; ++i) {
            const QRectF r(rect.left() + i * zone, y, zone, kBarHeight);
            painter.setPen(Qt::NoPen);
            if (i == 0) {
                QLinearGradient grey(r.topLeft(), r.topRight());
                grey.setColorAt(0.0, Qt::black);
                grey.setColorAt(1.0, Qt::white);
                painter.setBrush(grey);
            } else {
                painter.setBrush(colourOf(zoneColour(Zone(i))));
            }
            painter.drawRect(r);
            outlined(r);
        }
        y += kBarHeight + kBarGap;
        painter.setPen(look.ink);
        const double textHeight = std::ceil(metrics.height());
        for (std::size_t i = 0; i < legend.bounds.size(); ++i) {
            const double w = metrics.horizontalAdvance(legend.bounds[i]) + 1.0;
            const double at = i == 0 ? rect.left()
                              : i + 1 == legend.bounds.size() ? rect.right() - w
                                                              : rect.left() + double(i) * zone - w / 2.0;
            painter.drawText(QRectF(at, y, w, textHeight), Qt::AlignLeft | Qt::AlignVCenter | Qt::TextDontClip, legend.bounds[i]);
        }
        y += textHeight;
    }
    const auto row = [&](const QString &label, const QString &value, const QImage &swatch) {
        if (label.isEmpty())
            return;
        if (y > rect.top())
            y += kRowGap;
        const double h = rowHeight(metrics);
        const auto placed = [&](double x, double w) { // from the line's start, right to left mirrored
            return QRectF(look.rightToLeft ? rect.right() - x - w : rect.left() + x, y, w, h);
        };
        const double dpr = look.devicePixelRatio;
        QRectF box = placed(0.0, kSwatchWidth);
        box = QRectF(std::round(box.left() * dpr) / dpr, std::round((y + (h - kSwatchHeight) / 2.0) * dpr) / dpr,
                     kSwatchWidth, kSwatchHeight); // whole device pixels: its stripes as they are
        painter.drawImage(box.topLeft(), swatch);
        outlined(box);
        const double start = kSwatchWidth + kColumnGap;
        const double valueWidth = std::min(metrics.horizontalAdvance(value) + 1.0, rect.width() - start);
        const double room = std::max(0.0, rect.width() - start - kValueGap - valueWidth + 1.0);
        const int leading = (look.rightToLeft ? Qt::AlignRight : Qt::AlignLeft) | Qt::AlignVCenter | Qt::AlignAbsolute;
        const int trailing = (look.rightToLeft ? Qt::AlignLeft : Qt::AlignRight) | Qt::AlignVCenter | Qt::AlignAbsolute;
        painter.setPen(look.label);
        painter.drawText(placed(start, room), leading, metrics.elidedText(label, Qt::ElideRight, room));
        painter.setPen(look.ink);
        painter.drawText(placed(rect.width() - valueWidth, valueWidth), trailing, value);
        y += h;
    };
    const std::array<float, 3> orange = zoneColour(Zone::Orange);
    row(legend.peak, legend.peakValue,
        legend.peak.isEmpty() ? QImage() : stripes(look.devicePixelRatio, colourOf(orange, kDarkStripe), colourOf(orange), 0.5f, true));
    row(legend.gamut, legend.gamutValue,
        legend.gamut.isEmpty() ? QImage()
                               : stripes(look.devicePixelRatio, colourOf(kGamutColour), QColor(0x55, 0x55, 0x55), kGamutStripe, false));
    painter.restore();
}
