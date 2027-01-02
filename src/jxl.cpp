// JPEG XL through libjxl (decision D-38): the image, its colour, an animation's frames, and the gain map a file
// may carry (D-183). Shared helpers are in decoders.cpp.
#include "decoders.h"

#include <QCoreApplication>
#include <QtEndian>

#include <algorithm>
#include <cstring>
#include <limits>
#include <optional>
#include <utility>
#include <vector>

#ifdef IMAGEVIEWER_HAVE_LIBJXL
#include <jxl/decode.h>
#include <jxl/decode_cxx.h>
#include <jxl/thread_parallel_runner.h>
#include <jxl/thread_parallel_runner_cxx.h>
#include <jxl/version.h>

namespace {

using color::Descriptor;
using color::Transfer;

// libjxl 0.9 dropped the unused pixel-format argument of the colour queries.
#if JPEGXL_NUMERIC_VERSION >= JPEGXL_COMPUTE_NUMERIC_VERSION(0, 9, 0)
#define JXL_COLOR_ARGS(dec, target) (dec), (target)
#else
#define JXL_COLOR_ARGS(dec, target) (dec), nullptr, (target)
#endif

// JPEG XL's enumerated colour encoding (the CICP-like description of D-22).
bool describeJxl(const JxlColorEncoding &e, Descriptor *d)
{
    if (e.color_space != JXL_COLOR_SPACE_RGB && e.color_space != JXL_COLOR_SPACE_GRAY)
        return false;
    color::Chromaticities c = color::kBt709;
    QString primaries = QStringLiteral("BT.709");
    if (e.color_space == JXL_COLOR_SPACE_RGB) {
        switch (e.primaries) {
        case JXL_PRIMARIES_SRGB: break;
        case JXL_PRIMARIES_2100: c = color::kBt2020; primaries = QStringLiteral("BT.2020"); break;
        case JXL_PRIMARIES_P3: c = color::kDisplayP3; primaries = QStringLiteral("P3"); break;
        case JXL_PRIMARIES_CUSTOM:
            c = {{e.primaries_red_xy[0], e.primaries_red_xy[1]}, {e.primaries_green_xy[0], e.primaries_green_xy[1]},
                 {e.primaries_blue_xy[0], e.primaries_blue_xy[1]}, {0.3127, 0.3290}};
            primaries = QCoreApplication::translate("Image", "custom primaries");
            break;
        default: return false;
        }
    }
    switch (e.white_point) {
    case JXL_WHITE_POINT_D65: c.w[0] = 0.3127; c.w[1] = 0.3290; break;
    case JXL_WHITE_POINT_E: c.w[0] = c.w[1] = 1.0 / 3.0; break;
    case JXL_WHITE_POINT_DCI: c.w[0] = 0.314; c.w[1] = 0.351; break;
    case JXL_WHITE_POINT_CUSTOM: c.w[0] = e.white_point_xy[0]; c.w[1] = e.white_point_xy[1]; break;
    default: return false;
    }
    if (!color::isUsable(c))
        return false;
    Transfer transfer = Transfer::Srgb;
    float gamma = 2.2f;
    switch (e.transfer_function) {
    case JXL_TRANSFER_FUNCTION_709: transfer = Transfer::Bt1886; break; // decision D-12
    case JXL_TRANSFER_FUNCTION_LINEAR: transfer = Transfer::Linear; break;
    case JXL_TRANSFER_FUNCTION_SRGB: transfer = Transfer::Srgb; break;
    case JXL_TRANSFER_FUNCTION_PQ: transfer = Transfer::Pq; break;
    case JXL_TRANSFER_FUNCTION_HLG: transfer = Transfer::Hlg; break;
    case JXL_TRANSFER_FUNCTION_DCI: transfer = Transfer::Power; gamma = 2.6f; break;
    case JXL_TRANSFER_FUNCTION_GAMMA: // stored as the encoding exponent, e.g. 1/2.2
        if (!(e.gamma > 0.1 && e.gamma <= 1.0))
            return false;
        transfer = Transfer::Power;
        gamma = float(1.0 / e.gamma);
        break;
    default: return false;
    }
    d->source = Descriptor::Source::Cicp;
    d->primaries = c;
    d->transfer = transfer;
    d->gamma = gamma;
    d->fullRange = true;
    d->description = QStringLiteral("JPEG XL: %1, %2").arg(primaries, color::transferName(transfer, gamma));
    return true;
}

// The encoding of the samples the decoder outputs (for lossy XYB files, the one the image was encoded
// from); false when it has neither one it can name nor an ICC profile.
bool readColour(JxlDecoder *dec, Descriptor *d)
{
    JxlColorEncoding encoding{};
    if (JxlDecoderGetColorAsEncodedProfile(JXL_COLOR_ARGS(dec, JXL_COLOR_PROFILE_TARGET_DATA), &encoding) == JXL_DEC_SUCCESS
        && describeJxl(encoding, d))
        return true;
    std::size_t size = 0;
    if (JxlDecoderGetICCProfileSize(JXL_COLOR_ARGS(dec, JXL_COLOR_PROFILE_TARGET_DATA), &size) != JXL_DEC_SUCCESS
        || size == 0 || size >= std::size_t(kMaxIccBytes))
        return false;
    QByteArray icc(qsizetype(size), Qt::Uninitialized);
    if (JxlDecoderGetColorAsICCProfile(JXL_COLOR_ARGS(dec, JXL_COLOR_PROFILE_TARGET_DATA), reinterpret_cast<uint8_t *>(icc.data()), size)
        != JXL_DEC_SUCCESS)
        return false;
    describeIcc(icc, d);
    return true;
}

// The contents of one of a file's boxes, collected as the decoder gives them (decompressed), up to `most` bytes.
class BoxContents {
public:
    void begin(JxlDecoder *dec, std::size_t most)
    {
        m_most = most;
        m_bytes.assign(4096, 0);
        m_reading = JxlDecoderSetBoxBuffer(dec, m_bytes.data(), m_bytes.size()) == JXL_DEC_SUCCESS;
    }
    // The decoder has filled the buffer.
    void grow(JxlDecoder *dec)
    {
        const std::size_t used = m_bytes.size() - JxlDecoderReleaseBoxBuffer(dec);
        if (m_bytes.size() >= m_most) { // not a real block: stop collecting it
            m_reading = false;
            m_bytes.clear();
            return;
        }
        m_bytes.resize(m_bytes.size() * 2);
        // The new buffer ends where the vector ends, so end()'s arithmetic holds.
        m_reading = JxlDecoderSetBoxBuffer(dec, m_bytes.data() + used, m_bytes.size() - used) == JXL_DEC_SUCCESS;
    }
    // The box has ended; empty when none was being collected.
    std::vector<uint8_t> end(JxlDecoder *dec)
    {
        if (!m_reading)
            return {};
        m_bytes.resize(m_bytes.size() - JxlDecoderReleaseBoxBuffer(dec));
        m_reading = false;
        return std::move(m_bytes);
    }

private:
    std::vector<uint8_t> m_bytes;
    std::size_t m_most = 0;
    bool m_reading = false;
};

// A JPEG XL file at its native depth, with straight alpha and the colour encoding of the
// decoded samples; an animation's frames come composited, one after another.
class JxlFrames final : public FrameReader {
public:
    // Reads the first frame into *first; nullptr (with *error or first->overLimit) on failure.
    static std::unique_ptr<JxlFrames> open(QByteArray bytes, qint64 maxPixels, Decoded *first, QString *error)
    {
        std::unique_ptr<JxlFrames> reader(new JxlFrames(std::move(bytes), maxPixels));
        int durationMs = 0;
        if (!reader->start(error) || !reader->readFrame(first, &durationMs, error)) {
            if (error->isEmpty() && !first->overLimit)
                *error = damaged("JPEG XL");
            return nullptr;
        }
        first->durationMs = durationMs;
        return reader;
    }

