// The HDR quality checks drawn on the image (O7; D-147 (6), D-169): False Color, the content's luminance
// in zones, and the Gamut Warning, stripes where a colour lies outside a chosen gamut. Both measure what
// the file holds, before exposure and tone mapping. This class holds the zones, their colours and bounds,
// the gamuts, the tolerances and the legend's drawing; image.frag draws both on the image, in lockstep
// with paint(), the CPU reference of the harness (`--render --false-color`, `--gamut-warning`). The window's
// glue is qualitycheck.cpp. Tested alone by tests/unit_tests.cpp (D-102).
#pragma once

#include "color.h"

#include <QColor>
#include <QFont>
#include <QRectF>
#include <QSizeF>
#include <QString>

#include <array>

class QPainter;

// What the Gamut Warning compares the image's colours with. The display's own gamut waits for its
// profile to be read (docs/PLAN.md §9, the SdrIcc output).
enum class GamutTarget { Srgb, DisplayP3, Bt2020 };

class FalseColor {
public:
    // Up to SDR white, 203 cd/m² (ITU-R BT.2408), a grey as bright as the content; above it a colour:
    // yellow to 1000 cd/m², orange to 4000, red beyond.
    enum class Zone { Sdr, Yellow, Orange, Red };
    static constexpr std::array<float, 3> kBoundNits = {color::kSdrReferenceWhiteNits, 1000.0f, 4000.0f};
    // How far past a bound, or past the display's peak, a luminance must lie to count as above it: a
    // white that decoding rounded up stays in its zone.
    static constexpr float kTolerance = 1.005f;
    static Zone zoneOf(float nits);
    // sRGB-encoded 0 to 1, drawn as the interface's colours (at SDR white), as the legend's; not Sdr's.
    static std::array<float, 3> zoneColour(Zone zone);
    // Where the content is above the display's peak, stripes of the zone's colour and of that colour
    // darkened (its sRGB values times kDarkStripe).
    static constexpr float kDarkStripe = 0.45f;
    // The stripes' period, logical pixels: half of it dark for the peak, kGamutStripe of it cyan for the
    // gamut, on the other diagonal.
    static constexpr double kStripePeriod = 8.0;
    static constexpr float kGamutStripe = 0.375f;
    static constexpr std::array<float, 3> kGamutColour = {0.0f, 213.0f / 255.0f, 1.0f}; // cyan, sRGB-encoded

    static const color::Chromaticities &chromaticities(GamutTarget target);
    static QString gamutName(GamutTarget target); // a proper name, never translated (D-59)
    // Whether linear scRGB `rgb` lies outside `target`: a component of it in the target's primaries below
    // zero by more than kGamutTolerance of the largest, and than kGamutFloor, what half floats round.
    static constexpr float kGamutTolerance = 1e-3f;
    static constexpr float kGamutFloor = 1e-6f; // working units
    static bool outsideGamut(const float rgb[3], GamutTarget target);

    // The two checks as a frame asks for them (Renderer::Frame), and the reference of what they draw at
    // the device pixel (x, y), rows from the top, for a texel (linear scRGB, premultiplied) shown 1:1:
    // over the stage's background, encoded for the output, in `rgb`; `white` is SDR white in output units.
    // False: neither changes this pixel, which color::applyOutputStage() gives.
    struct Checks {
        bool falseColor = false;
        bool gamutWarning = false;
        GamutTarget target = GamutTarget::DisplayP3;
        float period = float(kStripePeriod); // device pixels
        bool any() const { return falseColor || gamutWarning; }
    };
    static bool paint(const Checks &checks, const color::OutputStage &stage, float white, int x, int y,
                      const float texel[4], float rgb[3]);

    // The legend, a panel over the image while either check is on: the zones with their bounds, the
    // stripes with the luminance above which the display cannot show the content, and the Gamut
    // Warning's with the gamut. The window writes its texts; empty: no such row.
    struct Legend {
        bool zones = false;
        std::array<QString, 5> bounds; // under the zones: 0, 203, 1000 and 4000, then the unit at the end
        QString peak, peakValue;
        QString gamut, gamutValue;
        bool isEmpty() const { return !zones && peak.isEmpty() && gamut.isEmpty(); }
    };
    struct Look {
        QFont font;
        QColor ink;    // the values
        QColor label;  // the labels
        QColor edge;   // around a colour, seen on the panel whatever the two (yellow on the light theme's)
        bool rightToLeft = false;
        double devicePixelRatio = 1.0;
    };
    // Its own size, logical pixels, without the panel's padding; drawn in `rect`, at least that wide.
    static QSizeF legendSize(const Legend &legend, const QFont &font);
    static void drawLegend(QPainter &painter, const QRectF &rect, const Legend &legend, const Look &look);
};
