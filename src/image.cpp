#include "image.h"

#include "decoders.h"
#include "folder.h"
#include "histogram.h"
#include "waveform.h"

#include <QColorSpace>
#include <QCoreApplication>
#include <QDir>
#include <QElapsedTimer>
#include <QFileInfo>
#include <QLoggingCategory>
#include <QtConcurrent/QtConcurrentMap>

#include <algorithm>
#include <cmath>
#include <cstring>
#include <memory>
#include <new>
#include <type_traits>

#if defined(Q_OS_WIN)
#define NOMINMAX
#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#else
#include <unistd.h>
#endif

Q_LOGGING_CATEGORY(lcDecode, "imageviewer.decode", QtWarningMsg)

namespace {

using color::Descriptor;
using color::Transfer;

// What a decode that threw reports: a library's own exception, or memory it could not get. The
// library's text goes to the log, never to the interface (D-64, D-111): it is English, and may be
// anything.
QString exceptionError(const std::exception &e)
{
    if (dynamic_cast<const std::bad_alloc *>(&e))
        return QCoreApplication::translate("Image", "Not enough memory to decode the image.");
    qCWarning(lcDecode).noquote() << "a decoder threw:" << QString::fromLocal8Bit(e.what());
    return QCoreApplication::translate("Image", "Decoding error: %1")
        .arg(QCoreApplication::translate("Image", "damaged, truncated or unsupported file"));
}

// Runs fn(range) for consecutive ranges of [0, count) on the global thread pool.
struct Range {
    std::size_t begin;
    std::size_t end;
    float max;
    float maxLuminance;
    std::shared_ptr<Histogram> histogram = {}; // this range's counts (convertFrame())
};

template <typename Fn>
void forEachRange(std::size_t count, std::size_t chunk, Fn fn, std::vector<Range> *rangesOut = nullptr)
{
    std::vector<Range> ranges;
    for (std::size_t b = 0; b < count; b += chunk)
        ranges.push_back({b, std::min(count, b + chunk), 0.0f, 0.0f});
    QtConcurrent::blockingMap(ranges, fn);
    if (rangesOut)
        rangesOut->swap(ranges);
}

template <typename T>
float readSample(const unsigned char *p)
{
    T v;
    std::memcpy(&v, p, sizeof v);
    if constexpr (std::is_same_v<T, quint8>)
        return v / 255.0f;
    else if constexpr (std::is_same_v<T, quint16>)
        return v / 65535.0f;
    else
        return float(v); // qfloat16 or float
}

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

// The display buffer of one decoded frame.
struct Converted {
    std::vector<qfloat16> pixels; // linear scRGB, premultiplied
    int width = 0;
    int height = 0;
    float maxComponent = 0.0f;
    float maxLuminance = 0.0f;
    std::shared_ptr<const Histogram> histogram; // with a counter
    std::shared_ptr<const Waveform> waveform;   // ...likewise
};

// One fused, parallel pass: native samples -> linear scRGB -> premultiplied half floats; then
// the orientation, applied once, and the reduction by `factor` (1: none). With a `counter`, the
// histogram on the way, from the native samples and the converted floats (D-115), and the waveform
// (D-169).
Converted convertFrame(Decoded &dec, const color::Converter &converter, int factor,
                       const HistogramCounter *counter = nullptr)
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

Image decode(const QString &path, int maxTextureSize, qint64 maxPixels, bool animate, const DecodeOptions &options)
{
    QElapsedTimer timer;
    timer.start();
    Image result;
    result.path = path;
    // Before reading: a change during the decode then shows as a different file next time.
    const QFileInfo info(path);
    result.fileSize = info.size();
    result.modified = info.lastModified();

    Decoded dec;
    QString error;
    std::unique_ptr<FrameReader> frames;
    if (!decodeFile(path, maxPixels, &dec, &error, animate ? &frames : nullptr, options)) {
        if (dec.overLimit) {
            result.overPixelLimit = true;
            result.error = QStringLiteral("larger than the pixel limit"); // never shown
            return result;
        }
        //: %1: the file's path; %2: why, e.g. "damaged, truncated or unsupported XCF file".
        result.error = QCoreApplication::translate("Image", "Cannot decode \"%1\": %2")
                           .arg(displayFileName(QDir::toNativeSeparators(path)), error); // no bidi override shown
        return result;
    }
    const qint64 readNs = timer.nsecsElapsed();

    // Integer samples normalised to [0, 1] are exact multiples of 1/(2^n - 1).
    const int integerBits = dec.sample == Decoded::Sample::U8 ? 8 : dec.sample == Decoded::Sample::U16 ? 16 : 0;
    auto converter = std::make_unique<color::Converter>(dec.colour, integerBits, dec.cmyk);
    if (!converter->error().isEmpty()) {
        // An unusable embedded profile must not block viewing; fall back visibly (F12).
        const QString reason = converter->error();
        dec.colour = Descriptor();
        dec.colour.transfer = dec.isInteger() || dec.cmyk ? Transfer::Srgb : Transfer::Linear;
        dec.colour.description = QCoreApplication::translate("Image", "%1 (assumed: %2)")
                                     .arg(dec.cmyk             ? cmykWithoutProfile()
                                          : dec.isInteger()    ? QStringLiteral("sRGB")
                                                               : QStringLiteral("linear BT.709"),
                                          reason);
        converter = std::make_unique<color::Converter>(dec.colour, integerBits, dec.cmyk);
    }
    const bool littleCms = converter->usesLittleCms();
    // The histogram (D-115) and the waveform (D-169), but for a thumbnail and an SVG's detail.
    std::shared_ptr<const HistogramCounter> counter;
    if (!options.fill && !(options.scale > 0.0))
        counter = std::make_shared<const HistogramCounter>(dec.colour, dec.cmyk, integerBits);

    // Orientation swaps the axes but keeps the longest side, so the reduction is known here.
    const int longest = std::max(dec.width, dec.height);
    const int factor = maxTextureSize > 0 && longest > maxTextureSize ? (longest + maxTextureSize - 1) / maxTextureSize : 1;
    const bool swapsAxes = dec.orientation >= 5 && dec.orientation <= 8;
    result.sourceWidth = swapsAxes ? dec.height : dec.width;
    result.sourceHeight = swapsAxes ? dec.width : dec.height;
    if (dec.fileWidth > 0 && dec.fileHeight > 0) { // a thumbnail read smaller than the file
        result.sourceWidth = swapsAxes ? dec.fileHeight : dec.fileWidth;
        result.sourceHeight = swapsAxes ? dec.fileWidth : dec.fileHeight;
    }
    if (dec.documentWidth > 0) { // a vector image drawn at another size than its own (D-90)
        result.sourceWidth = dec.documentWidth;
        result.sourceHeight = dec.documentHeight;
        result.documentScale = dec.documentScale / factor;
    }
    result.codec = dec.codec;
    result.vector = dec.vector;
    result.sourceChannels = dec.sourceChannels;
    result.sourceBits = dec.bits;
    result.sourceFloat = !dec.isInteger();
    result.sourceCmyk = dec.cmyk;
    result.sourceGray = dec.gray;
    result.hasAlpha = dec.alphaIndex >= 0;
    result.orientation = dec.orientation;
    result.colour = dec.colour;
    result.camera = dec.camera;
    const int firstDurationMs = dec.durationMs;
    Converted first = convertFrame(dec, *converter, factor, counter.get());
    const qint64 convertNs = timer.nsecsElapsed();

    result.width = first.width;
    result.height = first.height;
    result.maxComponent = first.maxComponent;
    result.maxLuminance = first.maxLuminance;
    result.pixels = std::make_shared<const std::vector<qfloat16>>(std::move(first.pixels));
    result.histogram = first.histogram;
    result.waveform = first.waveform;
    if (frames)
        result.animation = std::make_shared<Animation>(std::move(frames), std::move(converter), factor, result.width,
                                                       result.height, result.pixels, firstDurationMs, counter,
                                                       first.histogram, first.waveform);
    result.decodeMs = double(timer.nsecsElapsed()) / 1e6;
    qCInfo(lcDecode).nospace() << QFileInfo(path).fileName() << ": " << dec.width << "x" << dec.height << ", read "
                               << readNs / 1000000 << " ms, convert " << (convertNs - readNs) / 1000000 << " ms"
                               << (littleCms ? " (LittleCMS)" : "") << (result.animation ? ", animated" : "");
    return result;
}

// What a kept frame takes: its pixels and its waveform, which outweighs them in a small one.
qint64 bytesOf(const Animation::Frame &frame)
{
    return qint64(frame.pixels->size() * sizeof(qfloat16)) + (frame.waveform ? qint64(frame.waveform->bytes()) : 0);
}
} // namespace