    bool isAnimated() const { return m_info.have_animation && m_count != 1; }

    bool next(Decoded *out, int *durationMs, QString *error) override
    {
        if (m_done)
            return false;
        copyLayout(m_layout, out);
        return readFrame(out, durationMs, error);
    }

    bool rewind(QString *error) override
    {
        JxlDecoderRewind(m_dec.get());
        m_done = false;
        m_index = 0;
        return start(error);
    }

    int frameCount() const override { return m_count; }
    int loopCount() const override { return int(std::min<uint32_t>(m_info.animation.num_loops, 1000000)); }

private:
    JxlFrames(QByteArray bytes, qint64 maxPixels) : m_bytes(std::move(bytes)), m_maxPixels(maxPixels) {}

    bool start(QString *error)
    {
        if (!m_dec) {
            m_dec = JxlDecoderMake(nullptr);
            m_runner = JxlThreadParallelRunnerMake(nullptr, JxlThreadParallelRunnerDefaultNumWorkerThreads());
        }
        if (!m_dec || !m_runner
            || JxlDecoderSubscribeEvents(m_dec.get(), JXL_DEC_BASIC_INFO | JXL_DEC_COLOR_ENCODING | JXL_DEC_FRAME
                                                          | JXL_DEC_FULL_IMAGE | (m_haveInfo ? 0 : JXL_DEC_BOX))
                   != JXL_DEC_SUCCESS
            || JxlDecoderSetParallelRunner(m_dec.get(), JxlThreadParallelRunner, m_runner.get()) != JXL_DEC_SUCCESS
            || JxlDecoderSetKeepOrientation(m_dec.get(), JXL_TRUE) != JXL_DEC_SUCCESS // applied once, by image.cpp
            || JxlDecoderSetUnpremultiplyAlpha(m_dec.get(), JXL_TRUE) != JXL_DEC_SUCCESS
            || JxlDecoderSetDecompressBoxes(m_dec.get(), JXL_TRUE) != JXL_DEC_SUCCESS
            || JxlDecoderSetInput(m_dec.get(), reinterpret_cast<const uint8_t *>(m_bytes.constData()), std::size_t(m_bytes.size()))
                   != JXL_DEC_SUCCESS) {
            *error = damaged("JPEG XL");
            return false;
        }
        JxlDecoderCloseInput(m_dec.get());
        return true;
    }

