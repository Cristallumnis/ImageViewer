// What libjpeg-turbo reads itself. A CMYK JPEG with a CMYK ICC profile (D-100): OpenImageIO converts
// a JPEG's CMYK to RGB itself, by the textbook formula and without the profile, so its ink comes
// from here; oiio.cpp sends such a file here and the rest of the JPEG files to OpenImageIO. And a
// JPEG's pixels at a fraction of its size, for a thumbnail (D-111): OpenImageIO reads every pixel.
// Split from codecs.cpp (D-08). Shared helpers are in decoders.cpp. A JPEG 2000 image's likewise,
// through OpenJPEG, the library OpenImageIO reads it with (D-176).
#include "decoders.h"

#include <QThread>

#include <csetjmp>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <memory>

#include <jpeglib.h>

#ifdef IMAGEVIEWER_HAVE_OPENJPEG
#include <openjpeg.h>
#endif

namespace {

// libjpeg reports a fatal error by calling error_exit, which must not return: it jumps back to the
// reader's setjmp with the message. No C++ object lives between that setjmp and the libjpeg calls.
struct JpegFailure {
    jpeg_error_mgr manager; // first: libjpeg's err points here
    std::jmp_buf jump;
    char message[JMSG_LENGTH_MAX];
};

[[noreturn]] void jpegFail(j_common_ptr info)
{
    auto *failure = reinterpret_cast<JpegFailure *>(info->err);
    (*info->err->format_message)(info, failure->message);
    std::longjmp(failure->jump, 1);
}

void jpegSilent(j_common_ptr) {} // warnings (a damaged file read on) stay out of the console

// The ink of a CMYK (or YCCK) JPEG and the APP markers that describe it, read by libjpeg-turbo.
// Plain C: every resource is released on both paths; the caller turns the result into C++ objects.
struct CmykJpeg {
    unsigned char *pixels = nullptr; // width x height x 4, new[]
    JOCTET *icc = nullptr;           // malloc'd by libjpeg
    unsigned int iccBytes = 0;
    unsigned char *exif = nullptr;   // the APP1 "Exif" payload after its 6-byte name, new[]
    std::size_t exifBytes = 0;
    int width = 0, height = 0;
    bool inverted = false;
};

// `decoded` and `error` only through checkDimensions(), whose objects are gone before libjpeg is called again.
int readCmykJpeg(const unsigned char *data, std::size_t size, qint64 maxPixels, CmykJpeg *out, char *message, Decoded *decoded,
                 QString *error)
{
    jpeg_decompress_struct info;
    JpegFailure failure;
    info.err = jpeg_std_error(&failure.manager);
    failure.manager.error_exit = jpegFail;
    failure.manager.output_message = jpegSilent;
    failure.message[0] = '\0';
    unsigned char *volatile pixels = nullptr;
    if (setjmp(failure.jump)) {
        std::memcpy(message, failure.message, JMSG_LENGTH_MAX);
        jpeg_destroy_decompress(&info);
        delete[] pixels;
        return 0;
    }
    jpeg_create_decompress(&info);
    jpeg_mem_src(&info, data, static_cast<unsigned long>(size));
    jpeg_save_markers(&info, JPEG_APP0 + 1, 0xFFFF); // EXIF: orientation, shooting data
    jpeg_save_markers(&info, JPEG_APP0 + 2, 0xFFFF); // ICC profile (in chunks)
    jpeg_read_header(&info, TRUE);
    if (info.jpeg_color_space != JCS_CMYK && info.jpeg_color_space != JCS_YCCK) {
        std::snprintf(message, JMSG_LENGTH_MAX, "not a CMYK JPEG");
        jpeg_destroy_decompress(&info);
        return 0;
    }
    const qint64 width = info.image_width, height = info.image_height;
    // The limits every back end applies, and this decode's memory reserved among the others' (D-111),
    // before libjpeg allocates anything that size: the ink, libjpeg's own buffers (a progressive file
    // keeps every coefficient) and the conversion.
    if (!checkDimensions(width, height, 4, 4 + 8, maxPixels, decoded, error)) {
        jpeg_destroy_decompress(&info);
        return 0;
    }
    out->inverted = info.saw_Adobe_marker != 0; // Adobe's CMYK JPEGs store 1 - ink
    info.out_color_space = JCS_CMYK;          // YCCK becomes CMYK
    jpeg_start_decompress(&info);
    if (info.output_components != 4 || qint64(info.output_width) != width || qint64(info.output_height) != height) {
        std::snprintf(message, JMSG_LENGTH_MAX, "unexpected output");
        jpeg_destroy_decompress(&info);
        return 0;
    }
    const std::size_t row = std::size_t(width) * 4;
    pixels = new (std::nothrow) unsigned char[row * std::size_t(height)];
    if (!pixels) {
        std::snprintf(message, JMSG_LENGTH_MAX, "out of memory");
        jpeg_destroy_decompress(&info);
        return 0;
    }
    while (info.output_scanline < info.output_height) {
        JSAMPROW line = pixels + row * info.output_scanline;
        if (jpeg_read_scanlines(&info, &line, 1) != 1)
            break;
    }
    if (info.output_scanline != info.output_height) { // a truncated file: libjpeg fills nothing more
        std::snprintf(message, JMSG_LENGTH_MAX, "truncated");
        jpeg_destroy_decompress(&info);
        delete[] pixels;
        return 0;
    }
    JOCTET *icc = nullptr;
    unsigned int iccBytes = 0;
    if (jpeg_read_icc_profile(&info, &icc, &iccBytes)) {
        out->icc = icc;
        out->iccBytes = iccBytes;
    }
    for (jpeg_saved_marker_ptr marker = info.marker_list; marker; marker = marker->next) {
        if (marker->marker == JPEG_APP0 + 1 && marker->data_length > 6 && std::memcmp(marker->data, "Exif\0\0", 6) == 0) {
            out->exifBytes = marker->data_length - 6;
            out->exif = new (std::nothrow) unsigned char[out->exifBytes];
            if (out->exif)
                std::memcpy(out->exif, marker->data + 6, out->exifBytes);
            else
                out->exifBytes = 0;
            break;
        }
    }
    jpeg_finish_decompress(&info);
    jpeg_destroy_decompress(&info);
    out->pixels = pixels;
    out->width = int(width);
    out->height = int(height);
    return 1;
}

// A gray or colour JPEG at 1/`denominator` of its size (libjpeg's reduced inverse DCT) into `pixels`,
// which holds width x height x components samples: the size libjpeg must announce, or nothing is
// read. Plain C, as above. 0 for anything but a clean read: ink, another depth, a size that is not
// the one expected, a file libjpeg warns about (damaged, truncated); the caller then reads the file
// whole, as before.
int readAtScale(const unsigned char *data, std::size_t size, int denominator, int components, int width, int height,
                unsigned char *pixels)
{
    jpeg_decompress_struct info;
    JpegFailure failure;
    info.err = jpeg_std_error(&failure.manager);
    failure.manager.error_exit = jpegFail;
    failure.manager.output_message = jpegSilent;
    failure.message[0] = '\0';
    if (setjmp(failure.jump)) {
        jpeg_destroy_decompress(&info);
        return 0;
    }
    jpeg_create_decompress(&info);
    jpeg_mem_src(&info, data, static_cast<unsigned long>(size));
    jpeg_read_header(&info, TRUE);
    const bool gray = info.jpeg_color_space == JCS_GRAYSCALE;
    if (info.jpeg_color_space == JCS_CMYK || info.jpeg_color_space == JCS_YCCK || info.data_precision != 8
        || components != (gray ? 1 : 3)) {
        jpeg_destroy_decompress(&info);
        return 0;
    }
    info.out_color_space = gray ? JCS_GRAYSCALE : JCS_RGB; // as OpenImageIO hands them over
    info.scale_num = 1;
    info.scale_denom = static_cast<unsigned int>(denominator);
    jpeg_start_decompress(&info);
    if (info.output_components != components || qint64(info.output_width) != width || qint64(info.output_height) != height) {
        jpeg_destroy_decompress(&info);
        return 0;
    }
    const std::size_t row = std::size_t(width) * std::size_t(components);
    while (info.output_scanline < info.output_height) {
        JSAMPROW line = pixels + row * info.output_scanline;
        if (jpeg_read_scanlines(&info, &line, 1) != 1)
            break;
    }
    int clean = info.output_scanline == info.output_height;
    if (clean)
        jpeg_finish_decompress(&info);
    clean = clean && failure.manager.num_warnings == 0;
    jpeg_destroy_decompress(&info);
    return clean;
}

#ifdef IMAGEVIEWER_HAVE_OPENJPEG
// OpenJPEG reads the file from memory through these. Failures are -1 as OPJ_SIZE_T, and false.
struct OpjBytes {
    const QByteArray &bytes;
    qsizetype at = 0;
    int complaints = 0; // errors and warnings: a file read with any is read whole instead
};

OPJ_SIZE_T opjRead(void *to, OPJ_SIZE_T size, void *user)
{
    auto *in = static_cast<OpjBytes *>(user);
    const qsizetype n = qsizetype(std::min<OPJ_SIZE_T>(size, OPJ_SIZE_T(in->bytes.size() - in->at)));
    if (n <= 0)
        return OPJ_SIZE_T(-1);
    std::memcpy(to, in->bytes.constData() + in->at, std::size_t(n));
    in->at += n;
    return OPJ_SIZE_T(n);
}

OPJ_BOOL opjSeek(OPJ_OFF_T at, void *user)
{
    auto *in = static_cast<OpjBytes *>(user);
    if (at < 0 || at > in->bytes.size())
        return OPJ_FALSE;
    in->at = qsizetype(at);
    return OPJ_TRUE;
}

OPJ_OFF_T opjSkip(OPJ_OFF_T count, void *user)
{
    auto *in = static_cast<OpjBytes *>(user);
    return count >= 0 && count <= in->bytes.size() - in->at && opjSeek(OPJ_OFF_T(in->at) + count, user) ? count : -1;
}

void opjComplaint(const char *, void *user)
{
    ++static_cast<OpjBytes *>(user)->complaints;
}
#endif // IMAGEVIEWER_HAVE_OPENJPEG

} // namespace

