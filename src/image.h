// Decoding front end: file -> linear scRGB half-float RGBA (premultiplied). The format
// registry picks the back end (formats.h, decoders.h); the colour conversion happens here,
// once, for every back end.
#pragma once

#include "color.h"
#include "gainmap.h"

#include <QDateTime>
#include <QFloat16>
#include <QImage>
#include <QList>
#include <QLocale>
#include <QPoint>
#include <QRect>
#include <QString>
#include <QStringList>

#include <atomic>
#include <memory>
#include <mutex>
#include <vector>

// Shooting data from the file's EXIF, when the decoder exposes it (strings already cleaned:
// no control characters, at most 64 characters).
struct CameraInfo {
    QString make;
    QString model;
    QString lens;
    QDateTime taken;          // DateTimeOriginal, local time of the camera
    float exposureTime = 0.0f; // seconds
    float fNumber = 0.0f;
    float focalLength = 0.0f;  // millimetres
    int iso = 0;

    bool isEmpty() const
    {
        return make.isEmpty() && model.isEmpty() && lens.isEmpty() && !taken.isValid() && exposureTime <= 0.0f
               && fNumber <= 0.0f && focalLength <= 0.0f && iso <= 0;
    }
};

using PixelBuffer = std::shared_ptr<const std::vector<qfloat16>>;

class FrameReader;
class Animation;
class HistogramCounter;
struct Histogram;
struct Waveform;

// The other version of an image that has a gain map (D-183), the map applied in full: what is known of it beside
// its pixels (Image::alternatePixels). The renderer mixes the two for the display.
struct AlternateVersion {
    GainMapMix mix;
    // Counted where it is the HDR version of the two; null otherwise.
    std::shared_ptr<const Histogram> histogram;
    std::shared_ptr<const Waveform> waveform;
};

struct Image {
    QString path;
    QString error;   // non-empty when decoding failed
    bool overPixelLimit = false; // not decoded: the source exceeds the pixel limit that was asked for
    qint64 fileSize = -1;   // bytes, read before decoding
    QDateTime modified;     // of the file, read before decoding
    QString codec;   // backend/format, e.g. "OpenImageIO/jpeg"
    int width = 0;
    int height = 0;
    int sourceWidth = 0; // before any downscale to the GPU texture limit
    int sourceHeight = 0;
    int sourceChannels = 0;
    int sourceBits = 0; // bits per channel of the stored data
    bool sourceFloat = false;
    bool sourceCmyk = false; // ink, converted through a CMYK profile or the formula
    bool sourceGray = false; // one channel of luminance
    bool hasAlpha = false;
    bool vector = false; // an SVG: the viewer draws it again at the zoom shown (D-93)
    double documentScale = 0.0; // an SVG: texels per pixel of the document, as drawn (D-94); 0: none
    int orientation = 1; // EXIF orientation that was applied (1 = none)
    color::Descriptor colour;
    float maxComponent = 0.0f; // brightest RGB component in working units (1.0 = SDR white)
    float maxLuminance = 0.0f; // brightest luminance (BT.709 Y) in working units
    CameraInfo camera;
    double decodeMs = 0.0;
    // width * height * 4, linear scRGB, premultiplied alpha. Shared, never modified: the
    // preload cache and the renderer hold the same buffer (decision D-33). The first frame
    // of an animation.
    PixelBuffer pixels;
    // The frames after the first, for an animated image (E6); null for still images.
    std::shared_ptr<Animation> animation;
    // Its values counted from the decoder's own samples (D-115, histogram.h), the first frame's;
    // null for a gallery's thumbnail and an SVG's detail.
    std::shared_ptr<const Histogram> histogram;
    // ...and its waveform (D-169, waveform.h), as the image is oriented; null likewise.
    std::shared_ptr<const Waveform> waveform;
    // An image with a gain map (D-183), when it was asked for; or why the file's is not used.
    std::shared_ptr<const AlternateVersion> alternate;
    PixelBuffer alternatePixels; // of the same size as `pixels`
    GainMap::Problem gainMapProblem = GainMap::Problem::None;

    bool isValid() const { return error.isEmpty() && pixels && !pixels->empty(); }
    // What its pixels take, in both its versions.
    qint64 pixelBytes() const
    {
        const std::size_t values = (pixels ? pixels->size() : 0) + (alternatePixels ? alternatePixels->size() : 0);
        return qint64(values * sizeof(qfloat16));
    }
};

// The frames of an animated image (E6), decoded on demand and converted exactly like the
// first (same colour conversion, orientation and size). Frames stay in memory while they fit
// in a budget, so later loops and stepping back decode nothing. frame() may run on a worker
// thread; one call at a time is served, the others wait.
class Animation {
public:
    struct Frame {
        int index = 0;
        PixelBuffer pixels;  // as Image::pixels
        int durationMs = 0;  // how long it is shown
        float maxComponent = 0.0f; // as Image::maxComponent, for this frame
        float maxLuminance = 0.0f;
        std::shared_ptr<const Histogram> histogram; // as Image::histogram, for this frame
        std::shared_ptr<const Waveform> waveform;   // as Image::waveform, likewise
    };

    Animation(std::unique_ptr<FrameReader> reader, std::unique_ptr<color::Converter> converter, int factor,
              int width, int height, PixelBuffer first, int firstDurationMs,
              std::shared_ptr<const HistogramCounter> counter, std::shared_ptr<const Histogram> firstHistogram,
              std::shared_ptr<const Waveform> firstWaveform);
    ~Animation();
    Animation(const Animation &) = delete;
    Animation &operator=(const Animation &) = delete;

