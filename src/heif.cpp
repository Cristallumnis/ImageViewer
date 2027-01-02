// AVIF image sequences through libheif's track API (libheif 1.23 or later; decision D-38), an AVIF grid's
// tiles for a thumbnail (D-176), an AVIF still's gain map (D-183) and a HEIC's (D-186), whose pixels the system decodes.
// Still AVIF images go through OpenImageIO; this reader plays the files whose "ftyp" box
// names an image sequence ("avis"), as browsers do when a file has both. The colour of a
// still image comes from libheif too: OpenImageIO reads no ICC profile from HEIF files.
#include "decoders.h"

#include <QThread>
#include <QtEndian>

#include <algorithm>
#include <cstring>
#include <memory>
#include <vector>

#ifdef IMAGEVIEWER_HAVE_LIBHEIF
#include <libheif/heif.h>
#ifdef LIBHEIF_HAVE_VERSION
#if LIBHEIF_HAVE_VERSION(1, 23, 0) // sequences, repetitions, nclx passthrough
#define IMAGEVIEWER_HEIF_SEQUENCES
#include <libheif/heif_entity_groups.h>
#include <libheif/heif_items.h>
#include <libheif/heif_sequences.h>
#include <libheif/heif_tiling.h>
#endif
#endif
#endif

namespace {

#ifdef IMAGEVIEWER_HAVE_LIBHEIF
using color::Descriptor;

// The colour of decoded RGB samples from an nclx box or AV1 colour description (D-22).
bool describeNclx(const heif_color_profile_nclx &nclx, Descriptor *d)
{
    // Full range, whatever the file's flag: libheif expands narrow-range YCbCr into full-range RGB.
    return describeCicp(int(nclx.color_primaries), int(nclx.transfer_characteristics), int(nclx.matrix_coefficients),
                        nclx.full_range_flag ? 1 : 0, true, d);
}

// CICP first, then an ICC profile, from the file's primary image (D-22); false when it carries
// neither. libheif keeps both colour boxes of an item, which encoders write together.
bool describeHandle(heif_context *context, Descriptor *d)
{
    heif_image_handle *handle = nullptr;
    if (heif_context_get_primary_image_handle(context, &handle).code != heif_error_Ok || !handle)
        return false;
    bool known = false;
    heif_color_profile_nclx *nclx = nullptr;
    if (heif_image_handle_get_nclx_color_profile(handle, &nclx).code == heif_error_Ok && nclx) {
        known = describeNclx(*nclx, d);
        heif_nclx_color_profile_free(nclx);
    }
    const std::size_t size = known ? 0 : heif_image_handle_get_raw_color_profile_size(handle);
    if (size > 0 && size < std::size_t(kMaxIccBytes)) {
        QByteArray icc(qsizetype(size), Qt::Uninitialized);
        if (heif_image_handle_get_raw_color_profile(handle, icc.data()).code == heif_error_Ok) {
            describeIcc(icc, d);
            known = true;
        }
    }
    heif_image_handle_release(handle);
    return known;
}
#endif // IMAGEVIEWER_HAVE_LIBHEIF

#ifdef IMAGEVIEWER_HEIF_SEQUENCES
// CICP first, then an ICC profile; false when the image carries neither.
bool describeImage(const heif_image *image, Descriptor *d)
{
    heif_color_profile_nclx *nclx = nullptr;
    if (heif_image_get_color_profile_type(image) == heif_color_profile_type_nclx
        && heif_image_get_nclx_color_profile(image, &nclx).code == heif_error_Ok && nclx) {
        const bool known = describeNclx(*nclx, d);
        heif_nclx_color_profile_free(nclx);
        if (known)
            return true;
    }
    const std::size_t size = heif_image_get_raw_color_profile_size(image);
    if (size > 0 && size < std::size_t(kMaxIccBytes)) {
        QByteArray icc(qsizetype(size), Qt::Uninitialized);
        if (heif_image_get_raw_color_profile(image, icc.data()).code == heif_error_Ok) {
            describeIcc(icc, d);
            return true;
        }
    }
    return false;
}

using ImagePtr = std::unique_ptr<heif_image, decltype(&heif_image_release)>;

// Samples of `bits` significant bits (10 or 12), little endian, widened to the full 16-bit range.
void widen(const uint8_t *from, std::size_t rowBytes, int bits, unsigned char *to)
{
    const quint32 max = (quint32(1) << bits) - 1;
    for (std::size_t i = 0; i < rowBytes; i += 2) {
        const quint32 v = std::min<quint32>(quint32(from[i]) | quint32(from[i + 1]) << 8, max);
        const quint16 wide = quint16((v * 65535u + max / 2) / max);
        std::memcpy(to + i, &wide, 2);
    }
}

// The frames of an AVIF sequence at their native depth (8 bits, or 10 and 12 widened to
// 16), straight alpha unless the file says otherwise. libheif plays the media once
// (its edit list ignored); the Animation class loops.
class HeifFrames final : public FrameReader {
public:
    static std::unique_ptr<HeifFrames> open(QByteArray bytes, qint64 maxPixels, Decoded *first, QString *error)
    {
        std::unique_ptr<HeifFrames> reader(new HeifFrames(std::move(bytes)));
        if (!reader->start(maxPixels, first, error))
            return nullptr;
        if (!reader->next(first, &first->durationMs, error)) {
            if (error->isEmpty())
                *error = damaged("AVIF");
            return nullptr;
        }
        return reader;
    }

