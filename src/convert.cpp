#include "convert.h"

#include <QRect>
#include <QScopeGuard>
#include <QSemaphore>
#include <QThread>
#include <QThreadPool>

#include <atomic>
#include <cmath>
#include <exception>
#include <mutex>
#include <optional>

#ifdef Q_OS_LINUX
#include <sys/resource.h> // setpriority()
#endif

namespace {

// A colour component a half float holds: not finite, none.
inline float displayable(float v)
{
    constexpr float kHalfMax = 65504.0f;
    return std::isfinite(v) ? std::clamp(v, -kHalfMax, kHalfMax) : 0.0f;
}

// The brightest component and luminance of pixels, for the tone mapping.
struct Peaks {
    float component = 0.0f;
    float luminance = 0.0f;
    // A pixel of straight colour. Invisible ones do not drive the tone mapping.
    void add(const float *p)
    {
        const float a = p[3];
        if (!(a > 0.0f))
            return;
        // What can reach the screen over a background: a·c + (1 − a)·min(c, 1). The colour itself when
        // opaque or within SDR; a nearly transparent pixel whose straight colour is large
        // (premultiplied 0.0005 at alpha 1e-4 is 5.0) does not set the peak of the whole image.
        const auto visible = [a](float c) { return a * c + (1.0f - a) * std::min(c, 1.0f); };
        component = std::max({component, visible(p[0]), visible(p[1]), visible(p[2])});
        luminance = std::max(luminance, visible(color::luminance(p[0], p[1], p[2])));
    }
};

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

// Pixels [range.begin, range.end) in linear scRGB premultiplied at `out`: their peaks into the range, and with a
// `counter` their histogram.
void finishRange(const HistogramCounter *counter, Range &range, float *out)
{
    const std::size_t n = range.end - range.begin;
    if (counter)
        counter->countLinear(out, n, range.histogram.get());
    Peaks peaks;
    for (std::size_t i = 0; i < n * 4; i += 4) {
        float *p = out + i;
        const float a = std::isfinite(p[3]) ? std::clamp(p[3], 0.0f, 1.0f) : 1.0f;
        p[3] = a;
        for (int c = 0; c < 3; ++c)
            p[c] = displayable(p[c]);
        peaks.add(p);
        for (int c = 0; c < 3; ++c)
            p[c] *= a;
    }
    range.max = peaks.component;
    range.maxLuminance = peaks.luminance;
}

// Pixels [range.begin, range.end) into linear scRGB, premultiplied, at `out`, and finishRange()'s. With `gain`,
// their other version at `alternate`, its own into `other`.
void convertRange(const Decoded &dec, const color::Converter &converter, const HistogramCounter *counter, Range &range,
                  float *out, const GainMapApplier *gain = nullptr, const HistogramCounter *alternateCounter = nullptr,
                  Range *other = nullptr, float *alternate = nullptr)
{
    const std::size_t n = range.end - range.begin;
    if (dec.cmyk) {
        const std::unique_ptr<float[]> cmyka(new float[n * 5]);
        expandCmyk(dec, range.begin, range.end, cmyka.get());
        converter.applyCmyk(cmyka.get(), n, out);
    } else {
        expand(dec, range.begin, range.end, out);
        if (counter)
            counter->countSignal(out, n, range.histogram.get());
        converter.apply(out, n);
    }
    if (gain) { // from the straight colours, in linear light
        gain->apply(range.begin, n, out, alternate);
        finishRange(alternateCounter, *other, alternate);
    }
    finishRange(counter, range, out);
}

// The boxes of a reduction along one side of the image as the file stores it: downscale()'s, which
// counts them on the oriented image, so from the other end where the orientation reverses that side
// (the last box of the oriented image, which may be narrower, is then the first here).
struct Boxes {
    Boxes(int length, int factor, bool reversed)
        : count((length + factor - 1) / factor), m_length(length), m_factor(factor),
          m_first(reversed && length % factor ? length % factor : factor)
    {
    }
    int at(int position) const { return position < m_first ? 0 : 1 + (position - m_first) / m_factor; }
    int begin(int box) const { return box > 0 ? m_first + (box - 1) * m_factor : 0; }
    int end(int box) const { return std::min(m_length, m_first + box * m_factor); }
    int size(int box) const { return end(box) - begin(box); }
    const int count;

private:
    const int m_length, m_factor, m_first;
};

// Pixels are summed in floats, at most this many, and those sums in doubles (as in downscale()).
constexpr int kSumBlock = 256;

// Adds to `sums` the linear light of `n` pixels of integer samples from `p` on, premultiplied, and their
// alpha: `codes` holds each channel's by the sample's code, `size` of them a channel.
template <typename T, bool Alpha>
void sumCodes(const Decoded &dec, const unsigned char *p, int n, const float *codes, std::size_t size, double *sums)
{
    const std::size_t stride = std::size_t(dec.channels) * sizeof(T), alphaAt = Alpha ? std::size_t(dec.alphaIndex) * sizeof(T) : 0;
    const std::size_t greenAt = dec.gray ? 0 : sizeof(T), blueAt = dec.gray ? 0 : 2 * sizeof(T);
    const float *red = codes, *green = codes + size, *blue = codes + 2 * size;
    const auto code = [](const unsigned char *at) {
        T v;
        std::memcpy(&v, at, sizeof v);
        return v;
    };
    while (n > 0) {
        const int block = std::min(n, kSumBlock);
        float r = 0.0f, g = 0.0f, b = 0.0f, alpha = 0.0f;
        for (int i = 0; i < block; ++i, p += stride) {
            if constexpr (Alpha) {
                const float a = readSample<T>(p + alphaAt);
                r += red[code(p)] * a;
                g += green[code(p + greenAt)] * a;
                b += blue[code(p + blueAt)] * a;
                alpha += a;
            } else {
                r += red[code(p)];
                g += green[code(p + greenAt)];
                b += blue[code(p + blueAt)];
            }
        }
        sums[0] += double(r);
        sums[1] += double(g);
        sums[2] += double(b);
        sums[3] += Alpha ? double(alpha) : double(block);
        n -= block;
    }
}

// The same for `n` pixels of straight-alpha RGBA floats: `codes` holds the linear light of 16-bit codes
// and is read between two of them, far closer than a half float tells apart; the curve itself outside [0, 1).
void sumSignals(const float *p, int n, const color::Converter &converter, const float *codes, double *sums)
{
    while (n > 0) {
        const int block = std::min(n, kSumBlock);
        float s[4] = {0.0f, 0.0f, 0.0f, 0.0f};
        for (int i = 0; i < block; ++i, p += 4) {
            const float a = std::isfinite(p[3]) ? std::clamp(p[3], 0.0f, 1.0f) : 1.0f;
            for (int c = 0; c < 3; ++c) {
                float v;
                if (p[c] >= 0.0f && p[c] < 1.0f) {
                    const float at = p[c] * 65535.0f;
                    const int code = std::min(int(at), 65534);
                    const float *between = codes + std::size_t(c) * 65536 + code;
                    v = between[0] + (between[1] - between[0]) * (at - float(code));
                } else {
                    v = displayable(converter.toLinear(c, p[c]));
                }
                s[c] += v * a;
            }
            s[3] += a;
        }
        for (int c = 0; c < 4; ++c)
            sums[c] += double(s[c]);
        n -= block;
    }
}

// ...and for pixels converted already (convertRange()).
void sumPixels(const float *p, int n, double *sums)
{
    while (n > 0) {
        const int block = std::min(n, kSumBlock);
        float s[4] = {0.0f, 0.0f, 0.0f, 0.0f};
        for (const float *end = p + std::size_t(block) * 4; p < end; p += 4)
            for (int c = 0; c < 4; ++c)
                s[c] += p[c];
        for (int c = 0; c < 4; ++c)
            sums[c] += double(s[c]);
        n -= block;
    }
}

// The threads that help the gallery's own with a thumbnail: one pool for all of them, at a low priority,
// so that several thumbnails at once ask for no more threads than one, and the image shown goes first.
QThreadPool &reductionThreads()
{
    static QThreadPool *const pool = [] {
        auto *p = new QThreadPool; // never destroyed: emptied by stopReductionThreads() before the process ends
        p->setThreadPriority(QThread::LowPriority);
        return p;
    }();
    return *pool;
}

} // namespace