    int frameCount() const { return m_count.load(); } // 0 while unknown
    int loopCount() const { return m_loops; }         // 0 = forever
    int firstDurationMs() const { return m_firstDurationMs; }
    // Frame `index`; the first frame when `index` lies past the last one (whose number is
    // known from then on). False with *error set when the file cannot be read any more.
    // Runs on a worker thread and never throws (out of memory is an error like any other).
    bool frame(int index, Frame *out, QString *error);
    // Drops every kept frame but the first, for an animation no longer on screen: the preload
    // cache, which may keep it, counts the first frame only. Waits for a frame() in progress.
    void trim();

private:
    bool frameLocked(int index, Frame *out, QString *error);
    std::mutex m_mutex;
    std::unique_ptr<FrameReader> m_reader;
    std::unique_ptr<color::Converter> m_converter;
    std::shared_ptr<const HistogramCounter> m_counter;
    int m_factor = 1;
    int m_width = 0;
    int m_height = 0;
    int m_loops = 0;
    int m_firstDurationMs = 0;
    qint64 m_budget = 0;
    std::atomic<int> m_count{0};
    int m_next = 1;               // index of the frame the reader produces next
    std::vector<Frame> m_kept;    // by index; the first is always there
    qint64 m_keptBytes = 0;
    bool m_keepAll = true;        // every frame fits in the budget so far
};

struct Decoded;

// The samples a file stores, decoded again for the color picker's value of the file (D-115): exact
// where the working buffer (half floats in scRGB) cannot give it back, as a saturated wide-gamut
// colour's small components. An animation's first frame.
class FileSamples {
public:
    // `path` read on a worker thread; null when it cannot be.
    static std::shared_ptr<const FileSamples> read(const QString &path);
    ~FileSamples();
    FileSamples(const FileSamples &) = delete;
    FileSamples &operator=(const FileSamples &) = delete;

    // At `position`, a pixel of the image as the viewer orients it, in the file's own pixels: its
    // colour (gray: one value; CMYK: the four inks), then its alpha when the file has one, as integer
    // codes of bits() bits, or floats. Empty outside the image.
    QList<double> at(QPoint position) const;
    int bits() const;
    bool isFloat() const;
    const QString &path() const { return m_path; }

private:
    FileSamples();
    std::unique_ptr<Decoded> m_decoded;
    QString m_path;
};

// Decodes `path`. Images larger than `maxTextureSize` on either axis are reduced
// with a box filter in linear light (tiling arrives in Phase 2); a vector image (SVG) is drawn
// at that size directly, and with `fillVector` at exactly that size (a thumbnail: sharp at any
// thumbnail size up to it, D-90). With `maxPixels` > 0, a source of more pixels is not decoded
// (overPixelLimit), judged from the header. Without `animate`, an animation is read as its first
// frame only (a thumbnail, the clipboard).
// Setting `cancel` stops a decode in a worker process (SVG, GraphicsMagick); its result is then
// to be dropped (D-93). A vector image is drawn no larger than fits in `view` (the window, device
// pixels: the size it is shown at, D-94). With `gainMap`, the file's gain map is read and the image comes in
// its two versions (Image::alternate, D-183), which take twice the memory: three quarters of `maxPixels` then
// (the owner: 64 megapixels where an image alone may have 89).
Image decodeImage(const QString &path, int maxTextureSize, qint64 maxPixels = 0, bool animate = true,
                  bool fillVector = false, const std::atomic_bool *cancel = nullptr, QSize view = {}, bool gainMap = false);
// A gallery thumbnail: the image (its first frame) reduced to at most `side` pixels, an SVG drawn at
// exactly that side, a camera RAW file's embedded preview when it has one of that size (the owner,
// D-100); with `maxPixels` as for decodeImage(). Its peaks are its own, not the image's. Setting `cancel`
// stops a decode in a worker process, as for decodeImage(), and that of an image read in pieces (D-176).
Image decodeThumbnailImage(const QString &path, int side, qint64 maxPixels, const std::atomic_bool *cancel = nullptr);
// Whether that thumbnail is read from the file in less time than the whole image, or is another picture than
// it, by the file's suffix: a JPEG or JPEG 2000 read reduced, a RAW file's preview, an SVG drawn at its size.
bool hasThumbnailOfItsOwn(const QString &path);
// The thumbnail of any other file from its image already decoded (D-176): its pixels reduced to at most `side`.
Image reducedToThumbnail(const Image &image, int side);
// Only `area` of a vector image (SVG), in pixels of the document drawn at `scale`: the zoom's
// detail (D-93). `cancel` as for decodeImage().
Image decodeVectorArea(const QString &path, double scale, QRectF area, const std::atomic_bool *cancel);

// The image as 16-bit sRGB, straight alpha, for the clipboard and the gallery's thumbnails. HDR
// values above SDR white and colours outside sRGB are clipped (the clipboard formats other
// applications read are SDR; a thumbnail is a preview). A null image when `image` is not valid.
QImage srgbImage(const Image &image);
// `path` decoded at full resolution, for the clipboard (srgbImage): frame `frame` of an animation.
QImage decodeForClipboard(const QString &path, int frame = 0);

// Stops the decoders' own worker threads. Called once, after the last decode has finished
// and before the process exits: OpenImageIO requires it, and threads left to the C++
// runtime's exit-time destructors can abort the process (seen on macOS).
void shutdownDecoders();

// An exposure time as photographers write it, without the unit: "1/250" below one second
// (the reciprocal rounded), "2.5" from one second up.
QString exposureTimeText(float seconds, const QLocale &locale);

// Installed physical memory in bytes, 0 when unknown.
qint64 physicalMemoryBytes();