Animation::Animation(std::unique_ptr<FrameReader> reader, std::unique_ptr<color::Converter> converter, int factor,
                     int width, int height, PixelBuffer first, int firstDurationMs,
                     std::shared_ptr<const HistogramCounter> counter, std::shared_ptr<const Histogram> firstHistogram,
                     std::shared_ptr<const Waveform> firstWaveform)
    : m_reader(std::move(reader)), m_converter(std::move(converter)), m_counter(std::move(counter)), m_factor(factor),
      m_width(width),
      m_height(height), m_loops(m_reader->loopCount()), m_firstDurationMs(firstDurationMs),
      // Every frame stays in memory while they fit in an eighth of the RAM (at least 128 MiB,
      // at most 1 GiB); beyond that, each loop decodes them again.
      m_budget(std::clamp(physicalMemoryBytes() / 8, qint64(128) << 20, qint64(1) << 30))
{
    m_count = m_reader->frameCount();
    m_kept.push_back({0, std::move(first), firstDurationMs, 0.0f, 0.0f, std::move(firstHistogram), std::move(firstWaveform)});
    m_keptBytes = bytesOf(m_kept.front());
}

Animation::~Animation() = default;

bool Animation::frame(int index, Frame *out, QString *error)
{
    const std::lock_guard<std::mutex> lock(m_mutex);
    // An exception here would be rethrown by QFuture::result() on the GUI thread and end the
    // application, as in decodeImage().
    try {
        return frameLocked(index, out, error);
    } catch (const std::exception &e) {
        *error = exceptionError(e);
    }
    return false;
}

