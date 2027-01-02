// Back ends that parse the file from memory (decision D-38): libwebp (WebP, its ICC profile and
// animation) and our Softimage PIC reader (D-45); JPEG XL is in jxl.cpp, APNG in apng.cpp.
// Shared helpers are in decoders.cpp.
#include "decoders.h"

#include <QCoreApplication>
#include <QtEndian>

#include <algorithm>
#include <cstring>
#include <vector>

#ifdef IMAGEVIEWER_HAVE_LIBWEBP
#include <webp/demux.h>
#endif

namespace {

#ifdef IMAGEVIEWER_HAVE_LIBWEBP
// A WebP file, 8-bit straight RGBA, with the ICC profile and EXIF it carries (OpenImageIO
// assumes sRGB); an animation's frames come composited by libwebp.
class WebPFrames final : public FrameReader {
public:
    // For a `thumbnail`, a still image comes in `first` without a reader of frames (D-176).
    static std::unique_ptr<WebPFrames> open(QByteArray bytes, qint64 maxPixels, Decoded *first, QString *error,
                                            bool thumbnail = false)
    {
        std::unique_ptr<WebPFrames> reader(new WebPFrames(std::move(bytes)));
        if (!reader->start(maxPixels, first, error, thumbnail))
            return nullptr;
        if (first->data)
            return reader;
        if (!reader->next(first, &first->durationMs, error)) {
            if (error->isEmpty())
                *error = damaged("WebP");
            return nullptr;
        }
        return reader;
    }

    bool isAnimated() const { return m_info.frame_count > 1; }

    bool next(Decoded *out, int *durationMs, QString *error) override
    {
        if (!WebPAnimDecoderHasMoreFrames(m_decoder.get()))
            return false;
        uint8_t *frame = nullptr;
        int timestamp = 0; // when this frame ends, in ms from the start
        if (!WebPAnimDecoderGetNext(m_decoder.get(), &frame, &timestamp) || !frame) {
            *error = damaged("WebP");
            return false;
        }
        copyLayout(m_layout, out);
        const std::size_t bytes = frameBytes(m_layout);
        out->data.reset(new unsigned char[bytes]);
        std::memcpy(out->data.get(), frame, bytes);
        *durationMs = isAnimated() ? playableMs(timestamp - m_previousTimestamp) : 0;
        m_previousTimestamp = timestamp;
        return true;
    }

    bool rewind(QString *) override
    {
        WebPAnimDecoderReset(m_decoder.get());
        m_previousTimestamp = 0;
        return true;
    }

    int frameCount() const override { return int(m_info.frame_count); }
    int loopCount() const override { return int(m_info.loop_count); }

private:
    explicit WebPFrames(QByteArray bytes) : m_bytes(std::move(bytes)), m_decoder(nullptr, WebPAnimDecoderDelete) {}

    // A still image's pixels straight from the decoder: the animation decoder composes them on a canvas of
    // four channels and copies it out, half of the time. False, with nothing in `first`, for an animation, an
    // image that does not fill the canvas or one that cannot be read, which go through that decoder.
    bool readStill(const WebPDemuxer *demux, Decoded *first)
    {
        WebPIterator frame;
        if (WebPDemuxGetI(demux, WEBP_FF_FRAME_COUNT) != 1 || !WebPDemuxGetFrame(demux, 1, &frame))
            return false;
        const std::unique_ptr<WebPIterator, void (*)(WebPIterator *)> release(&frame, WebPDemuxReleaseIterator);
        WebPDecoderConfig config;
        if (frame.x_offset != 0 || frame.y_offset != 0 || frame.width != m_layout.width || frame.height != m_layout.height
            || !frame.complete || !WebPInitDecoderConfig(&config))
            return false;
        const int channels = m_layout.alphaIndex >= 0 ? 4 : 3;
        const std::size_t row = std::size_t(m_layout.width) * std::size_t(channels), size = row * std::size_t(m_layout.height);
        std::unique_ptr<unsigned char[]> pixels(new unsigned char[size]);
        config.options.use_threads = 1;
        config.output.colorspace = channels == 4 ? MODE_RGBA : MODE_RGB; // straight alpha
        config.output.is_external_memory = 1;
        config.output.u.RGBA = {pixels.get(), int(row), size};
        if (WebPDecode(frame.fragment.bytes, frame.fragment.size, &config) != VP8_STATUS_OK)
            return false;
        first->channels = channels;
        first->data = std::move(pixels);
        return true;
    }