void yieldToTheImageShown()
{
#ifdef Q_OS_LINUX
    static thread_local const bool done = setpriority(PRIO_PROCESS, 0, 10) == 0; // on Linux, 0 is this thread
    Q_UNUSED(done);
#endif
}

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

Converted convertFrame(Decoded &dec, const color::Converter &converter, int factor, const HistogramCounter *counter)
{
    return convertFrame(dec, converter, factor, counter, nullptr, nullptr, nullptr);
}

Converted convertFrame(Decoded &dec, const color::Converter &converter, int factor, const HistogramCounter *counter,
                       const GainMapApplier *gain, const HistogramCounter *alternateCounter, Converted *alternate)
{
    constexpr std::size_t kChunk = std::size_t(1) << 15;
    const std::size_t pixelCount = std::size_t(dec.width) * dec.height;
    // One version of the image: itself, and with `gain` the other.
    struct Version {
        Version(const Decoded &dec, const HistogramCounter *by)
            : counter(by), pixels(std::size_t(dec.width) * dec.height * 4),
              // The waveform (D-169) wherever the histogram is counted, of the colours as the screen gets them.
              waves(by ? std::make_unique<WaveformCounter>(dec.width, dec.height) : nullptr)
        {
        }
        void store(const Range &range, const float *rgba)
        {
            const std::size_t n = range.end - range.begin;
            if (waves)
                waves->count(range.begin, rgba, n);
            qFloatToFloat16(pixels.data() + range.begin * 4, rgba, qsizetype(n * 4));
        }
        Converted finish(const std::vector<Range> &ranges, int orientation, int w, int h, int factor)
        {
            Converted out;
            for (const Range &r : ranges) {
                out.maxComponent = std::max(out.maxComponent, r.max);
                out.maxLuminance = std::max(out.maxLuminance, r.maxLuminance);
            }
            if (waves)
                out.waveform = std::make_shared<const Waveform>(waves->finish().oriented(orientation));
            if (counter) {
                Histogram counted = counter->empty();
                for (const Range &r : ranges)
                    counted.add(*r.histogram);
                out.histogram = std::make_shared<const Histogram>(std::move(counted));
            }
            if (orientation >= 2 && orientation <= 8)
                pixels = orient(pixels, w, h, orientation);
            if (factor > 1)
                pixels = downscale(pixels, w, h, factor);
            out.pixels = std::move(pixels);
            out.width = w;
            out.height = h;
            return out;
        }
        const HistogramCounter *counter;
        std::vector<qfloat16> pixels;
        std::unique_ptr<WaveformCounter> waves;
    };
    Version image(dec, counter);
    std::optional<Version> other;
    std::vector<Range> ranges, otherRanges;
    if (gain) {
        other.emplace(dec, alternateCounter);
        otherRanges.resize((pixelCount + kChunk - 1) / kChunk);
    }
    forEachRange(pixelCount, kChunk, [&](Range &range) {
        const std::size_t n = range.end - range.begin;
        const std::unique_ptr<float[]> rgba(new float[n * 4]); // not zero-filled: convertRange() writes every value
        if (counter)
            range.histogram = std::make_shared<Histogram>(counter->empty());
        if (!gain) {
            convertRange(dec, converter, counter, range, rgba.get());
        } else {
            const std::unique_ptr<float[]> otherRgba(new float[n * 4]);
            Range &otherRange = otherRanges[range.begin / kChunk];
            otherRange = {range.begin, range.end, 0.0f, 0.0f};
            if (alternateCounter)
                otherRange.histogram = std::make_shared<Histogram>(alternateCounter->empty());
            convertRange(dec, converter, counter, range, rgba.get(), gain, alternateCounter, &otherRange, otherRgba.get());
            other->store(otherRange, otherRgba.get());
        }
        image.store(range, rgba.get());
    }, &ranges);
    dec.data.reset(); // release native samples early
    Converted out = image.finish(ranges, dec.orientation, dec.width, dec.height, factor);
    if (other)
        *alternate = other->finish(otherRanges, dec.orientation, dec.width, dec.height, factor);
    return out;
}