bool decodeReducedJpeg2000(const QByteArray &bytes, int side, qint64 maxPixels, Decoded *out, QByteArray *icc)
{
#ifdef IMAGEVIEWER_HAVE_OPENJPEG
    static constexpr char kJp2Signature[] = "\0\0\0\x0CjP  \r\n\x87\n";
    const bool boxes = bytes.startsWith(QByteArrayView(kJp2Signature, 12));
    // A palette maps the samples to colours after the decoding: an index between two others is a colour of
    // its own. Its box comes before the codestream's.
    if (boxes && bytes.first(std::max<qsizetype>(0, bytes.indexOf("jp2c"))).contains("pclr"))
        return false;
    OpjBytes in{bytes};
    const std::unique_ptr<opj_codec_t, void (*)(opj_codec_t *)> codec(opj_create_decompress(boxes ? OPJ_CODEC_JP2 : OPJ_CODEC_J2K),
                                                                      opj_destroy_codec);
    const std::unique_ptr<opj_stream_t, void (*)(opj_stream_t *)> stream(opj_stream_default_create(OPJ_TRUE), opj_stream_destroy);
    if (!codec || !stream)
        return false;
    opj_set_error_handler(codec.get(), opjComplaint, &in);
    opj_set_warning_handler(codec.get(), opjComplaint, &in);
    opj_stream_set_user_data(stream.get(), &in, nullptr);
    opj_stream_set_user_data_length(stream.get(), OPJ_UINT64(bytes.size()));
    opj_stream_set_read_function(stream.get(), opjRead);
    opj_stream_set_seek_function(stream.get(), opjSeek);
    opj_stream_set_skip_function(stream.get(), opjSkip);
    opj_dparameters_t parameters;
    opj_set_default_decoder_parameters(&parameters);
    if (!opj_setup_decoder(codec.get(), &parameters))
        return false;
    opj_codec_set_threads(codec.get(), std::min(QThread::idealThreadCount(), 4));
    opj_image_t *header = nullptr;
    const bool read = opj_read_header(stream.get(), codec.get(), &header);
    const std::unique_ptr<opj_image_t, void (*)(opj_image_t *)> image(header, opj_image_destroy);
    if (!read || !image)
        return false;

    // Only what OpenImageIO reads as gray, RGB or RGBA samples of 8 to 16 bits and hands over as they are.
    const auto plain = [&image] {
        const OPJ_UINT32 n = image->numcomps;
        if ((n != 1 && n != 3 && n != 4) || !image->comps || image->x0 != 0 || image->y0 != 0
            || image->color_space == OPJ_CLRSPC_SYCC || image->color_space == OPJ_CLRSPC_EYCC
            || image->color_space == OPJ_CLRSPC_CMYK)
            return false;
        for (OPJ_UINT32 c = 0; c < n; ++c) {
            const opj_image_comp_t &comp = image->comps[c];
            if (comp.dx != 1 || comp.dy != 1 || comp.sgnd || comp.prec < 8 || comp.prec > 16 || comp.prec != image->comps[0].prec)
                return false;
        }
        return true;
    };
    if (!plain())
        return false;
    const qint64 width = image->x1, height = image->y1;
    const int channels = int(image->numcomps), bits = int(image->comps[0].prec), sampleBytes = bits > 8 ? 2 : 1;
    // Each resolution of the file is half the next. The smallest that leaves four times the side asked for:
    // it is then reduced by a whole number, which with fewer pixels leaves a smaller thumbnail.
    // High-throughput code blocks go to OpenImageIO's other library, OpenJPH.
    int levels = 32;
    opj_codestream_info_v2_t *info = opj_get_cstr_info(codec.get());
    if (!info || !info->m_default_tile_info.tccp_info || info->nbcomps < image->numcomps)
        levels = 0;
    for (int c = 0; c < channels && levels > 0; ++c) {
        const opj_tccp_info_t &coding = info->m_default_tile_info.tccp_info[c];
        constexpr OPJ_UINT32 kHighThroughput = 0x40;
        levels = coding.cblksty & kHighThroughput ? 0 : std::min(levels, int(coding.numresolutions) - 1);
    }
    opj_destroy_cstr_info(&info);
    int reduce = 0;
    const auto reduced = [](qint64 length, int by) { return (length + (qint64(1) << by) - 1) >> by; };
    while (reduce < levels && reduced(std::max(width, height), reduce + 1) >= 4 * qint64(side))
        ++reduce;
    if (reduce == 0)
        return false;
    QString error; // unused: the file is read whole instead, or refused over the limit
    const int w = int(reduced(width, reduce)), h = int(reduced(height, reduce));
    if (!checkDimensions(width, height, channels, 0, maxPixels, out, &error, 1, 0)
        || !fitsInMemory(qint64(w) * h, channels * (int(sizeof(OPJ_INT32)) + sampleBytes), &error)
        || !opj_set_decoded_resolution_factor(codec.get(), OPJ_UINT32(reduce))
        || !opj_decode(codec.get(), stream.get(), image.get()) || in.complaints > 0 || !plain() || int(image->numcomps) != channels)
        return false;
    for (int c = 0; c < channels; ++c)
        if (!image->comps[c].data || int(image->comps[c].w) != w || int(image->comps[c].h) != h || int(image->comps[c].prec) != bits)
            return false;

    const std::size_t count = std::size_t(w) * std::size_t(h), stride = std::size_t(channels);
    out->data.reset(new unsigned char[count * stride * std::size_t(sampleBytes)]);
    const quint32 max = (quint32(1) << bits) - 1;
    for (int c = 0; c < channels; ++c) {
        const OPJ_INT32 *from = image->comps[c].data;
        unsigned char *to = out->data.get() + std::size_t(c) * std::size_t(sampleBytes);
        for (std::size_t i = 0; i < count; ++i, to += stride * std::size_t(sampleBytes)) {
            const quint32 v = quint32(std::clamp<OPJ_INT32>(from[i], 0, OPJ_INT32(max)));
            if (sampleBytes == 1) {
                *to = static_cast<unsigned char>(v);
            } else {
                const quint16 wide = quint16((v * 65535u + max / 2) / max);
                std::memcpy(to, &wide, sizeof wide);
            }
        }
    }
    out->width = w;
    out->height = h;
    out->fileWidth = int(width);
    out->fileHeight = int(height);
    out->sample = sampleBytes == 1 ? Decoded::Sample::U8 : Decoded::Sample::U16;
    out->channels = channels;
    out->sourceChannels = channels;
    out->gray = channels == 1;
    out->alphaIndex = channels == 4 ? 3 : -1;
    out->bits = bits;
    out->codec = QStringLiteral("OpenJPEG");
    if (image->icc_profile_buf && image->icc_profile_len > 0)
        *icc = QByteArray(reinterpret_cast<const char *>(image->icc_profile_buf), qsizetype(image->icc_profile_len));
    return true;
#else
    Q_UNUSED(bytes);
    Q_UNUSED(side);
    Q_UNUSED(maxPixels);
    Q_UNUSED(out);
    Q_UNUSED(icc);
    return false;
#endif
}