    bool start(qint64 maxPixels, Decoded *first, QString *error, bool thumbnail)
    {
        const QString invalid = damaged("WebP");
        const WebPData data{reinterpret_cast<const uint8_t *>(m_bytes.constData()), std::size_t(m_bytes.size())};
        std::unique_ptr<WebPDemuxer, void (*)(WebPDemuxer *)> demux(WebPDemux(&data), WebPDemuxDelete);
        if (!demux) {
            *error = invalid;
            return false;
        }
        const int w = int(WebPDemuxGetI(demux.get(), WEBP_FF_CANVAS_WIDTH));
        const int h = int(WebPDemuxGetI(demux.get(), WEBP_FF_CANVAS_HEIGHT));
        const uint32_t flags = WebPDemuxGetI(demux.get(), WEBP_FF_FORMAT_FLAGS);
        if (!checkDimensions(w, h, 4, 4, maxPixels, first, error))
            return false;
        WebPChunkIterator chunk;
        if ((flags & ICCP_FLAG) && WebPDemuxGetChunk(demux.get(), "ICCP", 1, &chunk)) {
            describeIcc(QByteArray(reinterpret_cast<const char *>(chunk.chunk.bytes), qsizetype(chunk.chunk.size)), &first->colour);
            WebPDemuxReleaseChunkIterator(&chunk);
        } else {
            assumeDefault(false, &first->colour); // the WebP specification's default
        }
        if ((flags & EXIF_FLAG) && WebPDemuxGetChunk(demux.get(), "EXIF", 1, &chunk)) {
            QByteArrayView exif(chunk.chunk.bytes, qsizetype(chunk.chunk.size));
            if (exif.startsWith(QByteArrayView("Exif\0\0", 6))) // a literal's view stops at the first NUL
                exif = exif.sliced(6);
            first->camera = cameraFromExif(exif, &first->orientation);
            WebPDemuxReleaseChunkIterator(&chunk);
        }

        first->width = w;
        first->height = h;
        first->sample = Decoded::Sample::U8;
        first->channels = 4;
        first->alphaIndex = (flags & ALPHA_FLAG) ? 3 : -1;
        first->sourceChannels = (flags & ALPHA_FLAG) ? 4 : 3;
        first->bits = 8;
        first->codec = QStringLiteral("libwebp");
        copyLayout(*first, &m_layout);
        if (thumbnail && readStill(demux.get(), first))
            return true;

        WebPAnimDecoderOptions options;
        if (!WebPAnimDecoderOptionsInit(&options)) {
            *error = invalid;
            return false;
        }
        options.color_mode = MODE_RGBA; // straight alpha
        options.use_threads = 1;
        m_decoder.reset(WebPAnimDecoderNew(&data, &options));
        if (!m_decoder || !WebPAnimDecoderGetInfo(m_decoder.get(), &m_info) || int(m_info.canvas_width) != w
            || int(m_info.canvas_height) != h) {
            *error = invalid;
            return false;
        }
        return true;
    }