    bool next(Decoded *out, int *durationMs, QString *error) override
    {
        heif_image *raw = nullptr;
        const heif_error result = heif_track_decode_next_image(m_track.get(), &raw, heif_colorspace_RGB,
                                                               m_wide ? heif_chroma_interleaved_RRGGBBAA_LE
                                                                      : heif_chroma_interleaved_RGBA,
                                                               m_options.get());
        ImagePtr image(raw, heif_image_release);
        if (result.code == heif_error_End_of_sequence) {
            m_count = m_index;
            return false;
        }
        size_t stride = 0;
        const uint8_t *plane = image && result.code == heif_error_Ok
                                   ? heif_image_get_plane_readonly2(image.get(), heif_channel_interleaved, &stride)
                                   : nullptr;
        const int bits = image ? heif_image_get_bits_per_pixel_range(image.get(), heif_channel_interleaved) : 0;
        if (!plane || heif_image_get_primary_width(image.get()) != m_layout.width
            || heif_image_get_primary_height(image.get()) != m_layout.height || bits <= 0 || bits > 16
            || stride < std::size_t(m_layout.width) * 4 * std::size_t(m_layout.sampleBytes())) {
            *error = damaged("AVIF");
            return false;
        }
        copyLayout(m_layout, out);
        out->associatedAlpha = m_layout.alphaIndex >= 0 && heif_image_is_premultiplied_alpha(image.get());
        const std::size_t rowBytes = std::size_t(m_layout.width) * 4 * std::size_t(m_layout.sampleBytes());
        out->data.reset(new unsigned char[rowBytes * std::size_t(m_layout.height)]);
        for (int y = 0; y < m_layout.height; ++y) {
            const uint8_t *from = plane + std::size_t(y) * stride;
            unsigned char *to = out->data.get() + std::size_t(y) * rowBytes;
            if (!m_wide) {
                std::memcpy(to, from, rowBytes);
                continue;
            }
            widen(from, rowBytes, bits, to);
        }
        const quint64 ticks = heif_image_get_duration(image.get());
        *durationMs = playableMs(double(ticks) * 1000.0 / m_timescale);
        ++m_index;
        return true;
    }

    bool rewind(QString *error) override
    {
        // libheif has no way back to the first sample: open the track again.
        if (!openTrack()) {
            *error = damaged("AVIF");
            return false;
        }
        m_index = 0;
        return true;
    }

    int frameCount() const override { return m_count; }
    int loopCount() const override { return m_loops; }

private:
    explicit HeifFrames(QByteArray bytes)
        : m_bytes(std::move(bytes))
        , m_context(nullptr, heif_context_free)
        , m_track(nullptr, heif_track_release)
        , m_options(heif_decoding_options_alloc(), heif_decoding_options_free)
    {
    }

    bool openTrack()
    {
        m_track.reset();
        m_context.reset(heif_context_alloc());
        // libheif's own limit on frame size: the size the track declares is not checked
        // against the frames it holds, which are what gets decoded.
        if (m_context)
            if (heif_security_limits *limits = heif_context_get_security_limits(m_context.get()))
                limits->max_image_size_pixels = std::min<uint64_t>(limits->max_image_size_pixels, uint64_t(m_pixelLimit));
        if (!m_context
            || heif_context_read_from_memory_without_copy(m_context.get(), m_bytes.constData(), std::size_t(m_bytes.size()),
                                                          nullptr)
                       .code
                   != heif_error_Ok
            || !heif_context_has_sequence(m_context.get()))
            return false;
        m_track.reset(heif_context_get_track(m_context.get(), 0)); // the first visual track
        return m_track != nullptr;
    }