    // Header, colour encoding and EXIF on the first pass; later passes only check them.
    bool readInfo(Decoded *out, QString *error)
    {
        JxlBasicInfo info{};
        if (JxlDecoderGetBasicInfo(m_dec.get(), &info) != JXL_DEC_SUCCESS) {
            *error = damaged("JPEG XL");
            return false;
        }
        if (m_haveInfo)
            return true;
        m_info = info;
        using Sample = Decoded::Sample;
        // Lossy files are coded in XYB: libjxl turns them into the original colour space when
        // it can describe it, and otherwise into linear sRGB, which 8 or 16-bit integers would
        // band and clip to the sRGB gamut. Floats keep both.
        const bool xyb = !info.uses_original_profile;
        out->sample = info.exponent_bits_per_sample > 0 || xyb ? (info.bits_per_sample <= 16 ? Sample::F16 : Sample::F32)
                      : info.bits_per_sample <= 8               ? Sample::U8
                                                                : Sample::U16;
        out->gray = info.num_color_channels == 1;
        const bool alpha = info.alpha_bits > 0;
        out->channels = (out->gray ? 1 : 3) + (alpha ? 1 : 0);
        if (!checkDimensions(info.xsize, info.ysize, int(info.num_color_channels), out->channels * out->sampleBytes(),
                             m_maxPixels, out, error))
            return false;
        out->alphaIndex = alpha ? out->channels - 1 : -1;
        out->sourceChannels = int(info.num_color_channels + info.num_extra_channels);
        out->bits = int(info.bits_per_sample);
        out->width = int(info.xsize);
        out->height = int(info.ysize);
        out->orientation = info.orientation >= 1 && info.orientation <= 8 ? int(info.orientation) : 1;
        out->codec = QStringLiteral("libjxl");
        const JxlDataType type = out->sample == Sample::U8    ? JXL_TYPE_UINT8
                                 : out->sample == Sample::U16 ? JXL_TYPE_UINT16
                                 : out->sample == Sample::F16 ? JXL_TYPE_FLOAT16
                                                              : JXL_TYPE_FLOAT;
        m_format = {uint32_t(out->channels), type, JXL_NATIVE_ENDIAN, 0};
        return true;
    }

    void finishExif(Decoded *out)
    {
        const std::vector<uint8_t> exif = m_exif.end(m_dec.get());
        if (exif.size() > 4) { // a 4-byte offset, then the TIFF header
            const std::size_t offset = qFromBigEndian<quint32>(exif.data());
            if (offset < exif.size() - 4) // orientation comes from the codestream; EXIF's is ignored
                out->camera = cameraFromExif(QByteArrayView(exif.data() + 4 + offset, qsizetype(exif.size() - 4 - offset)), nullptr);
        }
    }