void Animation::trim()
{
    const std::lock_guard<std::mutex> lock(m_mutex);
    m_kept.resize(1);
    m_kept.shrink_to_fit();
    m_keptBytes = bytesOf(m_kept.front());
    // Played again, it starts from its first frame: the reader goes back to it now, and lets go of
    // what it decoded (a canvas, a decoder's frames). Failing, the next frame asked for tries again.
    QString why;
    if (m_reader->rewind(&why))
        m_next = 0;
}

bool Animation::frameLocked(int index, Frame *out, QString *error)
{
    const int known = m_count.load();
    if (index < 0 || (known > 0 && index >= known))
        index = 0;
    if (index < int(m_kept.size()) && m_kept[index].pixels) {
        *out = m_kept[index];
        return true;
    }
    if (index < m_next) { // passed already and not kept: from the start again
        if (!m_reader->rewind(error))
            return false;
        m_next = 0;
    }
    for (;;) {
        Decoded dec;
        int durationMs = 0;
        QString why;
        if (!m_reader->next(&dec, &durationMs, &why)) {
            if (!why.isEmpty()) {
                *error = why;
                return false;
            }
            // Past the last frame: the count is known now, and playback goes on from the first,
            // which is kept. A reader that cannot go back to it is asked again with the next frame
            // (index < m_next), which then fails, rather than read on from where it is.
            m_count = std::max(1, m_next);
            if (m_reader->rewind(&why))
                m_next = 0;
            *out = m_kept.front();
            return true;
        }
        const int at = m_next++;
        if (m_reader->frameCount() > 0)
            m_count = m_reader->frameCount();
        const bool kept = at < int(m_kept.size()) && m_kept[at].pixels;
        if (kept || (at < index && !m_keepAll)) {
            if (at == index) {
                *out = m_kept[at];
                return true;
            }
            continue; // read past without converting
        }
        Converted c = convertFrame(dec, *m_converter, m_factor, m_counter.get());
        if (c.width != m_width || c.height != m_height) {
            *error = QCoreApplication::translate("Image", "invalid dimensions (%1×%2×%3)").arg(c.width).arg(c.height).arg(4);
            return false;
        }
        Frame frame{at, std::make_shared<const std::vector<qfloat16>>(std::move(c.pixels)), durationMs, c.maxComponent,
                    c.maxLuminance, c.histogram, c.waveform};
        const qint64 bytes = bytesOf(frame);
        if (m_keepAll && m_keptBytes + bytes <= m_budget) {
            if (int(m_kept.size()) <= at)
                m_kept.resize(std::size_t(at) + 1);
            m_kept[std::size_t(at)] = frame;
            m_keptBytes += bytes;
        } else if (m_keepAll) { // too many to keep: only the first stays, for showing it at once
            m_keepAll = false;
            m_kept.resize(1);
            m_keptBytes = bytesOf(m_kept.front());
        }
        if (at == index) {
            *out = std::move(frame);
            return true;
        }
    }
}