    bool start(qint64 maxPixels, Decoded *first, QString *error)
    {
        const QString invalid = damaged("AVIF");
        m_pixelLimit = maxPixels > 0 ? std::min(maxPixels, kMaxPixels) : kMaxPixels;
        if (!m_options || !openTrack()) {
            *error = invalid;
            return false;
        }
        m_options->ignore_sequence_editlist = 1;            // one pass; loops are ours
        m_options->output_image_nclx_profile_passthrough = 1; // keep the file's colour, not sRGB
        uint16_t w = 0, h = 0;
        m_timescale = heif_track_get_timescale(m_track.get());
        if (heif_track_get_image_resolution(m_track.get(), &w, &h).code != heif_error_Ok || m_timescale == 0) {
            *error = invalid;
            return false;
        }
        if (!checkDimensions(w, h, 4, 8, maxPixels, first, error))
            return false;
        // The depth of the coded samples, from the first frame as coded: asking libheif for
        // 16-bit RGB would turn an 8-bit file into 10-bit samples.
        heif_image *raw = nullptr;
        const heif_error coded = heif_track_decode_next_image(m_track.get(), &raw, heif_colorspace_undefined,
                                                              heif_chroma_undefined, m_options.get());
        ImagePtr image(raw, heif_image_release);
        if (coded.code != heif_error_Ok || !image || heif_image_get_primary_width(image.get()) != w
            || heif_image_get_primary_height(image.get()) != h) {
            *error = invalid; // also a frame of another size than the track declares
            return false;
        }
        const heif_channel channel = heif_image_get_colorspace(image.get()) == heif_colorspace_RGB
                                             && heif_image_has_channel(image.get(), heif_channel_interleaved)
                                         ? heif_channel_interleaved
                                     : heif_image_get_colorspace(image.get()) == heif_colorspace_RGB ? heif_channel_R
                                                                                                      : heif_channel_Y;
        const int bits = heif_image_get_bits_per_pixel_range(image.get(), channel);
        if (bits <= 0 || bits > 16) {
            *error = invalid;
            return false;
        }
        if (!describeImage(image.get(), &first->colour) && !describeHandle(m_context.get(), &first->colour))
            assumeDefault(false, &first->colour);
        image.reset();
        const bool alpha = heif_track_has_alpha_channel(m_track.get()) != 0;
        // Files without an edit list read as one pass, which is also how libheif reports an
        // explicit single pass; like browsers, both loop forever. Unknown patterns too.
        const uint32_t repetitions = heif_track_get_number_of_repetitions(m_track.get());
        m_loops = repetitions <= 1 || repetitions == heif_sequence_track_number_of_repetitions_infinite
                      ? 0
                      : int(std::min<uint32_t>(repetitions, 65535));
        if (!openTrack()) { // back before the first frame
            *error = invalid;
            return false;
        }
        m_wide = bits > 8;
        first->width = w;
        first->height = h;
        first->sample = m_wide ? Decoded::Sample::U16 : Decoded::Sample::U8;
        first->channels = 4;
        first->alphaIndex = alpha ? 3 : -1;
        first->sourceChannels = alpha ? 4 : 3;
        first->bits = bits;
        first->codec = QStringLiteral("libheif (sequence)");
        copyLayout(*first, &m_layout);
        return true;
    }

    QByteArray m_bytes; // libheif reads from it without copying
    std::unique_ptr<heif_context, decltype(&heif_context_free)> m_context;
    std::unique_ptr<heif_track, decltype(&heif_track_release)> m_track;
    std::unique_ptr<heif_decoding_options, decltype(&heif_decoding_options_free)> m_options;
    Decoded m_layout;
    uint32_t m_timescale = 1;
    qint64 m_pixelLimit = kMaxPixels;
    bool m_wide = false;
    int m_index = 0;
    int m_count = 0;
    int m_loops = 0;
};

// The tiles of an AVIF still made of a grid of them, decoded on several threads at once (D-176): 54 of
// 1856 x 1856 in a 180-megapixel photograph. libheif serialises what is decoded through one context, so
// each thread has its own, all on the same bytes; a tile's own decoding is single-threaded.
class HeifTiles final : public PieceReader {
public:
    // False for an image that is not worth it or not certain to come out as read whole.
    static std::unique_ptr<HeifTiles> open(QByteArray bytes, int side, qint64 maxPixels, Decoded *out)
    {
        std::unique_ptr<HeifTiles> reader(new HeifTiles(std::move(bytes)));
        return reader->start(side, maxPixels, out) ? std::move(reader) : nullptr;
    }

