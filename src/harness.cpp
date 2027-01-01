// The fidelity harness (docs/PLAN.md §10): see harness.h.
#include "harness.h"

#include "color.h"
#include "decoders.h"
#include "image.h"
#include "renderer.h"
#include "settings.h"
#ifdef IMAGEVIEWER_COMPARISON
#include "compare.h"
#endif

#include <QFile>
#include <QImage>
#include <QList>
#include <QPainter>
#include <QTextStream>

#include <algorithm>
#include <array>
#include <cmath>
#include <limits>
#include <optional>
#include <vector>

namespace {

// Little-endian float RGB, rows bottom to top (Portable Float Map).
bool writePfm(const QString &path, const std::vector<float> &rgba, int width, int height)
{
    QFile file(path);
    if (!file.open(QIODevice::WriteOnly))
        return false;
    file.write(QStringLiteral("PF\n%1 %2\n-1.0\n").arg(width).arg(height).toLatin1());
    std::vector<float> row(std::size_t(width) * 3);
    for (int y = height - 1; y >= 0; --y) {
        for (int x = 0; x < width; ++x)
            for (int c = 0; c < 3; ++c)
                row[std::size_t(x) * 3 + c] = rgba[(std::size_t(y) * width + x) * 4 + c];
        file.write(reinterpret_cast<const char *>(row.data()), qint64(row.size() * sizeof(float)));
    }
    return true;
}

// The output the harness renders for (--output, --white, --peak).
bool harnessOutput(const RenderOptions &opt, Renderer::Output *output)
{
    if (opt.output == QLatin1String("sdr"))
        *output = Renderer::sdrOutput();
    else if (opt.output == QLatin1String("edr"))
        *output = Renderer::edrOutput(opt.peak > 0 ? opt.peak : 4.0f);
    else if (opt.output == QLatin1String("scrgb"))
        *output = Renderer::scRgbOutput(opt.white > 0 ? opt.white : 80.0f, opt.peak > 0 ? opt.peak : 1000.0f);
    else if (opt.output == QLatin1String("pq"))
        *output = Renderer::pqOutput(opt.white > 0 ? opt.white : color::kSdrReferenceWhiteNits,
                                     opt.peak > 0 ? opt.peak : 1000.0f);
    else
        return false;
    return true;
}

// What the output shows at the device pixel (x, y) for a texel drawn 1:1, in its place: with the quality
// checks (D-169) where they change it, of `measured`, else the output stage alone.
void reference(const FalseColor::Checks &checks, const color::OutputStage &stage, float white, int x, int y,
               const float measured[4], float texel[4])
{
    float painted[3];
    if (!FalseColor::paint(checks, stage, white, x, y, measured, painted)) {
        color::applyOutputStage(stage, texel);
        return;
    }
    std::copy(painted, painted + 3, texel);
    texel[3] = 1.0f;
}

// An image for the harness, with its gain map (D-183) or as its file stores it.
Image decodeForHarness(const QString &path, bool gainMap)
{
    return decodeImage(path, 0, 0, true, false, nullptr, {}, gainMap);
}

std::optional<GainMapMix> mixOf(const Image &image)
{
    return image.alternate ? std::optional(image.alternate->mix) : std::nullopt;
}

// The texel that starts at value `at` as `output` shows it, and as the checks and the difference measure it: the
// same without a gain map.
void texelsOf(const Image &image, std::size_t at, const Renderer::Output &output, float shown[4], float measured[4])
{
    std::copy_n(image.pixels->data() + at, 4, shown);
    std::copy_n(shown, 4, measured);
    if (!image.alternate)
        return;
    const GainMapMix &mix = image.alternate->mix;
    float base[4], alternate[4];
    std::copy_n(shown, 4, base);
    std::copy_n(image.alternatePixels->data() + at, 4, alternate);
    mix.mix(mix.weight(output.peak / output.scale), base, alternate, shown);
    if (mix.alternateIsHdr())
        std::copy_n(alternate, 4, measured);
}

} // namespace

