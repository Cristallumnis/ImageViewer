// The waveform (O7; D-147 (6), D-169): for each column of an image, how many of its pixels hold each
// luminance, on a PQ axis from 0 to 10 000 cd/m² (SMPTE ST 2084), as a quality-control monitor shows it.
// Counted while the image is decoded (image.cpp), from every pixel of the file at full precision, before
// any reduction for the GPU, exposure or tone mapping; along the rows too, so that a view turned a quarter
// needs no other count. The window's glue is qualitycheck.cpp. Tested alone by tests/unit_tests.cpp (D-102).
#pragma once

#include <QColor>
#include <QRectF>

#include <array>
#include <cstddef>
#include <memory>
#include <mutex>
#include <vector>

class QPainter;

struct Waveform {
    static constexpr int kPositions = 512; // at most, across the image and down it
    static constexpr int kLevels = 256;    // of PQ, 0 to 10 000 cd/m²

    int across = 0; // positions along the width, one per column up to kPositions
    int down = 0;   // ...and along the height
    // How dense each level is at each position, 0 (none) to 255: `across` (`down`) times kLevels, the
    // darkest level first.
    std::vector<quint8> columns, rows;

    bool isEmpty() const { return columns.empty() || rows.empty(); }
    std::size_t bytes() const { return columns.size() + rows.size(); }
    // As the image is oriented by an EXIF orientation (1 to 8), and as the view turns it: mirrored
    // horizontally first, then by quarter turns clockwise.
    Waveform oriented(int exif) const;
    Waveform turned(int quarterTurns, bool mirrored) const;

    // The level of a luminance in working units (1.0: SDR white, 203 cd/m²).
    static int level(float luminance);
    // Where a luminance lies on the axis, 0 to 1.
    static double position(double nits);
};

// Counts one frame's pixels, given band by band on the bands' own threads (image.cpp converts in
// parallel): each band borrows a set of counts, as many sets as bands at once, added at the end.
class WaveformCounter {
public:
    WaveformCounter(int width, int height);
    WaveformCounter(const WaveformCounter &) = delete;
    WaveformCounter &operator=(const WaveformCounter &) = delete;

    // The pixels from number `begin` of the frame, row by row: linear scRGB, premultiplied RGBA. Fully
    // transparent ones have no colour and are left out, as in the histogram.
    void count(std::size_t begin, const float *rgba, std::size_t pixels);
    // The densities, once every band is counted: logarithmic, so that a thin highlight shows beside a
    // flat sky, full at the count that one in a hundred levels in use exceeds.
    Waveform finish();

private:
    struct Counts {
        std::vector<quint32> columns, rows;
    };
    std::unique_ptr<Counts> take();
    void give(std::unique_ptr<Counts> counts);

    int m_width, m_height;
    int m_across, m_down;
    std::vector<quint16> m_column; // each column's position
    std::mutex m_mutex;
    std::vector<std::unique_ptr<Counts>> m_free;
};

// The luminances marked across the plot, cd/m²: SDR white (203, ITU-R BT.2408) dashed and brighter.
inline constexpr std::array<int, 6> kWaveformMarks = {1, 10, 100, 203, 1000, 4000};
// Draws `waveform` in `rect` in `ink`, over what is there, with a line at each mark.
void drawWaveform(QPainter &painter, const QRectF &rect, const Waveform &waveform, const QColor &ink);