namespace {

Image guardedDecode(const QString &path, int maxTextureSize, qint64 maxPixels, bool animate, const DecodeOptions &options)
{
    // What the decode reserves of the memory every decode shares is free again when it ends (D-111).
    const DecodeMemory memory;
    // Runs on a worker thread: an exception escaping here would be rethrown by
    // QFuture::result() on the GUI thread and terminate the application.
    try {
        return decode(path, maxTextureSize, maxPixels, animate, options);
    } catch (const std::exception &e) {
        Image failed;
        failed.path = path;
        failed.error = exceptionError(e);
        return failed;
    }
}

} // namespace

Image decodeImage(const QString &path, int maxTextureSize, qint64 maxPixels, bool animate, bool fillVector,
                  const std::atomic_bool *cancel, QSize view)
{
    DecodeOptions options;
    options.maxSide = maxTextureSize;
    options.fill = fillVector;
    options.view = view;
    options.cancel = cancel;
    return guardedDecode(path, maxTextureSize, maxPixels, animate, options);
}

Image decodeThumbnailImage(const QString &path, int side, qint64 maxPixels)
{
    DecodeOptions options;
    options.maxSide = side;
    options.fill = true;
    options.preview = true;
    return guardedDecode(path, side, maxPixels, false, options);
}

Image decodeVectorArea(const QString &path, double scale, QRectF area, const std::atomic_bool *cancel)
{
    DecodeOptions options;
    options.scale = scale;
    options.area = area;
    options.cancel = cancel;
    return guardedDecode(path, 0, 0, false, options);
}

QImage decodeForClipboard(const QString &path, int frame)
{
    Image image = decodeImage(path, 0, 0, frame > 0);
    if (frame > 0 && image.isValid() && image.animation) { // the frame on screen, not the first (D-100)
        Animation::Frame shown;
        QString error;
        if (!image.animation->frame(frame, &shown, &error) || !shown.pixels)
            return {};
        image.pixels = shown.pixels;
    }
    return srgbImage(image);
}

QImage srgbImage(const Image &image)
{
    if (!image.isValid())
        return {};
    QImage out(image.width, image.height, QImage::Format_RGBA64);
    if (out.isNull())
        return {};
    const std::size_t width = std::size_t(image.width);
    forEachRange(std::size_t(image.height), 64, [&](Range &rows) {
        for (std::size_t y = rows.begin; y < rows.end; ++y) {
            const qfloat16 *src = image.pixels->data() + y * width * 4;
            auto *dst = reinterpret_cast<QRgba64 *>(out.scanLine(int(y)));
            for (std::size_t x = 0; x < width; ++x, src += 4) {
                const float alpha = std::clamp(float(src[3]), 0.0f, 1.0f);
                quint16 v[3];
                for (int c = 0; c < 3; ++c) {
                    const float straight = alpha > 0.0f ? float(src[c]) / alpha : 0.0f;
                    v[c] = quint16(std::lround(color::linearToSrgb(std::clamp(straight, 0.0f, 1.0f)) * 65535.0f));
                }
                dst[x] = QRgba64::fromRgba64(v[0], v[1], v[2], quint16(std::lround(alpha * 65535.0f)));
            }
        }
    });
    out.setColorSpace(QColorSpace::SRgb);
    return out;
}