    Read next(Decoded *piece, QPoint *at) override
    {
        quint32 index = 0;
        std::unique_ptr<File> file;
        {
            const QMutexLocker lock(&m_mutex);
            if (m_next >= quint64(m_tiling.num_columns) * m_tiling.num_rows)
                return Read::End;
            index = quint32(m_next++);
            if (!m_idle.empty()) {
                file = std::move(m_idle.back());
                m_idle.pop_back();
            }
        }
        if (!file)
            file = File::open(m_bytes);
        if (!file || !decode(*file, index % m_tiling.num_columns, index / m_tiling.num_columns, piece, at))
            return Read::Failed;
        const QMutexLocker lock(&m_mutex);
        m_idle.push_back(std::move(file));
        return Read::Piece;
    }

    int threads() const override { return std::min(QThread::idealThreadCount(), kMostThreads); }

private:
    // One reading of the file's boxes.
    struct File {
        static std::unique_ptr<File> open(const QByteArray &bytes)
        {
            auto file = std::make_unique<File>();
            if (!file->context)
                return nullptr;
            heif_context_set_max_decoding_threads(file->context.get(), 0);
            heif_image_handle *primary = nullptr;
            if (heif_context_read_from_memory_without_copy(file->context.get(), bytes.constData(), std::size_t(bytes.size()),
                                                           nullptr).code != heif_error_Ok
                || heif_context_get_primary_image_handle(file->context.get(), &primary).code != heif_error_Ok)
                return nullptr;
            file->handle.reset(primary);
            return file;
        }
        std::unique_ptr<heif_context, decltype(&heif_context_free)> context{heif_context_alloc(), heif_context_free};
        std::unique_ptr<heif_image_handle, decltype(&heif_image_handle_release)> handle{nullptr, heif_image_handle_release};
    };

    explicit HeifTiles(QByteArray bytes) : m_bytes(std::move(bytes)) {}

    bool start(int side, qint64 maxPixels, Decoded *out)
    {
        std::unique_ptr<File> file = File::open(m_bytes);
        if (!file || heif_image_handle_get_image_tiling(file->handle.get(), 1, &m_tiling).code != heif_error_Ok)
            return false;
        const heif_image_tiling &t = m_tiling;
        const quint64 tiles = quint64(t.num_columns) * t.num_rows;
        if (tiles < 2 || std::max(t.image_width, t.image_height) <= quint32(side) || t.tile_width == 0 || t.tile_height == 0
            || t.number_of_extra_dimensions > 0)
            return false;
        // A cropped image's (clean aperture) layout names the size before the crop: read whole.
        if (t.image_width != quint32(heif_image_handle_get_width(file->handle.get()))
            || t.image_height != quint32(heif_image_handle_get_height(file->handle.get())))
            return false;
        // The last column and row of a grid reach past the image; turned or mirrored, they come first. There
        // libheif 1.23 gives as offset what is seen of that tile, not what is cut from it.
        const auto cut = [](quint32 offset, quint64 tilesAlong, quint32 tile, quint32 image) {
            return offset == 0 ? 0 : quint32(std::max<qint64>(qint64(tilesAlong * tile) - image, 0));
        };
        m_tiling.left_offset = cut(t.left_offset, t.num_columns, t.tile_width, t.image_width);
        m_tiling.top_offset = cut(t.top_offset, t.num_rows, t.tile_height, t.image_height);
        // One channel of luminance is described otherwise (OpenImageIO reads it as such).
        heif_colorspace space = heif_colorspace_undefined;
        heif_chroma chroma = heif_chroma_undefined;
        if (heif_image_handle_get_preferred_decoding_colorspace(file->handle.get(), &space, &chroma).code != heif_error_Ok
            || space == heif_colorspace_monochrome)
            return false;
        const int bits = heif_image_handle_get_luma_bits_per_pixel(file->handle.get());
        const bool alpha = heif_image_handle_has_alpha_channel(file->handle.get());
        if (bits < 8 || bits > 16 || !describeHandle(file->context.get(), &out->colour))
            return false;
        // The image's own limits; then the memory of the tiles decoded at once, as coded and as RGB.
        QString error; // unused: the file is read whole instead, or refused over the limit
        const int channels = alpha ? 4 : 3, sampleBytes = bits > 8 ? 2 : 1;
        if (!checkDimensions(t.image_width, t.image_height, channels, 0, maxPixels, out, &error, 1, 0))
            return false;
        const quint64 atOnce = std::min<quint64>(tiles, quint64(threads()));
        if (qint64(t.tile_width) * t.tile_height > kMaxPixels
            || !fitsInMemory(qint64(atOnce) * t.tile_width * t.tile_height, 3 * channels * sampleBytes, &error, true, 0))
            return false;
        out->width = int(t.image_width);
        out->height = int(t.image_height);
        out->sample = bits > 8 ? Decoded::Sample::U16 : Decoded::Sample::U8;
        out->channels = channels;
        out->sourceChannels = channels;
        out->alphaIndex = alpha ? 3 : -1;
        out->associatedAlpha = alpha && heif_image_handle_is_premultiplied_alpha(file->handle.get());
        out->bits = bits;
        out->codec = QStringLiteral("libheif (tiles)");
        copyLayout(*out, &m_layout);
        m_idle.push_back(std::move(file));
        return true;
    }

