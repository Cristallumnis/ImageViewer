#include "image.h"

#include "convert.h"
#include "folder.h"

#include <QColorSpace>
#include <QCoreApplication>
#include <QDir>
#include <QElapsedTimer>
#include <QFileInfo>
#include <QLoggingCategory>

#include <algorithm>
#include <cmath>
#include <memory>
#include <new>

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

// What applies the gain map of a decoded image (D-183); null where it has none, or none that can be used (*problem).
std::unique_ptr<GainMapApplier> gainOf(Decoded *dec, const color::Converter &converter, bool animated, GainMap::Problem *problem)
{
    *problem = dec->gainMapProblem;
    if (!dec->gainMap || animated)
        return nullptr;
    const qint64 pixels = qint64(dec->width) * dec->height;
    const int perPixel = dec->channels * dec->sampleBytes() + int((dec->gainMap->bytes() + pixels - 1) / pixels);
    QString ignored;
    if (!fitsInMemory(pixels, perPixel, &ignored, false, kConversionBytesPerPixel + kAlternateBytesPerPixel)) {
        *problem = GainMap::Problem::Memory; // the image alone may fit
        return nullptr;
    }
    auto gain = std::make_unique<GainMapApplier>(*dec->gainMap, converter, dec->width, dec->height);
    if (gain->valid())
        return gain;
    *problem = GainMap::Problem::Unsupported;
    return nullptr;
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
    Converted first;
    if (dec.pieces || (options.preview && factor > 1)) { // a thumbnail (D-176)
        const bool pieces = dec.pieces != nullptr;
        if (!reduceFrame(dec, *converter, factor, options.cancel, &first)) {
            if (!pieces || (options.cancel && options.cancel->load(std::memory_order_relaxed))) {
                result.error = QStringLiteral("cancelled"); // never shown: the caller asked for it
                return result;
            }
            // A piece that cannot be read: the file read whole, which says why or finds another way.
            qCInfo(lcDecode).noquote() << info.fileName() << "not readable in pieces: read whole";
            DecodeOptions whole = options;
            whole.pieces = false;
            return decode(path, maxTextureSize, maxPixels, animate, whole);
        }
    } else if (const std::unique_ptr<GainMapApplier> gain = gainOf(&dec, *converter, frames != nullptr, &result.gainMapProblem)) {
        // Linear light, counted as an EXR's is; only the HDR version of the two is ever measured (D-183).
        std::unique_ptr<HistogramCounter> alternateCounter;
        if (counter && gain->mix().alternateIsHdr()) {
            Descriptor linear;
            linear.transfer = Transfer::Linear;
            alternateCounter = std::make_unique<HistogramCounter>(linear, false, 0);
        }
        Converted other;
        first = convertFrame(dec, *converter, factor, counter.get(), gain.get(), alternateCounter.get(), &other);
        auto alternate = std::make_shared<AlternateVersion>();
        alternate->mix = gain->mix();
        result.alternatePixels = std::make_shared<const std::vector<qfloat16>>(std::move(other.pixels));
        alternate->mix.alternatePeak = other.maxComponent;
        alternate->mix.alternateLuminancePeak = other.maxLuminance;
        alternate->histogram = other.histogram;
        alternate->waveform = other.waveform;
        result.alternate = std::move(alternate);
    } else {
        first = convertFrame(dec, *converter, factor, counter.get());
    }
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
                  const std::atomic_bool *cancel, QSize view, bool gainMap)
{
    DecodeOptions options;
    options.gainMap = gainMap;
    options.maxSide = maxTextureSize;
    options.fill = fillVector;
    options.view = view;
    options.cancel = cancel;
    return guardedDecode(path, maxTextureSize, maxPixels, animate, options);
}

Image decodeThumbnailImage(const QString &path, int side, qint64 maxPixels, const std::atomic_bool *cancel)
{
    DecodeOptions options;
    options.maxSide = side;
    options.fill = true;
    options.preview = true;
    options.pieces = true;
    options.cancel = cancel;
    return guardedDecode(path, side, maxPixels, false, options);
}

bool hasThumbnailOfItsOwn(const QString &path)
{
    const Format *format = detectFormat({}, QFileInfo(path).suffix());
    return format && (std::strcmp(format->id, "jpeg") == 0 || std::strcmp(format->id, "jpeg2000") == 0
                      || std::strcmp(format->id, "raw") == 0 || format->decoder == Decoder::Svg);
}

Image reducedToThumbnail(const Image &image, int side)
{
    Image thumbnail = image;
    thumbnail.animation.reset();
    thumbnail.histogram.reset();
    thumbnail.waveform.reset();
    thumbnail.alternate.reset(); // the gallery shows the image itself (D-183)
    thumbnail.alternatePixels.reset();
    const int longest = std::max(image.width, image.height);
    if (!image.isValid() || longest <= side)
        return thumbnail;
    try { // runs on a worker thread, like guardedDecode()
        thumbnail.pixels = std::make_shared<const std::vector<qfloat16>>(
            downscale(*image.pixels, thumbnail.width, thumbnail.height, (longest + side - 1) / side));
    } catch (const std::exception &e) {
        thumbnail.pixels.reset();
        thumbnail.error = exceptionError(e);
    }
    return thumbnail;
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
    stopReductionThreads();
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