    bool readFrame(Decoded *out, int *durationMs, QString *error)
    {
        const bool first = !m_haveInfo;
        bool haveFrame = false;
        for (;;) {
            switch (JxlDecoderProcessInput(m_dec.get())) {
            case JXL_DEC_BASIC_INFO:
                if (!readInfo(out, error))
                    return false;
                break;
            case JXL_DEC_COLOR_ENCODING:
                if (first && !readColour(m_dec.get(), &out->colour))
                    assumeDefault(!out->isInteger(), &out->colour);
                break;
            case JXL_DEC_FRAME: {
                JxlFrameHeader header{};
                if (JxlDecoderGetFrameHeader(m_dec.get(), &header) != JXL_DEC_SUCCESS) {
                    *error = damaged("JPEG XL");
                    return false;
                }
                const double tps = m_info.animation.tps_denominator > 0
                                       ? double(m_info.animation.tps_numerator) / m_info.animation.tps_denominator
                                       : 0.0;
                *durationMs = m_info.have_animation && tps > 0 ? playableMs(header.duration * 1000.0 / tps) : 0;
                if (header.is_last)
                    m_count = m_index + 1;
                break;
            }
            case JXL_DEC_NEED_IMAGE_OUT_BUFFER: {
                std::size_t bytes = 0;
                if (JxlDecoderImageOutBufferSize(m_dec.get(), &m_format, &bytes) != JXL_DEC_SUCCESS || bytes != frameBytes(*out)) {
                    *error = damaged("JPEG XL");
                    return false;
                }
                out->data.reset(new unsigned char[bytes]);
                if (JxlDecoderSetImageOutBuffer(m_dec.get(), &m_format, out->data.get(), bytes) != JXL_DEC_SUCCESS) {
                    *error = damaged("JPEG XL");
                    return false;
                }
                break;
            }
            case JXL_DEC_BOX: {
                finishExif(out);
                JxlBoxType type{};
                if (first && JxlDecoderGetBoxType(m_dec.get(), type, JXL_TRUE) == JXL_DEC_SUCCESS
                    && std::memcmp(type, "Exif", 4) == 0)
                    m_exif.begin(m_dec.get(), std::size_t(1) << 20);
                break;
            }
            case JXL_DEC_BOX_NEED_MORE_OUTPUT: m_exif.grow(m_dec.get()); break;
            case JXL_DEC_FULL_IMAGE:
                ++m_index;
                if (first) {
                    m_haveInfo = true;
                    m_layout = Decoded();
                    copyLayout(*out, &m_layout);
                }
                if (m_info.have_animation) {
                    finishExif(out);
                    return true;
                }
                haveFrame = true; // a still image: read on for EXIF boxes after the codestream
                break;
            case JXL_DEC_SUCCESS:
                finishExif(out);
                m_done = true;
                if (haveFrame)
                    m_count = 1;
                return haveFrame; // false without an error: the animation has ended
            case JXL_DEC_NEED_MORE_INPUT:
            case JXL_DEC_ERROR:
            default:
                *error = damaged("JPEG XL");
                return false;
            }
        }
    }