    bool decode(const File &file, quint32 column, quint32 row, Decoded *piece, QPoint *at) const
    {
        const bool wide = m_layout.sample == Decoded::Sample::U16;
        const heif_chroma chroma = m_layout.channels == 4
                                       ? (wide ? heif_chroma_interleaved_RRGGBBAA_LE : heif_chroma_interleaved_RGBA)
                                       : (wide ? heif_chroma_interleaved_RRGGBB_LE : heif_chroma_interleaved_RGB);
        heif_image *raw = nullptr;
        const heif_error result = heif_image_handle_decode_image_tile(file.handle.get(), &raw, heif_colorspace_RGB, chroma,
                                                                      nullptr, column, row);
        const ImagePtr image(raw, heif_image_release);
        if (result.code != heif_error_Ok || !image)
            return false;
        const std::size_t pixelBytes = std::size_t(m_layout.channels) * std::size_t(m_layout.sampleBytes());
        const int width = heif_image_get_width(raw, heif_channel_interleaved);
        const int height = heif_image_get_height(raw, heif_channel_interleaved);
        const int bits = heif_image_get_bits_per_pixel_range(raw, heif_channel_interleaved);
        size_t stride = 0;
        const uint8_t *plane = heif_image_get_plane_readonly2(raw, heif_channel_interleaved, &stride);
        if (!plane || width <= 0 || height <= 0 || stride < std::size_t(width) * pixelBytes || bits > 16 || (wide ? bits <= 8 : bits != 8))
            return false;
        // Its place in the image, which cuts its first tiles or its last ones.
        const qint64 left = qint64(column) * m_tiling.tile_width - m_tiling.left_offset;
        const qint64 top = qint64(row) * m_tiling.tile_height - m_tiling.top_offset;
        const int x0 = int(std::max<qint64>(left, 0)), y0 = int(std::max<qint64>(top, 0));
        const int x1 = int(std::min<qint64>(left + width, m_layout.width)), y1 = int(std::min<qint64>(top + height, m_layout.height));
        if (x0 >= x1 || y0 >= y1)
            return false;
        copyLayout(m_layout, piece);
        piece->width = x1 - x0;
        piece->height = y1 - y0;
        const std::size_t rowBytes = std::size_t(piece->width) * pixelBytes;
        piece->data.reset(new unsigned char[rowBytes * std::size_t(piece->height)]);
        for (int y = 0; y < piece->height; ++y) {
            const uint8_t *from = plane + std::size_t(y + y0 - top) * stride + std::size_t(x0 - left) * pixelBytes;
            unsigned char *to = piece->data.get() + std::size_t(y) * rowBytes;
            if (wide)
                widen(from, rowBytes, bits, to);
            else
                std::memcpy(to, from, rowBytes);
        }
        *at = QPoint(x0, y0);
        return true;
    }