// `imageviewer --panel-check`: the legibility of the information panels (D-49), in each theme (D-164).
// Draws the panels' default style over a uniform image, at the level each theme reads worst on and at
// the output's peak, through the real shader and blending, reads the target back and measures, as
// luminance relative to SDR white, the panel's background and its label, value and outline pixels.
// Over content of absolute luminance (PQ) too, where that has a scale of its own: the interface keeps the
// system's SDR white (H3, D-169).
int panelCheck(const RenderOptions &opt, QVulkanInstance *vulkan)
{
    QTextStream out(stdout);
    Renderer::Output output;
    if (!harnessOutput(opt, &output)) {
        out << "error: unknown output " << opt.output << Qt::endl;
        return 2;
    }
    Renderer renderer(nullptr);
    renderer.setVulkanInstance(vulkan);
    QString error;
    if (!renderer.initialize(&error)) {
        out << "error: " << error << Qt::endl;
        return 4;
    }

    // 16-pixel cells: the background alone, then a label, a value and an outline pixel on it, a
    // glyph edge (a value half covering the background) and a value at half opacity on nothing.
    constexpr int cell = 16, cells = 6;
    const QSize size(cell * cells, cell);
    const Settings style; // the defaults
    Renderer::Frame frame;
    frame.imageRect = QRectF(QPointF(0, 0), QSizeF(size));
    frame.nearest = true;
    frame.overlayRects[Renderer::InfoLayer] = QRectF(QPointF(0, 0), QSizeF(size));
    const auto relativeLuminance = [&](const float *rgba) {
        if (output.mode == Renderer::OutputMode::Sdr)
            return double(color::luminance(color::srgbToLinear(rgba[0]), color::srgbToLinear(rgba[1]),
                                           color::srgbToLinear(rgba[2])));
        if (output.mode == Renderer::OutputMode::Pq) // BT.2020 primaries, nits
            return (0.2627 * color::pqToNits(rgba[0]) + 0.6780 * color::pqToNits(rgba[1])
                    + 0.0593 * color::pqToNits(rgba[2])) / output.scale;
        return double(color::luminance(rgba[0], rgba[1], rgba[2])) / output.scale;
    };
    const auto contrast = [](double a, double b) { return (std::max(a, b) + 0.05) / (std::min(a, b) + 0.05); };

    out << "output:    " << output.description << '\n';
    int failures = 0;
    for (const Theme *theme : {&kDarkTheme, &kLightTheme}) {
        const bool dark = theme->scheme == Qt::ColorScheme::Dark;
        out << "theme:     " << (dark ? "dark" : "light") << '\n';
        // The outline is the panel's own black or white (overlays.cpp drawPanelText()).
        const int edge = dark ? 0 : 255;
        QImage overlay(size, QImage::Format_RGBA8888_Premultiplied);
        overlay.fill(Qt::transparent);
        {
            QPainter painter(&overlay);
            painter.fillRect(QRect(0, 0, 5 * cell, cell), style.panelBackground(*theme));
            painter.fillRect(QRect(cell, 0, cell, cell), style.panelText(theme->labelGrey));
            painter.fillRect(QRect(2 * cell, 0, cell, cell), style.panelText(theme->valueGrey));
            painter.fillRect(QRect(3 * cell, 0, cell, cell), QColor(edge, edge, edge, style.panelText(0).alpha()));
            painter.setOpacity(0.5);
            painter.fillRect(QRect(4 * cell, 0, 2 * cell, cell), style.panelText(theme->valueGrey));
        }
        renderer.setOverlay(Renderer::InfoLayer, overlay);
        // What SDR shows (D-49): the premultiplied sRGB-encoded UI pixel over the encoded content,
        // with the sRGB curve extended above SDR white; relative luminance, 1 = SDR white.
        const auto sdrLike = [&](int c, float level) {
            const uchar *texel = overlay.constScanLine(cell / 2) + std::size_t(c * cell + cell / 2) * 4;
            const float under = color::linearToSrgb(level), keep = 1.0f - texel[3] / 255.0f;
            float rgb[3];
            for (int i = 0; i < 3; ++i)
                rgb[i] = color::srgbToLinear(texel[i] / 255.0f + under * keep);
            return double(color::luminance(rgb[0], rgb[1], rgb[2]));
        };
        // The labels must read against the panel itself (WCAG AA, 4.5:1) over the image each theme reads
        // worst on: the dark theme's light text over SDR white, the light theme's dark text over black,
        // and over SDR white too. Over the brightest content the output can show, against their outline
        // (off by default, D-58: over HDR highlights the dark theme's labels then need it; its option is
        // dormant, D-139). Every cell must come out as SDR would show it.
        const float peak = output.peak / output.scale;
        std::vector<float> levels = dark ? std::vector<float>{1.0f} : std::vector<float>{0.0f, 1.0f};
        if (peak > 1.0f)
            levels.push_back(peak); // an SDR output's peak is SDR white
        // The same levels again, from content of absolute luminance, where it has a scale of its own.
        const std::size_t passes = levels.size() * (output.absoluteScale != output.scale ? 2 : 1);
        for (std::size_t l = 0; l < passes; ++l) {
            const float level = levels[l % levels.size()];
            frame.absoluteLuminance = l >= levels.size();
            const float content = level * output.scale / Renderer::stageFor(output, frame).scale;
            auto pixels = std::make_shared<std::vector<qfloat16>>(std::size_t(size.width()) * size.height() * 4);
            for (std::size_t i = 0; i < pixels->size(); i += 4) {
                (*pixels)[i] = (*pixels)[i + 1] = (*pixels)[i + 2] = qfloat16(content);
                (*pixels)[i + 3] = qfloat16(1.0f);
            }
            renderer.setImage(pixels, size);
            frame.contentPeak = frame.contentLuminancePeak = std::max(content, 1.0f);
            std::vector<float> rgba;
            if (!renderer.renderToBuffer(frame, output, size, &rgba, &error)) {
                out << "error: " << error << Qt::endl;
                return 4;
            }
            double y[cells];
            for (int c = 0; c < cells; ++c)
                y[c] = relativeLuminance(&rgba[(std::size_t(cell / 2) * size.width() + c * cell + cell / 2) * 4]);
            const bool againstOutline = level > 1.0f;
            const double labelContrast = contrast(y[1], againstOutline ? y[3] : y[0]);
            out << "under " << level << (frame.absoluteLuminance ? " (absolute)" : "") << ": background " << y[0] << ", label " << y[1] << ", value " << y[2]
                << ", outline " << y[3] << ", glyph edge " << y[4] << ", half-opaque text " << y[5]
                << ", label contrast " << labelContrast << " against the " << (againstOutline ? "outline" : "background")
                << '\n';
            if (!(labelContrast >= 4.5)) {
                out << "FAIL: label contrast below 4.5:1" << '\n';
                ++failures;
            }
            for (int c = 0; c < cells; ++c) {
                const double expected = sdrLike(c, level);
                if (!(std::abs(y[c] - expected) <= 0.005 * std::max(1.0, expected))) {
                    out << "FAIL: cell " << c << " under " << level << ": " << y[c] << ", " << expected << " as in SDR" << '\n';
                    ++failures;
                }
            }
        }
    }
    out.flush();
    return failures == 0 ? 0 : 3;
}