    QByteArray m_bytes; // the decoder reads from it
    qint64 m_maxPixels = 0;
    JxlDecoderPtr m_dec;
    JxlThreadParallelRunnerPtr m_runner;
    JxlBasicInfo m_info{};
    JxlPixelFormat m_format{};
    Decoded m_layout; // the first frame's layout, without samples
    bool m_haveInfo = false;
    bool m_done = false;
    int m_index = 0; // frames read since the start
    int m_count = 0;
    BoxContents m_exif;
};

// The gain map's box (`jhgm`, ISO/IEC 18181-2), found here so that only a file that has one is read for it; with its
// own header, as libjxl takes it to decompress its contents (`brob`). Empty when the file has none.
QByteArrayView gainMapBox(QByteArrayView file)
{
    if (!file.startsWith(QByteArrayView("\0\0\0\x0CJXL \r\n\x87\n", 12))) // a codestream alone has no boxes
        return {};
    while (file.size() >= 8) {
        quint64 size = qFromBigEndian<quint32>(file.data());
        qsizetype header = 8;
        if (size == 1 && file.size() >= 16) {
            size = qFromBigEndian<quint64>(file.data() + 8);
            header = 16;
        } else if (size == 0) { // to the end
            size = quint64(file.size());
        }
        if (size < quint64(header))
            break;
        const QByteArrayView box = file.first(qsizetype(std::min(size, quint64(file.size())))); // a file cut short
        const QByteArrayView type = box.sliced(4, 4);
        if (type == "jhgm" || (type == "brob" && box.sliced(header).startsWith("jhgm")))
            return box;
        file = file.sliced(box.size());
    }
    return {};
}

// What a box found by gainMapBox() holds, decompressed: no more than `most` bytes, or nothing.
std::vector<uint8_t> contents(QByteArrayView box, std::size_t most)
{
    // As the first box of a file, after the signature and the file type that every one begins with.
    QByteArray file("\0\0\0\x0CJXL \r\n\x87\n\0\0\0\x14" "ftypjxl \0\0\0\0jxl ", 32);
    file += box;
    const JxlDecoderPtr dec = JxlDecoderMake(nullptr);
    if (!dec || JxlDecoderSubscribeEvents(dec.get(), JXL_DEC_BOX) != JXL_DEC_SUCCESS
        || JxlDecoderSetDecompressBoxes(dec.get(), JXL_TRUE) != JXL_DEC_SUCCESS
        || JxlDecoderSetInput(dec.get(), reinterpret_cast<const uint8_t *>(file.constData()), std::size_t(file.size())) != JXL_DEC_SUCCESS)
        return {};
    BoxContents collected;
    for (;;) {
        switch (JxlDecoderProcessInput(dec.get())) {
        case JXL_DEC_BOX: {
            JxlBoxType type{};
            if (JxlDecoderGetBoxType(dec.get(), type, JXL_TRUE) == JXL_DEC_SUCCESS && std::memcmp(type, "jhgm", 4) == 0)
                collected.begin(dec.get(), most);
            break;
        }
        case JXL_DEC_BOX_NEED_MORE_OUTPUT: collected.grow(dec.get()); break;
        case JXL_DEC_NEED_MORE_INPUT: return collected.end(dec.get()); // for the image, which is not there
        default: return {};
        }
    }
}

// The parts of a gain map's box, in their order: its version, the metadata, the colour of the alternate version as
// the header of an image names it, or its compressed ICC profile, and the map, a codestream of its own. libjxl's own
// reader of them (JxlGainMapReadBundle) is declared by its headers but not in the library it installs (0.13.0).
struct GainMapBundle {
    quint8 version = 0;
    QByteArrayView metadata, colour, icc, codestream;

