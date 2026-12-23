#include "waveform.h"

#include "color.h"

#include <QImage>
#include <QPainter>

#include <algorithm>
#include <cmath>
#include <cstring>
#include <functional>
#include <utility>

namespace {

// A positive float's level by its exponent and the first ten bits of its mantissa, a half float's: a table
// over the whole range, each entry the level at the middle of its floats.
constexpr int kDropped = 13;
constexpr std::size_t kFinite = std::size_t(0x7f800000u >> kDropped); // from infinity on: the last level

int levelOfEntry(std::size_t i)
{
    const quint32 bits = quint32(i) << kDropped | 1u << (kDropped - 1);
    float luminance;
    std::memcpy(&luminance, &bits, sizeof luminance);
    return int(std::lround(Waveform::position(double(luminance) * color::kSdrReferenceWhiteNits) * (Waveform::kLevels - 1)));
}

const std::vector<quint8> &levels()
{
    static const std::vector<quint8> table = [] {
        // Levels only rise: the curve is worked out between the first level's end and the last's start.
        std::vector<quint8> t(kFinite, quint8(Waveform::kLevels - 1));
        std::size_t from = 0, to = kFinite;
        while (from < to) { // the first entry above level 0
            const std::size_t middle = (from + to) / 2;
            levelOfEntry(middle) > 0 ? to = middle : from = middle + 1;
        }
        std::fill_n(t.begin(), from, quint8(0));
        for (int level = 0; from < kFinite && level < Waveform::kLevels - 1; ++from)
            t[from] = quint8(level = levelOfEntry(from));
        return t;
    }();
    return table;
}

int levelOf(const std::vector<quint8> &table, float luminance)
{
    if (!(luminance > 0.0f)) // black, a colour of no luminance, NaN
        return 0;
    quint32 bits;
    std::memcpy(&bits, &luminance, sizeof bits);
    const std::size_t i = bits >> kDropped;
    return i < kFinite ? table[i] : Waveform::kLevels - 1;
}

// Which of `count` positions the middle of pixel `i` of `size` falls in.
int positionOf(int i, int size, int count)
{
    return int((2 * qint64(i) + 1) * count / (2 * qint64(size)));
}

std::vector<quint8> reversed(const std::vector<quint8> &densities)
{
    std::vector<quint8> out(densities.size());
    constexpr std::size_t n = Waveform::kLevels;
    for (std::size_t at = 0; at + n <= densities.size(); at += n)
        std::copy_n(densities.begin() + qptrdiff(at), n, out.end() - qptrdiff(at + n));
    return out;
}

// `transpose`: the image's columns are the source's rows; then each side read from its other end.
Waveform rearranged(const Waveform &w, bool transpose, bool flipAcross, bool flipDown)
{
    Waveform out;
    out.across = transpose ? w.down : w.across;
    out.down = transpose ? w.across : w.down;
    const std::vector<quint8> &columns = transpose ? w.rows : w.columns, &rows = transpose ? w.columns : w.rows;
    out.columns = flipAcross ? reversed(columns) : columns;
    out.rows = flipDown ? reversed(rows) : rows;
    return out;
}

std::vector<quint8> densities(const std::vector<quint32> &counts)
{
    std::vector<quint32> used;
    used.reserve(counts.size());
    for (const quint32 c : counts)
        if (c > 0)
            used.push_back(c);
    std::vector<quint8> out(counts.size(), 0);
    if (used.empty())
        return out;
    const auto full = used.begin() + qptrdiff((used.size() - 1) * 99 / 100);
    std::nth_element(used.begin(), full, used.end());
    const double scale = 255.0 / std::log1p(double(*full));
    for (std::size_t i = 0; i < counts.size(); ++i)
        if (counts[i] > 0) // never none where there is a pixel
            out[i] = quint8(std::clamp(int(std::lround(std::log1p(double(counts[i])) * scale)), 1, 255));
    return out;
}

} // namespace

double Waveform::position(double nits)
{
    return color::nitsToPqDouble(std::clamp(nits, 0.0, double(color::kPqPeakNits)));
}

int Waveform::level(float luminance)
{
    return levelOf(levels(), luminance);
}

Waveform Waveform::oriented(int exif) const
{
    switch (exif) { // image.cpp's orient(): where the image's columns and rows are read from
    case 2: return rearranged(*this, false, true, false);
    case 3: return rearranged(*this, false, true, true);
    case 4: return rearranged(*this, false, false, true);
    case 5: return rearranged(*this, true, false, false);
    case 6: return rearranged(*this, true, true, false);
    case 7: return rearranged(*this, true, true, true);
    case 8: return rearranged(*this, true, false, true);
    default: return *this;
    }
}

Waveform Waveform::turned(int quarterTurns, bool mirrored) const
{
    // A quarter turn clockwise is EXIF 6, two are 3, three are 8.
    static constexpr int kTurns[4] = {1, 6, 3, 8};
    const int turn = kTurns[((quarterTurns % 4) + 4) % 4];
    return mirrored ? oriented(2).oriented(turn) : oriented(turn);
}

WaveformCounter::WaveformCounter(int width, int height)
    : m_width(std::max(1, width)), m_height(std::max(1, height)), m_across(std::min(m_width, Waveform::kPositions)),
      m_down(std::min(m_height, Waveform::kPositions)), m_column(std::size_t(m_width))
{
    for (int x = 0; x < m_width; ++x)
        m_column[std::size_t(x)] = quint16(positionOf(x, m_width, m_across));
}

