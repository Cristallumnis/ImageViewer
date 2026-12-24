#include "convert.h"

#include <cmath>

namespace {

// Expands native samples of pixels [begin, end) into straight-alpha RGBA floats.
template <typename T>
void expandAs(const Decoded &dec, std::size_t begin, std::size_t end, float *dst)
{
    const std::size_t stride = std::size_t(dec.channels) * sizeof(T);
    const unsigned char *src = dec.data.get() + begin * stride;
    for (std::size_t i = begin; i < end; ++i, src += stride, dst += 4) {
        if (dec.gray) {
            dst[0] = dst[1] = dst[2] = readSample<T>(src);
        } else {
            dst[0] = readSample<T>(src);
            dst[1] = readSample<T>(src + sizeof(T));
            dst[2] = readSample<T>(src + 2 * sizeof(T));
        }
        const float a = dec.alphaIndex >= 0 ? readSample<T>(src + std::size_t(dec.alphaIndex) * sizeof(T)) : 1.0f;
        dst[3] = a;
        if (dec.associatedAlpha && a > 0.0f) // back to straight colour before any transfer function
            for (int c = 0; c < 3; ++c)
                dst[c] /= a;
    }
}

// Ink of pixels [begin, end) of a CMYK source, as Converter::applyCmyk() takes it: C, M, Y and K in
// percent, then straight alpha.
template <typename T>
void expandCmykAs(const Decoded &dec, std::size_t begin, std::size_t end, float *dst)
{
    const std::size_t stride = std::size_t(dec.channels) * sizeof(T);
    const unsigned char *src = dec.data.get() + begin * stride;
    for (std::size_t i = begin; i < end; ++i, src += stride, dst += 5) {
        for (int c = 0; c < 4; ++c) {
            const float v = std::clamp(readSample<T>(src + std::size_t(c) * sizeof(T)), 0.0f, 1.0f);
            dst[c] = 100.0f * (dec.inkInverted ? 1.0f - v : v);
        }
        dst[4] = dec.alphaIndex >= 0 ? readSample<T>(src + std::size_t(dec.alphaIndex) * sizeof(T)) : 1.0f;
    }
}

void expandCmyk(const Decoded &dec, std::size_t begin, std::size_t end, float *dst)
{
    switch (dec.sample) {
    case Decoded::Sample::U8: expandCmykAs<quint8>(dec, begin, end, dst); break;
    case Decoded::Sample::U16: expandCmykAs<quint16>(dec, begin, end, dst); break;
    case Decoded::Sample::F16: expandCmykAs<qfloat16>(dec, begin, end, dst); break;
    case Decoded::Sample::F32: expandCmykAs<float>(dec, begin, end, dst); break;
    }
}

void expand(const Decoded &dec, std::size_t begin, std::size_t end, float *dst)
{
    switch (dec.sample) {
    case Decoded::Sample::U8: expandAs<quint8>(dec, begin, end, dst); break;
    case Decoded::Sample::U16: expandAs<quint16>(dec, begin, end, dst); break;
    case Decoded::Sample::F16: expandAs<qfloat16>(dec, begin, end, dst); break;
    case Decoded::Sample::F32: expandAs<float>(dec, begin, end, dst); break;
    }
}

// Rotates/mirrors a half-float RGBA buffer according to an EXIF orientation (2..8).
// Works in 64x64 tiles so that the transposing orientations stay cache friendly.
std::vector<qfloat16> orient(const std::vector<qfloat16> &src, int &w, int &h, int o)
{
    const int sw = w, sh = h;
    const bool swap = o >= 5;
    const int ow = swap ? sh : sw, oh = swap ? sw : sh;
    constexpr int kTile = 64;
    std::vector<qfloat16> out(src.size());
    forEachRange(std::size_t((oh + kTile - 1) / kTile), 1, [&](const Range &tileRows) {
        const int y0 = int(tileRows.begin) * kTile, y1 = std::min(oh, y0 + kTile);
        for (int x0 = 0; x0 < ow; x0 += kTile) {
            const int x1 = std::min(ow, x0 + kTile);
            for (int oy = y0; oy < y1; ++oy) {
                for (int ox = x0; ox < x1; ++ox) {
                    int sx = ox, sy = oy;
                    switch (o) {
                    case 2: sx = sw - 1 - ox; break;
                    case 3: sx = sw - 1 - ox; sy = sh - 1 - oy; break;
                    case 4: sy = sh - 1 - oy; break;
                    case 5: sx = oy; sy = ox; break;
                    case 6: sx = oy; sy = sh - 1 - ox; break;
                    case 7: sx = sw - 1 - oy; sy = sh - 1 - ox; break;
                    case 8: sx = sw - 1 - oy; sy = ox; break;
                    }
                    std::memcpy(&out[(std::size_t(oy) * ow + ox) * 4], &src[(std::size_t(sy) * sw + sx) * 4],
                                4 * sizeof(qfloat16));
                }
            }
        }
    });
    w = ow;
    h = oh;
    return out;
}

// Box-filters a premultiplied linear half-float buffer by an integer factor (every gallery
// thumbnail, and an image over the GPU's texture limit). Row by row: each source row is turned
// into floats at once (Qt's vectorized conversion), each box's part of it summed in float over
// at most kBlock pixels, so that the error stays far below a half float's precision whatever
// the factor, and those sums gathered in double; the last column and row of boxes may be
// narrower, each divided by its own area.
std::vector<qfloat16> downscale(const std::vector<qfloat16> &src, int &w, int &h, int factor)
{
    constexpr int kBlock = 256;
    const int sw = w, sh = h;
    const int ow = (sw + factor - 1) / factor, oh = (sh + factor - 1) / factor;
    std::vector<qfloat16> out(std::size_t(ow) * oh * 4);
    forEachRange(std::size_t(oh), 16, [&](const Range &rows) {
        std::vector<float> line(std::size_t(sw) * 4);
        std::vector<double> sums(std::size_t(ow) * 4);
        for (int oy = int(rows.begin); oy < int(rows.end); ++oy) {
            std::fill(sums.begin(), sums.end(), 0.0);
            const int y0 = oy * factor, y1 = std::min(sh, y0 + factor);
            for (int y = y0; y < y1; ++y) {
                qFloatFromFloat16(line.data(), src.data() + std::size_t(y) * sw * 4, qsizetype(sw) * 4);
                for (int ox = 0; ox < ow; ++ox) {
                    const int x1 = std::min(sw, (ox + 1) * factor);
                    for (int x = ox * factor; x < x1; x += kBlock) {
                        float s[4] = {0, 0, 0, 0};
                        const float *p = line.data() + std::size_t(x) * 4;
                        for (const float *end = line.data() + std::size_t(std::min(x1, x + kBlock)) * 4; p < end; p += 4)
                            for (int c = 0; c < 4; ++c)
                                s[c] += p[c];
                        for (int c = 0; c < 4; ++c)
                            sums[std::size_t(ox) * 4 + c] += s[c];
                    }
                }
            }
            for (int ox = 0; ox < ow; ++ox) {
                const double area = double(y1 - y0) * (std::min(sw, (ox + 1) * factor) - ox * factor);
                for (int c = 0; c < 4; ++c)
                    out[(std::size_t(oy) * ow + ox) * 4 + c] = qfloat16(float(sums[std::size_t(ox) * 4 + c] / area));
            }
        }
    });
    w = ow;
    h = oh;
    return out;
}

} // namespace