    bool read(QByteArrayView box)
    {
        const auto part = [&box](qsizetype lengthBytes, QByteArrayView *out) {
            if (box.size() < lengthBytes)
                return false;
            quint32 length = 0;
            for (const char c : box.first(lengthBytes))
                length = length << 8 | quint8(c);
            box = box.sliced(lengthBytes);
            if (quint64(box.size()) < length)
                return false;
            *out = box.first(qsizetype(length));
            box = box.sliced(qsizetype(length));
            return true;
        };
        if (box.isEmpty())
            return false;
        version = quint8(box.front());
        box = box.sliced(1);
        const bool ok = part(2, &metadata) && part(1, &colour) && part(4, &icc);
        codestream = box;
        return ok;
    }
};

// The colour a bundle names for the alternate version. Both forms are the ones a codestream's own header has, bit by
// bit, so libjxl reads them there: in the header of an image of 8 x 8 pixels that holds nothing else.
std::optional<Descriptor> alternateColour(const GainMapBundle &bundle)
{
    std::vector<uint8_t> header{0xFF, 0x0A};
    int free = 0; // bits of the last byte
    const auto put = [&](quint32 value, int bits) { // the lowest first
        for (; bits > 0; --bits, value >>= 1) {
            if (free == 0) {
                header.push_back(0);
                free = 8;
            }
            header.back() |= uint8_t((value & 1) << (8 - free--));
        }
    };
    const auto putAll = [&put](QByteArrayView bytes) {
        for (const char c : bytes)
            put(quint8(c), 8);
    };
    put(1, 1); // the size: small, 8 rows, as wide as high
    put(0, 5);
    put(1, 3);
    put(0, 1); // the metadata, not the default: no extra fields, 8 bits of integer, no more than 16 in the decoder,
    put(0, 1); // no extra channels, not XYB
    put(0, 1);
    put(0, 2);
    put(1, 1);
    put(0, 2);
    put(0, 1);
    if (!bundle.icc.isEmpty()) {
        put(0, 1); // the colour, not the default: an ICC profile, of an RGB image
        put(1, 1);
        put(0, 2);
        put(0, 2); // no extensions
        put(1, 1); // the default transforms
        putAll(bundle.icc);
    } else if (!bundle.colour.isEmpty()) {
        putAll(bundle.colour); // and zeros: no extensions, transforms without weights of their own
    } else {
        return std::nullopt;
    }
    header.resize(header.size() + 64); // the decoder reads ahead

    const JxlDecoderPtr dec = JxlDecoderMake(nullptr);
    Descriptor d;
    if (!dec || JxlDecoderSubscribeEvents(dec.get(), JXL_DEC_COLOR_ENCODING) != JXL_DEC_SUCCESS
        || JxlDecoderSetInput(dec.get(), header.data(), header.size()) != JXL_DEC_SUCCESS
        || JxlDecoderProcessInput(dec.get()) != JXL_DEC_COLOR_ENCODING || !readColour(dec.get(), &d))
        return std::nullopt;
    return d;
}

// The map's own image, for an image of `imagePixels` stored with `orientation`.
GainMap::Problem readGainMapImage(QByteArrayView codestream, qint64 imagePixels, int orientation, GainMap *map)
{
    using Problem = GainMap::Problem;
    const JxlDecoderPtr dec = JxlDecoderMake(nullptr);
    const JxlThreadParallelRunnerPtr runner = JxlThreadParallelRunnerMake(nullptr, JxlThreadParallelRunnerDefaultNumWorkerThreads());
    if (!codestream.startsWith("\xFF\x0A") || !dec || !runner
        || JxlDecoderSubscribeEvents(dec.get(), JXL_DEC_BASIC_INFO | JXL_DEC_COLOR_ENCODING | JXL_DEC_FULL_IMAGE) != JXL_DEC_SUCCESS
        || JxlDecoderSetParallelRunner(dec.get(), JxlThreadParallelRunner, runner.get()) != JXL_DEC_SUCCESS
        || JxlDecoderSetKeepOrientation(dec.get(), JXL_TRUE) != JXL_DEC_SUCCESS
        || JxlDecoderSetInput(dec.get(), reinterpret_cast<const uint8_t *>(codestream.data()), std::size_t(codestream.size()))
               != JXL_DEC_SUCCESS)
        return Problem::Image;
    JxlDecoderCloseInput(dec.get());
    JxlBasicInfo info{};
    JxlPixelFormat format{};
    for (;;) {
        switch (JxlDecoderProcessInput(dec.get())) {
        case JXL_DEC_BASIC_INFO: {
            if (JxlDecoderGetBasicInfo(dec.get(), &info) != JXL_DEC_SUCCESS)
                return Problem::Image;
            // The map lies over the image as stored, turned with it. One turned on its own says what nothing defines.
            if (info.have_animation || (info.orientation != JXL_ORIENT_IDENTITY && int(info.orientation) != orientation)
                || info.xsize > quint32(std::numeric_limits<int>::max()) || info.ysize > quint32(std::numeric_limits<int>::max()))
                return Problem::Unsupported;
            map->width = int(info.xsize);
            map->height = int(info.ysize);
            map->channels = int(info.num_color_channels);
            // A lossy map's samples fall between two of its own steps, and libjxl dithers what it writes in 8 bits.
            map->sampleBytes = info.bits_per_sample > 8 || !info.uses_original_profile ? 2 : 1;
            format = {info.num_color_channels, map->sampleBytes == 2 ? JXL_TYPE_UINT16 : JXL_TYPE_UINT8, JXL_NATIVE_ENDIAN, 0};
            if (const Problem problem = map->oversize(imagePixels); problem != Problem::None)
                return problem;
            break;
        }
        case JXL_DEC_COLOR_ENCODING: {
            // The gain is in the samples as they were encoded: a lossy map's come back in their own encoding only
            // where libjxl can name it, not through an ICC profile.
            JxlColorEncoding own{}, given{};
            if (!info.uses_original_profile
                && (JxlDecoderGetColorAsEncodedProfile(JXL_COLOR_ARGS(dec.get(), JXL_COLOR_PROFILE_TARGET_ORIGINAL), &own) != JXL_DEC_SUCCESS
                    || JxlDecoderGetColorAsEncodedProfile(JXL_COLOR_ARGS(dec.get(), JXL_COLOR_PROFILE_TARGET_DATA), &given) != JXL_DEC_SUCCESS
                    || own.transfer_function != given.transfer_function || own.primaries != given.primaries))
                return Problem::Unsupported;
            break;
        }
        case JXL_DEC_NEED_IMAGE_OUT_BUFFER: {
            std::size_t bytes = 0;
            if (JxlDecoderImageOutBufferSize(dec.get(), &format, &bytes) != JXL_DEC_SUCCESS || qint64(bytes) != map->bytes())
                return Problem::Image;
            map->samples.reset(new unsigned char[bytes]);
            if (JxlDecoderSetImageOutBuffer(dec.get(), &format, map->samples.get(), bytes) != JXL_DEC_SUCCESS)
                return Problem::Image;
            break;
        }
        case JXL_DEC_FULL_IMAGE: return Problem::None;
        default: return Problem::Image;
        }
    }
}

// The gain map in a box of gainMapBox(), for the image in `image`; null, and why, when it cannot be used.
std::shared_ptr<const GainMap> readGainMap(QByteArrayView box, qsizetype fileSize, const Decoded &image, GainMap::Problem *problem)
{
    using Problem = GainMap::Problem;
    // Brotli can make gigabytes of a few bytes; a real map's codestream does not shrink.
    const std::vector<uint8_t> bytes = contents(box, std::size_t(fileSize) + (std::size_t(1) << 20));
    GainMapBundle bundle;
    auto map = std::make_shared<GainMap>();
    bool unsupported = false;
    if (!bundle.read(QByteArrayView(bytes.data(), qsizetype(bytes.size())))) {
        *problem = Problem::Metadata;
    } else if (bundle.version != 0) {
        *problem = Problem::Unsupported;
    } else if (!GainMap::parseIso(bundle.metadata, map.get(), &unsupported)) {
        *problem = unsupported ? Problem::Unsupported : Problem::Metadata;
    } else {
        if (!map->inBasePrimaries)
            map->alternateColour = alternateColour(bundle);
        *problem = readGainMapImage(bundle.codestream, qint64(image.width) * image.height, image.orientation, map.get());
    }
    return *problem == Problem::None ? map : nullptr;
}

} // namespace
#undef JXL_COLOR_ARGS
#endif // IMAGEVIEWER_HAVE_LIBJXL