bool reduceFrame(Decoded &dec, const color::Converter &converter, int factor, const std::atomic_bool *cancel, Converted *out)
{
    const int o = dec.orientation;
    const Boxes across(dec.width, factor, o == 2 || o == 3 || o == 7 || o == 8);
    const Boxes down(dec.height, factor, o == 3 || o == 4 || o == 6 || o == 7);
    // Where every pixel is a curve for each channel and then one matrix, the curve is read from a table and
    // the matrix applied to each box's average: the same result (both are linear), for a fraction of the work.
    const bool bytes = dec.sample == Decoded::Sample::U8;
    std::vector<float> codes;
    std::size_t codesPerChannel = 65536;
    if (dec.isInteger() && !dec.associatedAlpha) {
        if (const float *all = converter.codes()) {
            codesPerChannel = bytes ? 256 : 65536;
            codes.resize(3 * codesPerChannel);
            for (std::size_t c = 0; c < 3; ++c)
                for (std::size_t v = 0; v < codesPerChannel; ++v)
                    codes[c * codesPerChannel + v] = displayable(all[c * 65536 + (bytes ? v * 257 : v)]);
        }
    } else if (!dec.isInteger() && converter.separable() && !converter.linear() && dec.colour.fullRange) {
        const color::Converter integers(dec.colour, 16);
        if (const float *all = integers.codes()) {
            codes.resize(3 * codesPerChannel);
            std::transform(all, all + codes.size(), codes.begin(), displayable);
        }
    }

    std::vector<double> sums(std::size_t(across.count) * std::size_t(down.count) * 4);
    std::mutex mutex; // over `sums`, `covered` and `thrown`
    qint64 covered = 0;
    std::exception_ptr thrown;
    std::atomic_bool stopped{false};
    std::atomic<int> nextRow{0};
    constexpr int kRows = 64; // of an image read whole already, for each turn of a thread

    const auto reducePieces = [&] {
        std::vector<float> row;
        std::vector<double> local;
        while (!stopped && !(cancel && cancel->load(std::memory_order_relaxed))) {
            Decoded read;
            const Decoded *samples = &dec;
            std::size_t first = 0; // the piece's first pixel among the samples
            QRect area;
            if (dec.pieces) {
                QPoint at;
                const PieceReader::Read result = dec.pieces->next(&read, &at);
                if (result == PieceReader::Read::End)
                    return;
                samples = &read;
                area = QRect(at, QSize(read.width, read.height));
                if (result == PieceReader::Read::Failed || area.isEmpty() || !QRect(0, 0, dec.width, dec.height).contains(area)) {
                    stopped = true;
                    return;
                }
            } else {
                const int y = nextRow.fetch_add(kRows);
                if (y >= dec.height)
                    return;
                first = std::size_t(y) * std::size_t(dec.width);
                area = QRect(0, y, dec.width, std::min(kRows, dec.height - y));
            }

            // The piece's own boxes, then into the image's.
            const int left = across.at(area.left()), right = across.at(area.right());
            const int top = down.at(area.top()), bottom = down.at(area.bottom());
            const std::size_t stride = std::size_t(right - left + 1) * 4;
            local.assign(stride * std::size_t(bottom - top + 1), 0.0);
            const std::size_t pixelBytes = std::size_t(samples->channels) * std::size_t(samples->sampleBytes());
            if (codes.empty() || !dec.isInteger())
                row.resize(std::size_t(area.width()) * 4);
            for (int y = 0; y < area.height(); ++y) {
                Range range{first + std::size_t(y) * std::size_t(area.width()), 0, 0.0f, 0.0f};
                range.end = range.begin + std::size_t(area.width());
                if (codes.empty())
                    convertRange(*samples, converter, nullptr, range, row.data());
                else if (!dec.isInteger())
                    expand(*samples, range.begin, range.end, row.data());
                double *to = local.data() + stride * std::size_t(down.at(area.top() + y) - top);
                for (int box = left; box <= right; ++box, to += 4) {
                    const int from = std::max(across.begin(box), area.left()) - area.left();
                    const int n = std::min(across.end(box), area.right() + 1) - area.left() - from;
                    const unsigned char *p = samples->data.get() + (range.begin + std::size_t(from)) * pixelBytes;
                    if (codes.empty())
                        sumPixels(row.data() + std::size_t(from) * 4, n, to);
                    else if (!dec.isInteger())
                        sumSignals(row.data() + std::size_t(from) * 4, n, converter, codes.data(), to);
                    else if (bytes && dec.alphaIndex < 0)
                        sumCodes<quint8, false>(*samples, p, n, codes.data(), codesPerChannel, to);
                    else if (bytes)
                        sumCodes<quint8, true>(*samples, p, n, codes.data(), codesPerChannel, to);
                    else if (dec.alphaIndex < 0)
                        sumCodes<quint16, false>(*samples, p, n, codes.data(), codesPerChannel, to);
                    else
                        sumCodes<quint16, true>(*samples, p, n, codes.data(), codesPerChannel, to);
                }
            }
            const std::lock_guard<std::mutex> lock(mutex);
            covered += qint64(area.width()) * area.height();
            for (int box = top; box <= bottom; ++box) {
                const double *from = local.data() + stride * std::size_t(box - top);
                double *to = sums.data() + (std::size_t(box) * std::size_t(across.count) + std::size_t(left)) * 4;
                for (std::size_t i = 0; i < stride; ++i)
                    to[i] += from[i];
            }
        }
    };
    const auto work = [&] {
        try {
            reducePieces();
        } catch (...) { // out of memory, or a library's own: rethrown on the calling thread
            stopped = true;
            const std::lock_guard<std::mutex> lock(mutex);
            thrown = std::current_exception();
        }
    };
    // This thread, and those of the pool that are idle now.
    {
        QSemaphore done;
        int helpers = 0;
        const auto ended = qScopeGuard([&] { done.acquire(helpers); }); // whatever happens: they use what is here
        for (int i = 1; i < (dec.pieces ? dec.pieces->threads() : QThread::idealThreadCount()); ++i) {
            if (!reductionThreads().tryStart([&] { yieldToTheImageShown(); work(); done.release(); }))
                break;
            ++helpers;
        }
        work();
    }
    dec.pieces.reset();
    if (thrown)
        std::rethrow_exception(thrown);
    if (covered != qint64(dec.width) * dec.height) // a piece that cannot be read, or cancelled
        return false;
    dec.data.reset();

    out->width = across.count;
    out->height = down.count;
    std::vector<qfloat16> pixels(sums.size());
    Peaks peaks;
    for (int y = 0; y < out->height; ++y) {
        for (int x = 0; x < out->width; ++x) {
            const std::size_t at = (std::size_t(y) * std::size_t(out->width) + std::size_t(x)) * 4;
            const double boxPixels = double(across.size(x)) * down.size(y);
            float p[4];
            for (std::size_t c = 0; c < 4; ++c)
                p[c] = float(sums[at + c] / boxPixels);
            if (!codes.empty())
                converter.toScRgb(p);
            for (std::size_t c = 0; c < 4; ++c)
                pixels[at + c] = qfloat16(displayable(p[c]));
            if (p[3] > 0.0f) {
                const float straight[4] = {p[0] / p[3], p[1] / p[3], p[2] / p[3], p[3]};
                peaks.add(straight);
            }
        }
    }
    out->maxComponent = peaks.component;
    out->maxLuminance = peaks.luminance;
    if (o >= 2 && o <= 8)
        pixels = orient(pixels, out->width, out->height, o);
    out->pixels = std::move(pixels);
    return true;
}

void stopReductionThreads()
{
    reductionThreads().waitForDone();
}