// `imageviewer --render <file>`: the fidelity harness (docs/PLAN.md §10). Draws the
// image 1:1 offscreen through the real shader for a chosen output, reads the target
// back and compares every pixel with color::applyOutputStage().
int renderHarness(const QString &path, const RenderOptions &opt, QVulkanInstance *vulkan)
{
    QTextStream out(stdout);
    Image image = decodeForHarness(path, opt.gainMap);
    if (!image.isValid()) {
        out << "error: " << image.error << Qt::endl;
        return 1;
    }

    Renderer::Output output;
    if (!harnessOutput(opt, &output)) {
        out << "error: unknown output " << opt.output << Qt::endl;
        return 2;
    }

    if (opt.reduce > 1
        && (!opt.checks.falseColor || opt.checks.gamutWarning || image.width % opt.reduce || image.height % opt.reduce)) {
        out << "error: --reduce needs --false-color alone and an image whose sides it divides" << Qt::endl;
        return 2;
    }
    const QSize size(image.width / opt.reduce, image.height / opt.reduce);

    Renderer::Frame frame;
    frame.imageRect = QRectF(QPointF(0, 0), QSizeF(size));
    frame.nearest = true;
    frame.checks = opt.checks;
    frame.background[0] = frame.background[1] = frame.background[2] = 0.0f; // translucency over black
    frame.exposure = std::exp2(opt.exposureEv);
    frame.toneMap = opt.toneMap;
    frame.clipWarning = opt.clipColour.isValid();
    if (frame.clipWarning) {
        frame.clipColour[0] = float(opt.clipColour.redF());
        frame.clipColour[1] = float(opt.clipColour.greenF());
        frame.clipColour[2] = float(opt.clipColour.blueF());
    }
    frame.contentPeak = image.maxComponent;
    frame.contentLuminancePeak = image.maxLuminance;
    frame.absoluteLuminance = image.colour.isAbsolute();
    frame.gainMap = mixOf(image);
    const color::OutputStage stage = Renderer::stageFor(output, frame);

    Renderer renderer(nullptr);
    renderer.setVulkanInstance(vulkan);
    QString error;
    if (!renderer.initialize(&error)) {
        out << "error: " << error << Qt::endl;
        return 4;
    }
    renderer.setImage(image.pixels, QSize(image.width, image.height), image.alternatePixels);
    std::vector<float> gpu;
    if (!renderer.renderToBuffer(frame, output, size, &gpu, &error)) {
        out << "error: " << error << Qt::endl;
        return 4;
    }

    double worst = 0.0;
    std::size_t worstAt = 0;
    float expected[4];
    for (std::size_t i = 0; i < gpu.size(); i += 4) {
        const int x = int(i / 4) % size.width(), y = int(i / 4) / size.width();
        float brightest = -1.0f, measured[4];
        for (int t = 0; t < opt.reduce * opt.reduce; ++t) { // 1:1: the pixel's one texel
            float texel[4], content[4];
            const std::size_t at = (std::size_t(y * opt.reduce + t / opt.reduce) * std::size_t(image.width)
                                    + std::size_t(x * opt.reduce + t % opt.reduce)) * 4;
            texelsOf(image, at, output, texel, content);
            const float luminance = content[3] > 0.0f ? color::luminance(content[0], content[1], content[2]) / content[3] : 0.0f;
            if (t == 0 || luminance > brightest) {
                brightest = luminance;
                std::copy(texel, texel + 4, expected);
                std::copy(content, content + 4, measured);
            }
        }
        reference(opt.checks, stage, output.scale, x, y, measured, expected);
        for (int c = 0; c < 4; ++c) {
            // A NaN or infinity on either side is the worst possible error, never a silent pass.
            const double e = std::isfinite(gpu[i + c]) && std::isfinite(expected[c])
                                 ? std::abs(double(gpu[i + c]) - expected[c]) / std::max(1.0, std::abs(double(expected[c])))
                                 : std::numeric_limits<double>::infinity();
            if (!(e <= worst)) {
                worst = e;
                worstAt = i + c;
            }
        }
    }

    const double toNits = output.nitsPerUnit;
    out << "file:      " << path << '\n'
        << "backend:   " << renderer.backendName() << " (" << renderer.deviceName() << ")\n"
        << "output:    " << output.description << '\n'
        << "stage:     scale " << stage.scale << ", peak " << stage.peak << " (" << stage.peak * toNits
        << " nits), exposure " << stage.exposure << '\n';
    if (image.alternate)
        out << "gain map:  " << gainMapTypeName(image.alternate->mix.type) << ", weight "
            << Renderer::gainWeight(output, frame.gainMap) << '\n';
    if (stage.sourcePeak > stage.peak)
        out << "tone map:  BT.2390 " << stage.sourcePeak * toNits << " -> " << stage.peak * toNits << " nits, knee "
            << color::eetfKneeNits(float(stage.sourcePeak * toNits), float(stage.peak * toNits)) << " nits\n";
    else
        out << "tone map:  none (clip at " << stage.peak * toNits << " nits)\n";
    const std::size_t px = worstAt / 4;
    out << "max error: " << worst << " at (" << px % std::size_t(size.width()) << ',' << px / std::size_t(size.width())
        << ") channel " << worstAt % 4 << '\n'
        << "pixel[0,0]: " << gpu[0] << ' ' << gpu[1] << ' ' << gpu[2] << " a=" << gpu[3] << Qt::endl;

    if (!opt.pfm.isEmpty() && !writePfm(opt.pfm, gpu, size.width(), size.height())) {
        out << "error: cannot write " << opt.pfm << Qt::endl;
        return 5;
    }
    if (worst > opt.tolerance) {
        out << "FAIL: GPU output differs from the reference by more than " << opt.tolerance << Qt::endl;
        return 3;
    }
    return 0;
}

