// Gain maps (O1, D-183): a second, usually smaller image in the file that says, pixel by pixel, how much
// brighter (or darker) the image's other version is, so that one file serves SDR and HDR displays. Three
// kinds of metadata describe it, all read here from untrusted bytes, every read within its block:
// ISO 21496-1 (JPEG, AVIF, HEIC and JPEG XL), Adobe's XMP (hdrgm, which Ultra HDR JPEG files carry) and Apple's (an
// iPhone's JPEG and HEIC). The map's own pixels come from what decodes the formats (jpeg.cpp, heif.cpp, syscodecs.cpp, jxl.cpp).
//
// An image that has one is kept in two versions (image.h): the base, as the file stores it, and the
// alternate, the map applied in full (GainMapApplier, while the image is converted: convert.cpp). What a
// display shows is a mix of the two by the brightness it has to spare (GainMapMix; image.frag in lockstep).
// Tested alone by tests/unit_tests.cpp (D-102).
#pragma once

#include "color.h"

#include <QByteArrayView>
#include <QString>

#include <array>
#include <cstddef>
#include <memory>
#include <optional>
#include <vector>

class QIODevice;

struct GainMap {
    enum class Type { Iso, Adobe, Apple };
    // Why a file's gain map is not used: the base is shown, and the information panel says why (F12).
    enum class Problem { None, Metadata, Image, Unsupported, Memory };

    Type type = Type::Iso;
    // How a sample v (0 to 1) gives the gain, in stops: min + (max - min) * v^(1/gamma); for Apple's, the
    // gain is 1 + (2^max - 1) * v, v through the inverse of the BT.709 camera curve. Per channel.
    std::array<float, 3> min{}, max{1.0f, 1.0f, 1.0f}, gamma{1.0f, 1.0f, 1.0f};
    // alternate = (base + baseOffset) * 2^gain - alternateOffset, linear light, 1.0 = SDR white.
    std::array<float, 3> baseOffset{}, alternateOffset{};
    // The brightness each version is made for: its peak over SDR white, in stops (0: an SDR version).
    float baseHeadroom = 0.0f, alternateHeadroom = 1.0f;
    // The primaries the gain is applied in: the base's, or the alternate version's own (ISO only).
    bool inBasePrimaries = true;
    std::optional<color::Descriptor> alternateColour; // where the file names it

    // The map, `channels` (1 or 3) interleaved samples of `sampleBytes` (1 or 2) bytes, over the whole image
    // as the file stores it (before the EXIF orientation).
    int width = 0;
    int height = 0;
    int channels = 1;
    int sampleBytes = 1;
    std::unique_ptr<unsigned char[]> samples;

    // The metadata's readers: false for anything damaged or out of bounds, with *unsupported set for a
    // version that is not handled. ISO 21496-1's binary metadata, from its minimum version on.
    static bool parseIso(QByteArrayView data, GainMap *out, bool *unsupported);
    // An XMP packet's hdrgm properties, or Apple's: `isGainMap` false where it speaks of no gain map. An
    // Apple map without its headroom (older iPhones) has alternateHeadroom 0: the maker notes give it.
    static bool parseXmp(QByteArrayView xmp, GainMap *out, bool *isGainMap);
    // Apple's headroom in stops from the maker notes of an EXIF block (TIFF header first).
    static std::optional<float> appleHeadroom(QByteArrayView tiff);
    // Takes it for this map, whose XMP does not give it; false without one there either.
    bool setAppleHeadroom(QByteArrayView tiff);
    // The colour the `colr` box of an ISOBMFF item names (an AVIF's tone-mapped item, which libheif gives no
    // access to): its nclx code points, else its ICC profile; nullopt: none, or a damaged file.
    static std::optional<color::Descriptor> itemColour(QByteArrayView file, quint32 item);

    // The gain map of a JPEG file; null when it has none, or none that can be used (*problem says why).
    // Reads the file's headers and the map's own bytes, not the image.
    static std::shared_ptr<const GainMap> readJpeg(QIODevice &file, Problem *problem);
    // Why this map, its size set and its samples not read yet, is not one to read for an image of
    // `imagePixels`, if so: a few bytes of a file must not ask for gigabytes.
    Problem oversize(qint64 imagePixels) const;
    qint64 bytes() const { return qint64(width) * height * channels * sampleBytes; }
};

// The kind's proper name, the same in every language (D-59).
QString gainMapTypeName(GainMap::Type type);

// The two versions of an image mixed for a display: image.frag's adapted(), in lockstep.
struct GainMapMix {
    GainMap::Type type = GainMap::Type::Iso;
    float maxStops = 0.0f; // the largest gain the map can give, for the information panel
    float baseHeadroom = 0.0f, alternateHeadroom = 1.0f;
    std::array<float, 3> baseOffset{}, alternateOffset{};
    // Linear scRGB to the primaries the gain is applied in, and back (row-major).
    std::array<float, 9> toMap{1, 0, 0, 0, 1, 0, 0, 0, 1}, fromMap{1, 0, 0, 0, 1, 0, 0, 0, 1};
    // The alternate's brightest component and luminance, as Image::maxComponent and maxLuminance are the base's.
    float alternatePeak = 0.0f, alternateLuminancePeak = 0.0f;

    // Whether the alternate is the brighter of the two, the HDR version; otherwise the base is.
    bool alternateIsHdr() const { return alternateHeadroom > baseHeadroom; }
    // How much of the alternate a display shows whose peak is `headroom` times SDR white: 0 the base alone,
    // 1 the alternate alone.
    float weight(float headroom) const;
    // One pixel (linear scRGB, premultiplied) as shown with that weight.
    void mix(float weight, const float *base, const float *alternate, float *out) const;
    // The brightest the mix can be where the versions' brightest are `base` and `alternate`; what the SDR version
    // of the two has above its own headroom (a compressed map's noise) is cut, as on any display it is made for.
    float peak(float weight, float base, float alternate) const;
};

// Applies a map in full to an image's pixels, in linear light, as they are converted. Thread-safe.
class GainMapApplier {
public:
    // `base` converts the image's own samples, `width` x `height` of them. valid() is false where the
    // primaries the gain is applied in are not known (a profile with a LUT, and a gain for each channel).
    GainMapApplier(const GainMap &map, const color::Converter &base, int width, int height);
    bool valid() const { return m_valid; }
    const GainMapMix &mix() const { return m_mix; }
    // Pixels [first, first + count) of the image, row by row: linear scRGB with straight alpha in `base`,
    // the alternate version's in `alternate`.
    void apply(std::size_t first, std::size_t count, const float *base, float *alternate) const;

private:
    struct Place { // between two samples of the map along an axis
        int from, to;
        float part;
    };
    template <typename T>
    void applyAs(std::size_t first, std::size_t count, const float *base, float *alternate) const;

    const GainMap &m_map;
    GainMapMix m_mix;
    bool m_valid = false;
    bool m_convert = false; // through the map's primaries; a single gain is the same in any
    int m_width;
    std::vector<Place> m_columns, m_rows;
    int m_steps = 0;            // of each table, from the sample 0 to the largest
    std::vector<float> m_gains; // each channel's multiplier by the sample's value, m_steps + 1 each
};