    static constexpr int kMostThreads = 8; // each decodes a tile of its own: memory
    const QByteArray m_bytes; // libheif reads from it without copying
    Decoded m_layout;
    heif_image_tiling m_tiling{};
    QMutex m_mutex; // over what follows
    std::vector<std::unique_ptr<File>> m_idle;
    quint64 m_next = 0;
};

// A gain map's own image (D-183): one gray channel or RGB, at 8 bits or widened to 16. Gray in the narrow
// range is stretched here: libheif does so only for colour.
bool readGainMapImage(const heif_image_handle *handle, GainMap *map)
{
    const bool gray = map->channels == 1, wide = map->sampleBytes == 2;
    heif_image *raw = nullptr;
    const heif_error result = heif_decode_image(handle, &raw, gray ? heif_colorspace_monochrome : heif_colorspace_RGB,
                                                gray ? heif_chroma_monochrome
                                                     : wide ? heif_chroma_interleaved_RRGGBB_LE : heif_chroma_interleaved_RGB,
                                                nullptr);
    const ImagePtr image(raw, heif_image_release);
    const heif_channel channel = gray ? heif_channel_Y : heif_channel_interleaved;
    if (result.code != heif_error_Ok || !image || heif_image_get_width(raw, channel) != map->width
        || heif_image_get_height(raw, channel) != map->height)
        return false;
    const int bits = heif_image_get_bits_per_pixel_range(raw, channel);
    const std::size_t rowBytes = std::size_t(map->width) * std::size_t(map->channels * map->sampleBytes);
    size_t stride = 0;
    const uint8_t *plane = heif_image_get_plane_readonly2(raw, channel, &stride);
    if (!plane || stride < rowBytes || bits > 16 || (wide ? bits <= 8 : bits != 8))
        return false;
    bool narrow = false;
    heif_color_profile_nclx *nclx = nullptr;
    if (gray && heif_image_get_nclx_color_profile(raw, &nclx).code == heif_error_Ok && nclx) {
        narrow = !nclx->full_range_flag;
        heif_nclx_color_profile_free(nclx);
    }
    map->samples.reset(new unsigned char[rowBytes * std::size_t(map->height)]);
    for (int y = 0; y < map->height; ++y) {
        unsigned char *to = map->samples.get() + std::size_t(y) * rowBytes;
        if (wide)
            widen(plane + std::size_t(y) * stride, rowBytes, bits, to);
        else
            std::memcpy(to, plane + std::size_t(y) * stride, rowBytes);
    }
    if (narrow) {
        // Black at 16 and white at 235 of 8 bits, each with the zeros of the bits beyond them.
        const double eighths = double((1 << bits) - 1) / double(1 << (bits - 8));
        const auto stretch = [n = std::size_t(map->width) * std::size_t(map->height), eighths](auto *v, double white) {
            for (std::size_t i = 0; i < n; ++i)
                v[i] = std::remove_reference_t<decltype(*v)>(
                    std::clamp((double(v[i]) * eighths / white - 16.0) / 219.0, 0.0, 1.0) * white + 0.5);
        };
        if (wide)
            stretch(reinterpret_cast<quint16 *>(map->samples.get()), 65535.0);
        else
            stretch(map->samples.get(), 255.0);
    }
    return true;
}
using HandlePtr = std::unique_ptr<heif_image_handle, decltype(&heif_image_handle_release)>;

HandlePtr imageHandle(heif_context *context, heif_item_id item)
{
    heif_image_handle *raw = nullptr;
    const bool ok = heif_context_get_image_handle(context, item, &raw).code == heif_error_Ok;
    return HandlePtr(ok ? raw : nullptr, heif_image_handle_release);
}

// The gain map of a tone-mapped item (`tmap`, ISO 21496-1) made from the file's image and offered before it, its
// metadata read into `map`; 0 without one, or with *problem set.
heif_item_id toneMappedItem(heif_context *context, heif_item_id primary, const QByteArray &bytes, GainMap *map,
                            GainMap::Problem *problem)
{
    constexpr quint32 kToneMapped = heif_fourcc('t', 'm', 'a', 'p'), kInputs = heif_fourcc('d', 'i', 'm', 'g');
    // Whether the item stands before the image itself among its alternatives: the file's own preference.
    const auto preferred = [context, primary](heif_item_id item) {
        int count = 0;
        heif_entity_group *groups = heif_context_get_entity_groups(context, heif_fourcc('a', 'l', 't', 'r'), item, &count);
        bool found = false;
        for (int i = 0; groups && i < count && !found; ++i) {
            const heif_item_id *first = groups[i].entities, *end = first + groups[i].num_entities;
            found = std::find(std::find(first, end, item), end, primary) != end;
        }
        if (groups)
            heif_entity_groups_release(groups, count);
        return found;
    };
    std::vector<heif_item_id> items(std::size_t(std::max(heif_context_get_number_of_items(context), 0)));
    items.resize(std::size_t(std::max(heif_context_get_list_of_item_IDs(context, items.data(), int(items.size())), 0)));
    for (const heif_item_id item : items) {
        if (heif_item_get_item_type(context, item) != kToneMapped)
            continue;
        heif_item_id gainMapItem = 0; // made from two images: the one shown, then the map
        for (int i = 0;; ++i) {
            uint32_t type = 0;
            heif_item_id *to = nullptr;
            const std::size_t count = heif_context_get_item_references(context, item, i, &type, &to);
            if (count == 2 && type == kInputs && to[0] == primary)
                gainMapItem = to[1];
            heif_release_item_references(context, &to);
            if (count == 0)
                break;
        }
        if (gainMapItem == 0 || !preferred(item))
            continue;
        heif_metadata_compression compression{};
        uint8_t *data = nullptr;
        std::size_t size = 0;
        if (heif_item_get_item_data(context, item, &compression, &data, &size).code != heif_error_Ok)
            size = 0;
        const QByteArray metadata(reinterpret_cast<const char *>(data), qsizetype(size));
        heif_release_item_data(context, &data);
        bool unsupported = metadata.size() > 1 && metadata.front() != 0; // the item's own version, then ISO 21496-1's block
        if (unsupported || !GainMap::parseIso(QByteArrayView(metadata).sliced(std::min<qsizetype>(metadata.size(), 1)), map, &unsupported)) {
            *problem = unsupported ? GainMap::Problem::Unsupported : GainMap::Problem::Metadata;
            return 0;
        }
        if (!map->inBasePrimaries)
            map->alternateColour = GainMap::itemColour(bytes, item);
        return gainMapItem;
    }
    return 0;
}

// The gain map an iPhone stores beside an image, as an auxiliary one; 0 without one.
heif_item_id appleGainMapItem(const heif_image_handle *image)
{
    constexpr int kOthers = LIBHEIF_AUX_IMAGE_FILTER_OMIT_ALPHA | LIBHEIF_AUX_IMAGE_FILTER_OMIT_DEPTH;
    std::vector<heif_item_id> items(std::size_t(std::max(heif_image_handle_get_number_of_auxiliary_images(image, kOthers), 0)));
    items.resize(std::size_t(std::max(heif_image_handle_get_list_of_auxiliary_image_IDs(image, kOthers, items.data(), int(items.size())), 0)));
    for (const heif_item_id item : items) {
        heif_image_handle *raw = nullptr;
        if (heif_image_handle_get_auxiliary_image_handle(image, item, &raw).code != heif_error_Ok)
            continue;
        const HandlePtr handle(raw, heif_image_handle_release);
        const char *type = nullptr;
        if (heif_image_handle_get_auxiliary_type(raw, &type).code != heif_error_Ok || !type)
            continue;
        const bool found = std::strcmp(type, "urn:com:apple:photo:2020:aux:hdrgainmap") == 0;
        heif_image_handle_release_auxiliary_type(raw, &type);
        if (found)
            return item;
    }
    return 0;
}

// What an image's metadata item of a type holds: an XMP packet ("mime"), or the TIFF of an "Exif" one.
QByteArray metadataOf(const heif_image_handle *image, const char *type)
{
    constexpr std::size_t kLongest = std::size_t(1) << 24;
    std::vector<heif_item_id> blocks(std::size_t(std::max(heif_image_handle_get_number_of_metadata_blocks(image, type), 0)));
    blocks.resize(std::size_t(std::max(heif_image_handle_get_list_of_metadata_block_IDs(image, type, blocks.data(), int(blocks.size())), 0)));
    const bool exif = std::strcmp(type, "Exif") == 0;
    for (const heif_item_id block : blocks) {
        const std::size_t size = heif_image_handle_get_metadata_size(image, block);
        const char *content = heif_image_handle_get_metadata_content_type(image, block);
        if (size == 0 || size > kLongest || (!exif && std::strcmp(content ? content : "", "application/rdf+xml") != 0))
            continue;
        QByteArray data(qsizetype(size), Qt::Uninitialized);
        if (heif_image_handle_get_metadata(image, block, data.data()).code != heif_error_Ok)
            continue;
        if (!exif)
            return data;
        if (data.size() > 4) // where the TIFF starts, after these four bytes
            return data.sliced(4 + qsizetype(std::min<quint64>(qFromBigEndian<quint32>(data.constData()), quint64(data.size() - 4))));
    }
    return {};
}

// Apple's metadata: the map's own XMP and, for the headroom that older iPhones leave out of it, the maker notes of the image.
bool readAppleMetadata(const heif_image_handle *image, const heif_image_handle *gainMap, GainMap *map)
{
    bool isGainMap = false;
    if (!gainMap || !GainMap::parseXmp(metadataOf(gainMap, "mime"), map, &isGainMap) || !isGainMap)
        return false;
    return map->type != GainMap::Type::Apple || map->max[0] > 0.0f || map->setAppleHeadroom(metadataOf(image, "Exif"));
}
#endif // IMAGEVIEWER_HEIF_SEQUENCES

} // namespace