#ifdef IMAGEVIEWER_COMPARISON
// `imageviewer --render <A> --compare <B> --compare-mode <mode>`: the A/B comparison's harness (D-140). A
// and B of one size drawn 1:1 offscreen in a mode (side by side: a target twice as wide), without the
// divider, and every pixel compared with the CPU's: A's or B's output stage, each at its own scale with the
// EETF shared, or ΔE_ITP's band colour (Comparison) drawn as the interface's colours. Where ΔE_ITP lies
// within kBandEdgeMargin of a band's edge, either band's colour passes: the GPU computes in single precision,
// and PQ's exponent (78.84) multiplies its log2()'s error: about 0.005 of ΔE_ITP on Mesa's lavapipe, and
// at least 0.045 on Metal, whose shaders Qt compiles with fast math (`MTLCompileOptions`' default), near
// 6000 cd/m². Every other pixel must show its own band.
namespace {
constexpr double kBandEdgeMargin = 0.25; // ΔE_ITP: a quarter of BT.2124's threshold of perception (1)
}
int compareHarness(const QString &pathA, const RenderOptions &opt, QVulkanInstance *vulkan)
{
    QTextStream out(stdout);
    const Image a = decodeForHarness(pathA, opt.gainMap), b = decodeForHarness(opt.compare, opt.gainMap);
    for (const Image *image : {&a, &b})
        if (!image->isValid()) {
            out << "error: " << image->error << Qt::endl;
            return 1;
        }
    if (a.width != b.width || a.height != b.height) {
        out << "error: A and B must be of one size" << Qt::endl;
        return 2;
    }
    Renderer::Output output;
    if (!harnessOutput(opt, &output)) {
        out << "error: unknown output " << opt.output << Qt::endl;
        return 2;
    }
    Comparison comparison;
    comparison.setOn(true);
    const QString mode = opt.compareMode.toLower();
    if (mode == QLatin1String("wipe") || mode.isEmpty())
        comparison.setMode(Comparison::Mode::Wipe);
    else if (mode == QLatin1String("toggle"))
        comparison.setMode(Comparison::Mode::Toggle);
    else if (mode == QLatin1String("side"))
        comparison.setMode(Comparison::Mode::SideBySide);
    else if (mode == QLatin1String("difference"))
        comparison.setMode(Comparison::Mode::Difference);
    else {
        out << "error: unknown comparison mode " << opt.compareMode << Qt::endl;
        return 2;
    }
    if (opt.compareSwap)
        comparison.swap();
    const QSize imageSize(a.width, a.height);
    const bool side = comparison.mode() == Comparison::Mode::SideBySide;
    const QSize size(side ? 2 * a.width : a.width, a.height);
    const QRectF aRect(comparison.viewOrigin(QSizeF(size)), QSizeF(imageSize));
    const Comparison::Layout layout = comparison.layout(aRect, QSizeF(imageSize), QSizeF(size));

    Renderer::Frame frame;
    frame.imageRect = layout.a;
    frame.nearest = true;
    frame.background[0] = frame.background[1] = frame.background[2] = 0.0f;
    frame.exposure = std::exp2(opt.exposureEv);
    frame.toneMap = opt.toneMap;
    frame.contentPeak = a.maxComponent;
    frame.contentLuminancePeak = a.maxLuminance;
    frame.absoluteLuminance = a.colour.isAbsolute();
    frame.second = true;
    frame.secondRect = layout.b;
    frame.firstClip = layout.clipA;
    frame.secondClip = layout.clipB;
    frame.difference = layout.difference;
    frame.secondNearest = true;
    frame.secondContentPeak = b.maxComponent;
    frame.secondContentLuminancePeak = b.maxLuminance;
    frame.secondAbsoluteLuminance = b.colour.isAbsolute();
    frame.gainMap = mixOf(a);
    frame.secondGainMap = mixOf(b);
    if (!layout.difference) // which shows neither image
        frame.checks = opt.checks;
    const color::OutputStage stageA = Renderer::stageFor(output, frame), stageB = Renderer::stageFor(output, frame, true);

    Renderer renderer(nullptr);
    renderer.setVulkanInstance(vulkan);
    QString error;
    if (!renderer.initialize(&error)) {
        out << "error: " << error << Qt::endl;
        return 4;
    }
    renderer.setImage(a.pixels, imageSize, a.alternatePixels);
    renderer.setSecondImage(b.pixels, imageSize, b.alternatePixels);
    std::vector<float> gpu;
    if (!renderer.renderToBuffer(frame, output, size, &gpu, &error)) {
        out << "error: " << error << Qt::endl;
        return 4;
    }

    double worst = 0.0;
    std::size_t worstAt = 0, edges = 0, shownA = 0, shownB = 0, differing = 0;
    for (int y = 0; y < size.height(); ++y) {
        for (int x = 0; x < size.width(); ++x) {
            const QPointF p(x + 0.5, y + 0.5);
            const std::size_t at = (std::size_t(y) * std::size_t(size.width()) + std::size_t(x)) * 4;
            std::vector<std::array<float, 4>> accepted;
            if (layout.difference) {
                const std::size_t t = (std::size_t(y) * std::size_t(a.width) + std::size_t(x)) * 4;
                float shown[4], ca[4], cb[4]; // measured: the HDR version of an image with a gain map
                texelsOf(a, t, output, shown, ca);
                texelsOf(b, t, output, shown, cb);
                const bool same = std::equal(ca, ca + 4, cb);
                const double deltaE = same ? 0.0 : Comparison::difference(ca, cb);
                differing += same ? 0 : 1;
                QList<int> bands = {same ? 0 : std::max(1, Comparison::band(deltaE))};
                for (const double edge : Comparison::kBandEdges)
                    if (!same && std::abs(deltaE - edge) <= std::max(kBandEdgeMargin, 1e-2 * edge)) {
                        bands = {Comparison::band(edge * (1.0 - 2e-2)), Comparison::band(edge * (1.0 + 2e-2))};
                        ++edges;
                    }
                for (const int band : bands) {
                    const std::array<float, 3> colour = Comparison::bandColour(band);
                    std::array<float, 4> e = {0.0f, 0.0f, 0.0f, 1.0f};
                    for (int c = 0; c < 3; ++c)
                        e[c] = color::srgbToLinear(colour[c]) * output.scale; // the interface's colours
                    color::encodeOutput(stageA.encoding, e.data());
                    accepted.push_back(e);
                }
            } else {
                const char which = Comparison::imageAt(layout, p);
                const Image &image = which == 'B' ? b : a;
                const QRectF &rect = which == 'B' ? layout.b : layout.a;
                (which == 'B' ? shownB : shownA) += 1;
                const std::size_t t = (std::size_t(y) * std::size_t(a.width) + std::size_t(x - int(rect.left()))) * 4;
                std::array<float, 4> e;
                float measured[4];
                texelsOf(image, t, output, e.data(), measured);
                reference(frame.checks, which == 'B' ? stageB : stageA, output.scale, x, y, measured, e.data());
                accepted.push_back(e);
            }
            double best = std::numeric_limits<double>::infinity();
            for (const std::array<float, 4> &e : accepted) {
                double pixelWorst = 0.0;
                for (int c = 0; c < 3; ++c) {
                    const double d = std::isfinite(gpu[at + c]) && std::isfinite(e[c])
                                         ? std::abs(double(gpu[at + c]) - e[c]) / std::max(1.0, std::abs(double(e[c])))
                                         : std::numeric_limits<double>::infinity();
                    pixelWorst = std::max(pixelWorst, d);
                }
                best = std::min(best, pixelWorst);
            }
            if (!(best <= worst)) {
                worst = best;
                worstAt = at;
            }
        }
    }
    const std::size_t px = worstAt / 4;
    out << "file:      " << pathA << " | " << opt.compare << '\n'
        << "backend:   " << renderer.backendName() << " (" << renderer.deviceName() << ")\n"
        << "output:    " << output.description << '\n'
        << "mode:      " << mode << (opt.compareSwap ? " (swapped)" : "") << ", A " << shownA << " px, B " << shownB
        << " px, differing " << differing << " px, at a band's edge " << edges << '\n'
        << "stages:    A scale " << stageA.scale << ", B scale " << stageB.scale << ", peak " << stageA.peak
        << ", source peak " << stageA.sourcePeak << '\n'
        << "max error: " << worst << " at (" << px % std::size_t(size.width()) << ',' << px / std::size_t(size.width())
        << ")" << Qt::endl;
    if (!opt.pfm.isEmpty() && !writePfm(opt.pfm, gpu, size.width(), size.height())) {
        out << "error: cannot write " << opt.pfm << Qt::endl;
        return 5;
    }
    if (worst > opt.tolerance) {
        out << "FAIL: GPU output differs from the reference by more than " << opt.tolerance << Qt::endl;
        return 3;
    }
    return 0;
}
#endif