FileSamples::FileSamples() = default;
FileSamples::~FileSamples() = default;

std::shared_ptr<const FileSamples> FileSamples::read(const QString &path)
{
    const DecodeMemory memory; // within the memory every decode shares (D-111)
    try {
        std::shared_ptr<FileSamples> samples(new FileSamples);
        samples->m_decoded = std::make_unique<Decoded>();
        QString error;
        if (!decodeFile(path, 0, samples->m_decoded.get(), &error) || !samples->m_decoded->data
            || samples->m_decoded->channels <= 0)
            return nullptr;
        samples->m_path = path;
        return samples;
    } catch (const std::exception &e) {
        exceptionError(e); // logged
    }
    return nullptr;
}

int FileSamples::bits() const
{
    const Decoded &d = *m_decoded;
    return std::clamp(d.bits > 0 ? d.bits : 8 * d.sampleBytes(), 1, 16);
}

bool FileSamples::isFloat() const
{
    return !m_decoded->isInteger();
}

QList<double> FileSamples::at(QPoint position) const
{
    const Decoded &d = *m_decoded;
    // From the image as oriented back to the file's own rows and columns (orient()'s mapping).
    const int o = d.orientation >= 2 && d.orientation <= 8 ? d.orientation : 1;
    const int sw = d.width, sh = d.height;
    const int ow = o >= 5 ? sh : sw, oh = o >= 5 ? sw : sh;
    const int ox = position.x(), oy = position.y();
    if (ox < 0 || oy < 0 || ox >= ow || oy >= oh)
        return {};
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
    const std::size_t bytes = std::size_t(d.sampleBytes());
    const unsigned char *pixel = d.data.get() + (std::size_t(sy) * std::size_t(sw) + std::size_t(sx)) * std::size_t(d.channels) * bytes;
    const double maxCode = double((1 << bits()) - 1);
    const auto value = [&](int channel, bool ink) {
        const unsigned char *p = pixel + std::size_t(channel) * bytes;
        float v = 0.0f;
        switch (d.sample) {
        case Decoded::Sample::U8: v = readSample<quint8>(p); break;
        case Decoded::Sample::U16: v = readSample<quint16>(p); break;
        case Decoded::Sample::F16: v = readSample<qfloat16>(p); break;
        case Decoded::Sample::F32: v = readSample<float>(p); break;
        }
        if (ink && d.inkInverted) // stored as 1 - ink: the ink
            v = 1.0f - v;
        // Integer samples are normalised by their container's range: the codes of their own bits.
        return d.isInteger() ? double(std::lround(double(v) * maxCode)) : double(v);
    };
    QList<double> values;
    const int colours = d.cmyk ? 4 : d.gray ? 1 : 3;
    for (int c = 0; c < colours && c < d.channels; ++c)
        values << value(c, d.cmyk);
    if (d.alphaIndex >= 0 && d.alphaIndex < d.channels)
        values << value(d.alphaIndex, false);
    return values;
}

void shutdownDecoders()
{
    shutdownOpenImageIO();
}

QString exposureTimeText(float seconds, const QLocale &locale)
{
    // Fractions only where they are whole (1/3, 1/8000); 0.4 s stays a decimal, not "1/3".
    const double reciprocal = seconds > 0.0f ? 1.0 / double(seconds) : 0.0;
    if (seconds >= 1.0f || reciprocal < 1.5 || std::abs(reciprocal - std::round(reciprocal)) > 0.02 * reciprocal)
        return locale.toString(double(seconds), 'g', 3);
    return QStringLiteral("1/") + locale.toString(qlonglong(std::llround(reciprocal)));
}

qint64 physicalMemoryBytes()
{
#if defined(Q_OS_WIN)
    MEMORYSTATUSEX status{};
    status.dwLength = sizeof status;
    return GlobalMemoryStatusEx(&status) ? qint64(status.ullTotalPhys) : 0;
#else
    const long pages = sysconf(_SC_PHYS_PAGES), pageSize = sysconf(_SC_PAGE_SIZE);
    return pages > 0 && pageSize > 0 ? qint64(pages) * pageSize : 0;
#endif
}