bool describeHeifStill(QByteArrayView bytes, color::Descriptor *d)
{
#ifdef IMAGEVIEWER_HAVE_LIBHEIF
    // Only the boxes are parsed: nothing is decoded.
    const std::unique_ptr<heif_context, decltype(&heif_context_free)> context(heif_context_alloc(), &heif_context_free);
    return context
           && heif_context_read_from_memory_without_copy(context.get(), bytes.data(), std::size_t(bytes.size()), nullptr).code
                  == heif_error_Ok
           && describeHandle(context.get(), d);
#else
    Q_UNUSED(bytes);
    Q_UNUSED(d);
    return false;
#endif
}

bool openHeifTiles(QByteArray bytes, int side, qint64 maxPixels, Decoded *out)
{
#ifdef IMAGEVIEWER_HEIF_SEQUENCES
    out->pieces = HeifTiles::open(std::move(bytes), side, maxPixels, out);
    return out->pieces != nullptr;
#else
    Q_UNUSED(bytes);
    Q_UNUSED(side);
    Q_UNUSED(maxPixels);
    Q_UNUSED(out);
    return false;
#endif
}

std::shared_ptr<const GainMap> readHeifGainMap(const QByteArray &bytes, const QString &systemPath, GainMap::Problem *problem)
{
    *problem = GainMap::Problem::None;
#ifdef IMAGEVIEWER_HEIF_SEQUENCES
    const std::unique_ptr<heif_context, decltype(&heif_context_free)> owner(heif_context_alloc(), &heif_context_free);
    heif_context *const context = owner.get();
    heif_item_id primary = 0;
    if (!context
        || heif_context_read_from_memory_without_copy(context, bytes.constData(), std::size_t(bytes.size()), nullptr).code != heif_error_Ok
        || heif_context_get_primary_image_ID(context, &primary).code != heif_error_Ok)
        return nullptr;
    const HandlePtr image = imageHandle(context, primary);
    if (!image)
        return nullptr;
    auto map = std::make_shared<GainMap>();
    heif_item_id item = 0;
    // The brand is what tells a reader that the item is there to be used (ISO 21496-1 in HEIF, libavif alike).
    if (heif_has_compatible_brand(reinterpret_cast<const uint8_t *>(bytes.constData()), int(std::min<qsizetype>(bytes.size(), 4096)), "tmap") == 1)
        item = toneMappedItem(context, primary, bytes, map.get(), problem);
    const heif_item_id apples = appleGainMapItem(image.get());
    if (item == 0 && apples != 0) { // also where the other's metadata is newer than ours
        item = apples;
        map = std::make_shared<GainMap>();
        const bool read = readAppleMetadata(image.get(), imageHandle(context, apples).get(), map.get());
        *problem = read ? GainMap::Problem::None : GainMap::Problem::Metadata;
    }
    if (item == 0 || *problem != GainMap::Problem::None)
        return nullptr;
    const HandlePtr handle = imageHandle(context, item);
    heif_colorspace space = heif_colorspace_undefined;
    heif_chroma chroma = heif_chroma_undefined;
    const int bits = handle ? heif_image_handle_get_luma_bits_per_pixel(handle.get()) : 0;
    if (!handle || bits < 8 || bits > 16
        || heif_image_handle_get_preferred_decoding_colorspace(handle.get(), &space, &chroma).code != heif_error_Ok) {
        *problem = GainMap::Problem::Image;
        return nullptr;
    }
    map->width = heif_image_handle_get_width(handle.get());
    map->height = heif_image_handle_get_height(handle.get());
    map->channels = space == heif_colorspace_monochrome ? 1 : 3;
    map->sampleBytes = bits > 8 ? 2 : 1;
    *problem = map->oversize(qint64(heif_image_handle_get_width(image.get())) * heif_image_handle_get_height(image.get()));
    if (*problem != GainMap::Problem::None)
        return nullptr;
    if (!systemPath.isEmpty()) {
        // The system gives the image in linear light of its own choice of primaries (ImageIO), not in the file's.
        if (color::Descriptor base; map->inBasePrimaries && describeHandle(context, &base)) {
            map->inBasePrimaries = false;
            map->alternateColour = base;
        }
        *problem = readSystemGainMap(systemPath, item == apples, map.get());
    } else if (!readGainMapImage(handle.get(), map.get())) {
        *problem = GainMap::Problem::Image;
    }
    return *problem == GainMap::Problem::None ? map : nullptr;
#else
    Q_UNUSED(bytes);
    Q_UNUSED(systemPath);
    return nullptr;
#endif
}

bool heifSequencesAvailable()
{
#ifdef IMAGEVIEWER_HEIF_SEQUENCES
    return true;
#else
    return false;
#endif
}

bool decodeHeifSequence(QByteArray bytes, qint64 maxPixels, Decoded *out, QString *error, std::unique_ptr<FrameReader> *frames)
{
#ifdef IMAGEVIEWER_HEIF_SEQUENCES
    std::unique_ptr<HeifFrames> reader = HeifFrames::open(std::move(bytes), maxPixels, out, error);
    if (!reader)
        return false;
    if (frames)
        *frames = std::move(reader);
    return true;
#else
    Q_UNUSED(bytes);
    Q_UNUSED(maxPixels);
    Q_UNUSED(out);
    Q_UNUSED(frames);
    *error = damaged("AVIF");
    return false;
#endif
}

QString heifVersion()
{
#ifdef IMAGEVIEWER_HAVE_LIBHEIF
    return QString::fromLatin1(heif_get_version());
#else
    return {};
#endif
}