std::unique_ptr<WaveformCounter::Counts> WaveformCounter::take()
{
    {
        const std::lock_guard<std::mutex> lock(m_mutex);
        if (!m_free.empty()) {
            std::unique_ptr<Counts> counts = std::move(m_free.back());
            m_free.pop_back();
            return counts;
        }
    }
    auto counts = std::make_unique<Counts>();
    counts->columns.resize(std::size_t(m_across) * Waveform::kLevels);
    counts->rows.resize(std::size_t(m_down) * Waveform::kLevels);
    return counts;
}

void WaveformCounter::give(std::unique_ptr<Counts> counts)
{
    const std::lock_guard<std::mutex> lock(m_mutex);
    m_free.push_back(std::move(counts));
}

void WaveformCounter::count(std::size_t begin, const float *rgba, std::size_t pixels)
{
    const std::vector<quint8> &table = levels();
    std::unique_ptr<Counts> counts = take();
    int x = int(begin % std::size_t(m_width)), y = int(begin / std::size_t(m_width));
    const float *p = rgba;
    for (std::size_t left = pixels; left > 0 && y < m_height; ++y, x = 0) {
        const int n = int(std::min(left, std::size_t(m_width - x)));
        quint32 *row = counts->rows.data() + std::size_t(positionOf(y, m_height, m_down)) * Waveform::kLevels;
        quint32 *columns = counts->columns.data();
        const quint16 *position = m_column.data() + x;
        for (int i = 0; i < n; ++i, p += 4) {
            if (!(p[3] > 0.0f))
                continue;
            const float premultiplied = color::luminance(p[0], p[1], p[2]);
            const int level = levelOf(table, p[3] == 1.0f ? premultiplied : premultiplied / p[3]);
            ++columns[std::size_t(position[i]) * Waveform::kLevels + std::size_t(level)];
            ++row[level];
        }
        left -= std::size_t(n);
    }
    give(std::move(counts));
}

Waveform WaveformCounter::finish()
{
    Waveform out;
    const std::unique_ptr<Counts> total = take();
    for (const std::unique_ptr<Counts> &other : m_free) {
        std::transform(total->columns.cbegin(), total->columns.cend(), other->columns.cbegin(), total->columns.begin(),
                       std::plus<>());
        std::transform(total->rows.cbegin(), total->rows.cend(), other->rows.cbegin(), total->rows.begin(), std::plus<>());
    }
    m_free.clear();
    out.across = m_across;
    out.down = m_down;
    out.columns = densities(total->columns);
    out.rows = densities(total->rows);
    return out;
}

void drawWaveform(QPainter &painter, const QRectF &rect, const Waveform &waveform, const QColor &ink)
{
    painter.save();
    painter.setClipRect(rect, Qt::IntersectClip);
    if (!waveform.isEmpty()) {
        // One pixel of the plot for each device pixel, the densest of the levels and positions it covers: a
        // highlight one column wide, or one level high, shows as bright as any (a mean would dim it).
        const QSizeF device = painter.deviceTransform().mapRect(rect).size();
        const int width = std::max(1, int(std::lround(device.width()))), height = std::max(1, int(std::lround(device.height())));
        const auto covered = [](int pixel, int pixels, int cells) { // the cells a pixel of the plot lies over
            const int from = int(qint64(pixel) * cells / pixels);
            return std::pair(from, std::max(from + 1, int((qint64(pixel + 1) * cells + pixels - 1) / pixels)));
        };
        QImage plot(width, height, QImage::Format_ARGB32_Premultiplied);
        std::array<quint8, Waveform::kLevels> densest;
        for (int x = 0; x < width; ++x) {
            densest.fill(0);
            const auto [first, last] = covered(x, width, waveform.across);
            for (int position = first; position < last; ++position)
                for (std::size_t level = 0; level < densest.size(); ++level)
                    densest[level] = std::max(densest[level], waveform.columns[std::size_t(position) * Waveform::kLevels + level]);
            for (int y = 0; y < height; ++y) { // bright at the top
                const auto [top, bottom] = covered(y, height, Waveform::kLevels);
                const int density = *std::max_element(densest.end() - bottom, densest.end() - top);
                reinterpret_cast<QRgb *>(plot.scanLine(y))[x] =
                    qPremultiply(qRgba(ink.red(), ink.green(), ink.blue(), ink.alpha() * density / 255));
            }
        }
        painter.drawImage(rect, plot);
    }
    painter.setRenderHint(QPainter::Antialiasing, false);
    for (const int nits : kWaveformMarks) {
        const bool white = nits == int(color::kSdrReferenceWhiteNits);
        QColor mark = ink;
        mark.setAlphaF((white ? 0.75f : 0.22f) * ink.alphaF());
        QPen pen(mark, 1.0);
        if (white)
            pen.setDashPattern({4.0, 3.0});
        pen.setCapStyle(Qt::FlatCap);
        painter.setPen(pen);
        const double y = rect.top() + (1.0 - Waveform::position(nits)) * rect.height();
        painter.drawLine(QPointF(rect.left(), y), QPointF(rect.right(), y));
    }
    painter.restore();
}