    QByteArray m_bytes; // libwebp reads from it
    std::unique_ptr<WebPAnimDecoder, void (*)(WebPAnimDecoder *)> m_decoder;
    WebPAnimInfo m_info{};
    Decoded m_layout;
    int m_previousTimestamp = 0;
};
#endif // IMAGEVIEWER_HAVE_LIBWEBP

// Softimage PIC (D-45), read here because OpenImageIO's reader crashes on a truncated file. A
// 104-byte header (big-endian), then channel packets of 4 bytes (another packet follows, bits
// per sample, encoding, channel mask R 0x80 G 0x40 B 0x20 A 0x10), then the scanlines from the
// top, each holding every packet's channels in packet order. Encodings: 0 raw; 1 runs of a
// count (1-255) and one pixel; 2 mixed, where a count byte c < 128 is followed by c + 1 raw
// pixels, 128 by a 16-bit count and one pixel, and c > 128 by one pixel repeated c - 127 times.
// Every read is checked against the file; a run may not leave its scanline.
bool decodeSoftimage(const QByteArray &bytes, qint64 maxPixels, Decoded *out, QString *error)
{
    const QString invalid = damaged("Softimage PIC");
    const auto *p = reinterpret_cast<const unsigned char *>(bytes.constData());
    const qsizetype size = bytes.size();
    constexpr qsizetype kHeaderBytes = 104;
    if (size < kHeaderBytes + 4 || std::memcmp(p, "\x53\x80\xF6\x34", 4) != 0 || std::memcmp(p + 88, "PICT", 4) != 0) {
        *error = invalid;
        return false;
    }
    const int w = qFromBigEndian<quint16>(p + 92);
    const int h = qFromBigEndian<quint16>(p + 94);
    struct Packet {
        int encoding;
        int channels[4]; // destination channels, R G B A order
        int count;
    };
    std::vector<Packet> packets;
    bool alpha = false;
    qsizetype at = kHeaderBytes;
    for (bool more = true; more;) {
        if (at + 4 > size || packets.size() >= 8) {
            *error = invalid;
            return false;
        }
        const unsigned char *q = p + at;
        at += 4;
        more = q[0] != 0;
        Packet packet{q[2], {}, 0};
        for (int c = 0; c < 4; ++c)
            if (q[3] & (0x80 >> c))
                packet.channels[packet.count++] = c;
        if (q[1] != 8 || packet.encoding > 2 || packet.count == 0 || (q[3] & 0x0F)) {
            *error = invalid; // 8 bits per sample is all the format's writers produce
            return false;
        }
        alpha = alpha || (q[3] & 0x10);
        packets.push_back(packet);
    }
    if (!checkDimensions(w, h, alpha ? 4 : 3, 4, maxPixels, out, error))
        return false;

    const int channels = alpha ? 4 : 3;
    const std::size_t rowBytes = std::size_t(w) * channels;
    out->data.reset(new unsigned char[rowBytes * h]);
    std::memset(out->data.get(), 0, rowBytes * h); // a colour channel no packet holds stays 0
    for (int y = 0; y < h; ++y) {
        unsigned char *row = out->data.get() + rowBytes * y;
        for (const Packet &packet : packets) {
            const auto pixelAt = [&](int x, const unsigned char *src) {
                for (int i = 0; i < packet.count; ++i)
                    row[std::size_t(x) * channels + packet.channels[i]] = src[i];
            };
            int x = 0;
            while (x < w) {
                int run = 0;
                bool raw = packet.encoding == 0;
                if (raw) {
                    run = w;
                } else {
                    if (at >= size) {
                        *error = invalid;
                        return false;
                    }
                    const int c = p[at++];
                    if (packet.encoding == 1) {
                        run = c;
                    } else if (c < 128) {
                        run = c + 1;
                        raw = true;
                    } else if (c == 128) {
                        if (at + 2 > size) {
                            *error = invalid;
                            return false;
                        }
                        run = qFromBigEndian<quint16>(p + at);
                        at += 2;
                    } else {
                        run = c - 127;
                    }
                }
                const qsizetype need = qsizetype(raw ? run : 1) * packet.count;
                if (run <= 0 || run > w - x || need > size - at) {
                    *error = invalid;
                    return false;
                }
                for (int i = 0; i < run; ++i)
                    pixelAt(x + i, p + at + (raw ? qsizetype(i) * packet.count : 0));
                at += need;
                x += run;
            }
        }
    }
    out->width = w;
    out->height = h;
    out->sample = Decoded::Sample::U8;
    out->channels = channels;
    out->sourceChannels = channels;
    out->alphaIndex = alpha ? 3 : -1;
    out->bits = 8;
    out->codec = QStringLiteral("ImageViewer (Softimage PIC)");
    assumeDefault(false, &out->colour);
    return true;
}

} // namespace

bool codecAvailable(Decoder decoder)
{
    switch (decoder) {
    case Decoder::Jxl:
#ifdef IMAGEVIEWER_HAVE_LIBJXL
        return true;
#else
        return false;
#endif
    case Decoder::WebP:
#ifdef IMAGEVIEWER_HAVE_LIBWEBP
        return true;
#else
        return false;
#endif
    case Decoder::Apng:
    case Decoder::Softimage: return true;
    case Decoder::OpenImageIO:
    case Decoder::Heif:
    case Decoder::Qt:
    case Decoder::GraphicsMagick:
    case Decoder::Svg:
    case Decoder::System: break;
    }
    return false;
}

bool decodeCodec(Decoder decoder, QByteArray bytes, qint64 maxPixels, Decoded *out, QString *error,
                 std::unique_ptr<FrameReader> *frames, const DecodeOptions &options)
{
    switch (decoder) {
    case Decoder::Jxl: return decodeJxl(std::move(bytes), maxPixels, out, error, frames, options.gainMap);
#ifdef IMAGEVIEWER_HAVE_LIBWEBP
    case Decoder::WebP: {
        std::unique_ptr<WebPFrames> reader = WebPFrames::open(std::move(bytes), maxPixels, out, error, options.preview && !frames);
        if (!reader)
            return false;
        if (frames && reader->isAnimated())
            *frames = std::move(reader);
        return true;
    }
#endif
    case Decoder::Apng: return decodeApng(std::move(bytes), maxPixels, out, error, frames);
    case Decoder::Softimage: return decodeSoftimage(bytes, maxPixels, out, error);
    default: break;
    }
    *error = damaged("?");
    return false;
}

QString webpVersion()
{
#ifdef IMAGEVIEWER_HAVE_LIBWEBP
    const int v = WebPGetDecoderVersion(); // 0xMMmmpp
    return QStringLiteral("%1.%2.%3").arg(v >> 16 & 0xff).arg(v >> 8 & 0xff).arg(v & 0xff);
#else
    return {};
#endif
}
