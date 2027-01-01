// Decoded samples (decoders.h) into what the renderer takes: linear scRGB, premultiplied, as half
// floats (D-21), oriented and reduced. Split from image.cpp (D-176).
#pragma once

#include "decoders.h"
#include "histogram.h"
#include "waveform.h"

#include <QtConcurrent/QtConcurrentMap>

#include <algorithm>
#include <cstring>
#include <memory>
#include <type_traits>
#include <vector>

// Runs fn(range) for consecutive ranges of [0, count) on the global thread pool.
struct Range {
    std::size_t begin;
    std::size_t end;
    float max;
    float maxLuminance;
    std::shared_ptr<Histogram> histogram = {}; // this range's counts (convertFrame())
};

template <typename Fn>
void forEachRange(std::size_t count, std::size_t chunk, Fn fn, std::vector<Range> *rangesOut = nullptr)
{
    std::vector<Range> ranges;
    for (std::size_t b = 0; b < count; b += chunk)
        ranges.push_back({b, std::min(count, b + chunk), 0.0f, 0.0f});
    QtConcurrent::blockingMap(ranges, fn);
    if (rangesOut)
        rangesOut->swap(ranges);
}

template <typename T>
float readSample(const unsigned char *p)
{
    T v;
    std::memcpy(&v, p, sizeof v);
    if constexpr (std::is_same_v<T, quint8>)
        return v / 255.0f;
    else if constexpr (std::is_same_v<T, quint16>)
        return v / 65535.0f;
    else
        return float(v); // qfloat16 or float
}

// The display buffer of one decoded frame.
struct Converted {
    std::vector<qfloat16> pixels; // linear scRGB, premultiplied
    int width = 0;
    int height = 0;
    float maxComponent = 0.0f;
    float maxLuminance = 0.0f;
    std::shared_ptr<const Histogram> histogram; // with a counter
    std::shared_ptr<const Waveform> waveform;   // ...likewise
};

// Box-filters a premultiplied linear half-float buffer by an integer factor (every gallery
// thumbnail, and an image over the GPU's texture limit). Row by row: each source row is turned
// into floats at once (Qt's vectorized conversion), each box's part of it summed in float over
// at most kBlock pixels, so that the error stays far below a half float's precision whatever
// the factor, and those sums gathered in double; the last column and row of boxes may be
// narrower, each divided by its own area.
std::vector<qfloat16> downscale(const std::vector<qfloat16> &src, int &w, int &h, int factor);

// One fused, parallel pass: native samples -> linear scRGB -> premultiplied half floats; then
// the orientation, applied once, and the reduction by `factor` (1: none). With a `counter`, the
// histogram on the way, from the native samples and the converted floats (D-115), and the waveform
// (D-169).
Converted convertFrame(Decoded &dec, const color::Converter &converter, int factor,
                       const HistogramCounter *counter = nullptr);
// The same for an image with a gain map (D-183), and its other version, the map applied in full, into
// *alternate, whose histogram and waveform are counted with `alternateCounter`.
Converted convertFrame(Decoded &dec, const color::Converter &converter, int factor, const HistogramCounter *counter,
                       const GainMapApplier *gain, const HistogramCounter *alternateCounter, Converted *alternate);

// A thumbnail (D-176): what convertFrame() gives with `factor`, but the average of each box taken straight
// from the samples, read in pieces (Decoded::pieces) or whole, and converted once where the colour allows it;
// never the whole image as floats. Its peaks are the thumbnail's own. False when a piece cannot be read, or
// once `cancel` is set. Runs on the calling thread and on low-priority threads all thumbnails share.
bool reduceFrame(Decoded &dec, const color::Converter &converter, int factor, const std::atomic_bool *cancel, Converted *out);
// The calling thread, one of the gallery's or of those, gives way to the image shown: QThreadPool's priority does
// so on Windows and macOS, and on Linux nothing (its default scheduler ignores it), where a nice value does.
void yieldToTheImageShown();
// Ends those threads (see shutdownDecoders()).
void stopReductionThreads();