Converted convertFrame(Decoded &dec, const color::Converter &converter, int factor, const HistogramCounter *counter)
{
    Converted out;
    const std::size_t pixelCount = std::size_t(dec.width) * dec.height;
    std::vector<qfloat16> pixels(pixelCount * 4);
    // The waveform (D-169) wherever the histogram is counted, of the colours as the screen gets them.
    std::unique_ptr<WaveformCounter> waves = counter ? std::make_unique<WaveformCounter>(dec.width, dec.height) : nullptr;
    std::vector<Range> ranges;
    forEachRange(pixelCount, std::size_t(1) << 15, [&](Range &range) {
        const std::size_t n = range.end - range.begin;
        const std::unique_ptr<float[]> rgba(new float[n * 4]); // not zero-filled: expand() writes every value
        if (counter)
            range.histogram = std::make_shared<Histogram>(counter->empty());
        if (dec.cmyk) {
            const std::unique_ptr<float[]> cmyka(new float[n * 5]);
            expandCmyk(dec, range.begin, range.end, cmyka.get());
            converter.applyCmyk(cmyka.get(), n, rgba.get());
        } else {
            expand(dec, range.begin, range.end, rgba.get());
            if (counter)
                counter->countSignal(rgba.get(), n, range.histogram.get());
            converter.apply(rgba.get(), n);
        }
        if (counter)
            counter->countLinear(rgba.get(), n, range.histogram.get());
        constexpr float kHalfMax = 65504.0f;
        float maxComponent = 0.0f, maxLuminance = 0.0f;
        for (std::size_t i = 0; i < n * 4; i += 4) {
            float *p = rgba.get() + i;
            const float a = std::isfinite(p[3]) ? std::clamp(p[3], 0.0f, 1.0f) : 1.0f;
            p[3] = a;
            for (int c = 0; c < 3; ++c)
                p[c] = std::isfinite(p[c]) ? std::clamp(p[c], -kHalfMax, kHalfMax) : 0.0f;
            if (a > 0.0f) { // invisible pixels do not drive tone mapping
                // What can reach the screen over a background: a·c + (1 − a)·min(c, 1). The
                // colour itself when opaque or within SDR; a nearly transparent pixel whose
                // straight colour is large (premultiplied 0.0005 at alpha 1e-4 is 5.0) does
                // not set the peak of the whole image.
                const auto visible = [a](float c) { return a * c + (1.0f - a) * std::min(c, 1.0f); };
                maxComponent = std::max({maxComponent, visible(p[0]), visible(p[1]), visible(p[2])});
                maxLuminance = std::max(maxLuminance, visible(color::luminance(p[0], p[1], p[2])));
            }
            for (int c = 0; c < 3; ++c)
                p[c] *= a;
        }
        if (waves)
            waves->count(range.begin, rgba.get(), n);
        qFloatToFloat16(pixels.data() + range.begin * 4, rgba.get(), qsizetype(n * 4));
        range.max = maxComponent;
        range.maxLuminance = maxLuminance;
    }, &ranges);
    for (const Range &r : ranges) {
        out.maxComponent = std::max(out.maxComponent, r.max);
        out.maxLuminance = std::max(out.maxLuminance, r.maxLuminance);
    }
    if (waves)
        out.waveform = std::make_shared<const Waveform>(waves->finish().oriented(dec.orientation));
    if (counter) {
        Histogram counted = counter->empty();
        for (const Range &r : ranges)
            counted.add(*r.histogram);
        out.histogram = std::make_shared<const Histogram>(std::move(counted));
    }
    dec.data.reset(); // release native samples early

    int w = dec.width, h = dec.height;
    if (dec.orientation >= 2 && dec.orientation <= 8)
        pixels = orient(pixels, w, h, dec.orientation);
    if (factor > 1)
        pixels = downscale(pixels, w, h, factor);
    out.pixels = std::move(pixels);
    out.width = w;
    out.height = h;
    return out;
}