std::unique_ptr<unsigned char[]> decodeReducedJpeg(const QByteArray &bytes, int denominator, int components, int width,
                                                   int height)
{
    std::unique_ptr<unsigned char[]> pixels(
        new (std::nothrow) unsigned char[std::size_t(width) * std::size_t(height) * std::size_t(components)]);
    if (pixels
        && !readAtScale(reinterpret_cast<const unsigned char *>(bytes.constData()), std::size_t(bytes.size()), denominator,
                        components, width, height, pixels.get()))
        pixels.reset();
    return pixels;
}

bool decodeCmykJpeg(const QByteArray &bytes, qint64 maxPixels, Decoded *out, QString *error)
{
    CmykJpeg jpeg;
    char message[JMSG_LENGTH_MAX] = {};
    QString limits; // checkDimensions()'s reason
    const bool read = readCmykJpeg(reinterpret_cast<const unsigned char *>(bytes.constData()), std::size_t(bytes.size()),
                                   maxPixels, &jpeg, message, out, &limits) != 0;
    std::unique_ptr<unsigned char[]> pixels(jpeg.pixels);
    const std::unique_ptr<unsigned char[]> exif(jpeg.exif);
    const std::unique_ptr<JOCTET, void (*)(void *)> icc(jpeg.icc, std::free);
    if (!read) {
        *error = !limits.isEmpty() ? limits : libraryError("libjpeg-turbo:", message, "jpeg");
        return false;
    }
    const QByteArray profile = icc ? QByteArray(reinterpret_cast<const char *>(icc.get()), qsizetype(jpeg.iccBytes)) : QByteArray();
    out->width = jpeg.width;
    out->height = jpeg.height;
    out->sample = Decoded::Sample::U8;
    out->channels = 4;
    out->sourceChannels = 4;
    out->cmyk = true;
    out->inkInverted = jpeg.inverted;
    out->bits = 8;
    out->codec = QStringLiteral("libjpeg-turbo (CMYK)");
    if (exif)
        out->camera = cameraFromExif(QByteArrayView(reinterpret_cast<const char *>(exif.get()), qsizetype(jpeg.exifBytes)),
                                     &out->orientation);
    if (color::isCmykProfile(profile)) {
        describeIcc(profile, &out->colour);
    } else {
        assumeDefault(false, &out->colour);
        out->colour.description = cmykWithoutProfile();
    }
    out->data = std::move(pixels);
    return true;
}