bool decodeJxl(QByteArray bytes, qint64 maxPixels, Decoded *out, QString *error, std::unique_ptr<FrameReader> *frames, bool gainMap)
{
#ifdef IMAGEVIEWER_HAVE_LIBJXL
    const QByteArray file = gainMap ? bytes : QByteArray(); // shared, not copied
    const QByteArrayView box = gainMapBox(file);
    std::unique_ptr<JxlFrames> reader = JxlFrames::open(std::move(bytes), box.isEmpty() ? maxPixels : maxPixelsOfTwo(maxPixels), out, error);
    if (!reader)
        return false;
    if (!box.isEmpty() && !reader->isAnimated()) {
        try {
            out->gainMap = readGainMap(box, file.size(), *out, &out->gainMapProblem);
        } catch (const std::bad_alloc &) {
            out->gainMapProblem = GainMap::Problem::Memory;
        }
    }
    if (frames && reader->isAnimated())
        *frames = std::move(reader);
    return true;
#else
    Q_UNUSED(bytes);
    Q_UNUSED(maxPixels);
    Q_UNUSED(out);
    Q_UNUSED(frames);
    Q_UNUSED(gainMap);
    *error = damaged("JPEG XL");
    return false;
#endif
}

QString jxlVersion()
{
#ifdef IMAGEVIEWER_HAVE_LIBJXL
    const uint32_t v = JxlDecoderVersion(); // major * 1000000 + minor * 1000 + patch
    return QStringLiteral("%1.%2.%3").arg(v / 1000000).arg(v / 1000 % 1000).arg(v % 1000);
#else
    return {};
#endif
}
