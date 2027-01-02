// GPU presentation through QRhi with an SDR or HDR swapchain (decision D-09).
#pragma once

#include "color.h"
#include "falsecolor.h"
#include "gainmap.h"

#include <QtGui/qtguiglobal.h>

// Vulkan is used on Linux only (Windows: Direct3D, macOS: Metal).
#if defined(Q_OS_LINUX) && QT_CONFIG(vulkan) && __has_include(<vulkan/vulkan.h>)
#define IMAGEVIEWER_VULKAN 1
#endif

#include <QFloat16>
#include <QImage>
#include <QPoint>
#include <QRectF>
#include <QSize>
#include <QString>

#include <array>
#include <memory>
#include <optional>
#include <vector>

class QWindow;
class QRhi;
class QRhiBuffer;
class QRhiCommandBuffer;
class QRhiGraphicsPipeline;
class QRhiRenderPassDescriptor;
class QRhiRenderTarget;
class QRhiResourceUpdateBatch;
class QRhiSampler;
class QRhiShaderResourceBindings;
class QRhiSwapChain;
class QRhiTexture;
class QOffscreenSurface;
class QVulkanInstance;

class Renderer {
public:
    using OutputMode = color::OutputEncoding;

    struct Output {
        OutputMode mode = OutputMode::Sdr;
        float scale = 1.0f;         // output units per working unit for relative content (1.0 = SDR white)
        float absoluteScale = 1.0f; // same, for absolute-luminance content (PQ): 203 nits per working unit
        float peak = 1.0f;          // brightest representable value, in output units
        float nitsPerUnit = color::kSdrReferenceWhiteNits; // luminance of one output unit (EETF domain)
        bool measured = true; // the peak and SDR white come from the system, not Qt's defaults
        QString description;
    };

    // Output parameters per swapchain kind. Nits are cd/m2.
    static Output sdrOutput();
    static Output edrOutput(float headroom);                // macOS: 1.0 = SDR white, relative only
    static Output scRgbOutput(float whiteNits, float peakNits); // Windows: 1.0 = 80 nits
    static Output pqOutput(float whiteNits, float peakNits);    // HDR10, output units are nits

    // UI layers drawn over the image at SDR white, each from its own small texture so
    // that changing one (hover feedback) does not re-upload the others.
    // The color picker's panel (D-115) right above the information panel: its loupe and swatches are
    // drawn from the image under the layers that follow it.
    // The A/B comparison's labels and its difference's legend (D-140) over the gallery; the previous and
    // the next image's buttons in one layer, as they never show together (D-140).
    // The quality checks' waveform and legend (D-169) in one layer, under every other: a long notice, or
    // the gallery's enlarged thumbnail, lies over them.
    // The tooltip (D-116) over everything else. The menus are windows of their own (D-148).
    enum OverlayLayer {
        ScopesLayer, InfoLayer, PickerLayer, InfoBarLayer, GalleryLayer, ComparisonLayer, NavigationButtonLayer,
        SlideshowLayer, ToolbarLayer, MessageLayer, TooltipLayer,
        OverlayLayerCount // eleven: the shaders' layers[] and overlay samplers follow
    };
    static_assert(PickerLayer == 2, "image.frag shows the picker's colours under this layer by its number");
    // image.frag samples the image, each overlay layer, the zoom's detail and a second image (bindings 1 to
    // 3 + OverlayLayerCount): Direct3D 11 and Metal give a shader stage 16 samplers, as many as
    // Vulkan promises at least. Fourteen now: two more at most, or another way to draw. The two versions of an
    // image with a gain map are the layers of its one texture (D-183).
    static constexpr int kSamplersPerStage = 16;
    static_assert(1 + OverlayLayerCount + 1 + 1 <= kSamplersPerStage, "image.frag's samplers must fit one shader stage");

    // Swapchain choice; IMAGEVIEWER_OUTPUT=sdr|hdr10 still overrides it (tests, diagnosis).
    enum class OutputPreference { Automatic, Sdr, Hdr10 };

    // What to draw this frame. Rectangles are in device pixels, origin top-left.
    struct Frame {
        QRectF imageRect;      // where the (oriented) image lands
        int quarterTurns = 0;  // view rotation, clockwise
        bool mirrored = false; // horizontal mirror applied before rotation
        bool nearest = false;  // magnification without interpolation
        float exposure = 1.0f; // linear multiplier
        bool toneMap = true;   // BT.2390 EETF when the content exceeds the output peak; otherwise clip
        bool clipWarning = false; // not drawn with False Color, which shows another image (D-169)
        float clipColour[3] = {}; // sRGB-encoded: what it paints them with (D-175)
        FalseColor::Checks checks; // the quality checks on the image (D-169), before exposure and tone mapping
        float contentPeak = 0.0f;          // brightest RGB component, working units
        float contentLuminancePeak = 0.0f; // brightest luminance, working units
        bool absoluteLuminance = false;    // PQ content: keep absolute nits where the output allows it
        // An image with a gain map, while it is used (D-183): the image's two versions (setImage()) mixed for
        // what the output has above SDR white (gainWeight()), its brightness then relative to SDR white. The
        // checks and the difference measure the HDR one. The second image's likewise.
        std::optional<GainMapMix> gainMap;
        std::optional<GainMapMix> secondGainMap;
        QRectF overlayRects[OverlayLayerCount]; // empty: layer not drawn
        float background[3] = {0.129f, 0.129f, 0.129f}; // sRGB-encoded
        // Checks behind translucent image pixels, anchored to the image: `checkerCells` is the
        // number of cells along the texture's width and height; every other cell uses
        // `checkerColour` (sRGB-encoded) instead of the background. Off in the harness.
        bool checkerboard = false;
        float checkerCells[2] = {0.0f, 0.0f};
        float checkerColour[3] = {0.0f, 0.0f, 0.0f};
        // The zoom's detail (setDetail()) over the part of the image it covers (D-93).
        bool detail = false;
        // The color picker (D-115), device pixels; an empty loupeRect: none. The loupe shows
        // `loupeCells` × `loupeCells` texels in squares, `loupeTexel` (the texture's column and row)
        // in the middle, turned and mirrored as the image is; currentRect shows that texel alone,
        // pickedRect `pickedColour` (linear scRGB, premultiplied, working units; alpha < 0: nothing
        // picked). Through the image's output stage; where there is no image (or nothing picked), checks
        // of `pickerCheck` device pixels in the checkerboard's colours, under translucent colours too.
        QRectF loupeRect;
        QPoint loupeTexel;
        int loupeCells = 11;
        QRectF currentRect;
        QRectF pickedRect;
        float pickedColour[4] = {0.0f, 0.0f, 0.0f, -1.0f};
        float pickerCheck = 5.0f;
        // The magnifier (D-125), device pixels: a lens of `lensRadius` (0: none) around `lensCentre`
        // that shows the image `lensMagnification` times larger than the view, each texel a square,
        // through the image's output stage; at its edge a ring `lensRing` wide in the interface's grey
        // (`lensRingGrey`, sRGB-encoded, at `lensRingOpacity`), a dark line `lensLine` wide outside it.
        QPointF lensCentre;
        double lensRadius = 0.0;
        double lensMagnification = 1.0;
        float lensRing = 2.0f;
        float lensRingGrey = 240.0f / 255.0f;
        float lensRingOpacity = 1.0f;
        float lensLine = 1.0f;
        // The grid lines (D-132), device pixels: the image's width and height each cut into `gridParts`
        // equal parts (0: none), a line `gridLine` wide at every cut but the image's edges, in dashes
        // `gridDash` long, white (SDR white, as the interface) and black in turn, from the image's edge.
        int gridParts = 0;
        float gridLine = 1.0f;
        float gridDash = 4.0f;
        // A second image (setSecondImage(); the A/B comparison, D-140), drawn while `second` is set and
        // the image is shown: in place of the image quad, a quad over the whole target shows the image
        // only within `firstClip` and the second, turned and mirrored as the image, at `secondRect` within
        // `secondClip` (device pixels; empty: nowhere); or, with `difference`, their colour difference
        // (ΔE_ITP, ITU-R BT.2124, in Comparison's bands) over the image's texels within `firstClip`, the
        // second resampled to the image's grid where they differ in size. The second keeps its own scale
        // (`secondAbsoluteLuminance`: PQ content); exposure, the clipping warning and the EETF are shared,
        // the EETF's source peak the brighter of the two (stageFor()). Its own interpolation
        // (`secondNearest`) and checkerboard (`secondCheckerCells` across its texture; 0: none). The color
        // picker's loupe reads the second where `loupeOnSecond` (loupeTexel then its texel). A divider at
        // `dividerX` (device pixels; < 0: none), `dividerWidth` wide in the interface's grey
        // (`dividerGrey`, sRGB-encoded, at `dividerOpacity`) with a dark line `dividerLine` wide on either
        // side, from `dividerTop` to `dividerBottom` (device pixels), and a round handle of `dividerHandle`
        // radius (0: none) centred at `dividerHandleY`.
        bool second = false;
        QRectF secondRect;
        QRectF firstClip;
        QRectF secondClip;
        bool difference = false;
        bool secondNearest = false;
        float secondContentPeak = 0.0f;
        float secondContentLuminancePeak = 0.0f;
        bool secondAbsoluteLuminance = false;
        float secondCheckerCells[2] = {0.0f, 0.0f};
        bool loupeOnSecond = false;
        double dividerX = -1.0;
        float dividerWidth = 2.0f;
        float dividerGrey = 240.0f / 255.0f;
        float dividerOpacity = 1.0f;
        float dividerLine = 1.0f;
        float dividerHandle = 0.0f;
        float dividerHandleY = 0.0f;
        float dividerTop = 0.0f;
        float dividerBottom = 1.0e9f; // every row
    };

    // The texture coordinates (0 to 1 across the texture, x then y) under `position` (device pixels)
    // as `frame` places the image, turned and mirrored: what the image quad draws there.
    static QPointF textureCoordinates(const Frame &frame, const QPointF &position);

    // The output-stage parameters the shader receives for the image layer; `second`: for the second image,
    // its own scale (Frame::secondAbsoluteLuminance), the rest shared (D-140).
    static color::OutputStage stageFor(const Output &output, const Frame &frame, bool second = false);
    // How much of its alternate version `output` shows of an image with a gain map (D-183): 0 without one.
    static float gainWeight(const Output &output, const std::optional<GainMapMix> &gainMap);
    // The brightest component and luminance (1.0 = SDR white) of what `output` is given of an image whose own are
    // these: its gain map mixed in. `slack`: how far above the output's peak they may end with nothing to tone map or
    // to report, cut there. An image's own by a rounding, under half a step of 10 bits at white: the white of Apple's
    // and Google's Display P3 profiles has a luminance of 1.000015, and every such photograph with a white pixel was
    // tone mapped on an SDR display (D-183). A mix made for that very output, by what the map's offsets leave (1.6 %
    // at most).
    struct Peaks {
        float component = 0.0f, luminance = 0.0f, slack = 1.001f;
    };
    static Peaks shownPeaks(const Output &output, const std::optional<GainMapMix> &gainMap, float component, float luminance);

    enum class RenderResult { Done, NotReady, DeviceLost };

    // `window` may be null for offscreen use (renderToBuffer).
    explicit Renderer(QWindow *window);
    ~Renderer();

    // Offscreen Vulkan needs an instance; windows bring their own.
    void setVulkanInstance(QVulkanInstance *instance) { m_vulkanInstance = instance; }
    bool initialize(QString *error);
    // Drops every GPU object and the QRhi itself; initialize() may be called again
    // (recovery after RenderResult::DeviceLost). Pending pixels are discarded too.
    void releaseResources();
    void releaseSwapChain();
    // macOS: whether the display's headroom, which follows its brightness, is no longer the last frame's.
    bool headroomChanged() const;
    // Re-evaluates the swapchain format (e.g. after moving to another screen, or HDR switched on or off).
    void refreshOutput();

    // Linear scRGB, premultiplied RGBA16F. The buffer is shared (preload cache, decision D-33)
    // and only read; the renderer keeps its reference until the upload has been submitted.
    // `alternate`: the other version of an image with a gain map (D-183), of the same size, put on the GPU
    // once a frame needs it; until then both buffers are kept.
    void setImage(std::shared_ptr<const std::vector<qfloat16>> pixels, QSize size,
                  std::shared_ptr<const std::vector<qfloat16>> alternate = {});
    // Another frame of the image shown (same size): uploaded into the same texture.
    void setFrame(std::shared_ptr<const std::vector<qfloat16>> pixels, QSize size);
    void clearImage();
    // The zoom's detail (D-93): `rect` of the image (texture coordinates, 0 to 1) drawn again at the
    // scale shown, `size` pixels in the image's layout. Drawn instead of the image there while a
    // frame asks for it (Frame::detail), through the same output stage. A new image clears it.
    void setDetail(std::shared_ptr<const std::vector<qfloat16>> pixels, QSize size, QRectF rect);
    void clearDetail();
    // A second image (the A/B comparison, D-140), as setImage(), in a texture of its own: drawn while a
    // frame asks for it (Frame::second); otherwise nothing changes. clearSecondImage() gives its memory back.
    void setSecondImage(std::shared_ptr<const std::vector<qfloat16>> pixels, QSize size,
                        std::shared_ptr<const std::vector<qfloat16>> alternate = {});
    void clearSecondImage();
    // True once after the second image could not be put on the GPU; it is then not drawn.
    bool takeSecondImageUploadFailure();
    void setOverlay(int layer, const QImage &overlay); // RGBA8888_Premultiplied, device pixels; null hides
    void setOutputPreference(OutputPreference preference);

    RenderResult render(const Frame &frame);
    // True once after an image could not be put on the GPU (e.g. larger than the
    // device allows); the image is then not shown.
    bool takeImageUploadFailure();
    // ...and after the other version of the image, or of the second, could not: the image is shown, as its
    // file stores it.
    bool takeAlternateUploadFailure(bool second);

    // Fidelity harness: draws `frame` with `output` into a float target of `size`
    // cleared to transparent black and reads it back (RGBA, rows top to bottom), with the
    // overlay layers the frame places, as on screen.
    bool renderToBuffer(const Frame &frame, const Output &output, QSize size, std::vector<float> *rgba,
                        QString *error);

    const Output &output() const { return m_output; }
    // The window's surface in device pixels, as the swapchain renders it (not always the window's
    // size times its device pixel ratio, rounded: fractional ratios); empty before it exists.
    QSize surfaceSize() const;
    QString backendName() const;
    QString deviceName() const;
    int maxTextureSize() const;

private:
    static constexpr int kVertexStride = 4 * sizeof(float); // x, y, u, v
    static constexpr int kQuadBytes = 4 * kVertexStride;
    static constexpr int kUniformBytes = 1024; // the shaders' uniform block (offscreen.cpp's Uniforms)
    // The image's, one per layer, the magnifier's (D-125), the window's while two images are compared (D-140).
    static constexpr int kQuads = 3 + OverlayLayerCount;

    bool createRhi();
    int chooseFormat() const; // QRhiSwapChain::Format
    bool displaysChanged() const;
    bool createSwapChainResources();
    void destroySwapChainResources();
    bool ensureSwapChain();
    void updateOutput();
    bool outputIsMeasured() const; // hdrInfo comes from the OS, not Qt's built-in defaults
    // `checks`: with the quality checks (D-169), a second build of the same shader.
    QRhiGraphicsPipeline *createPipeline(QRhiRenderPassDescriptor *renderPass, bool checks);
    QRhiResourceUpdateBatch *takeUpdates(const Frame &frame, const Output &output); // pending uploads for this frame
    void uploadsEnded(); // the frame that carried them has been submitted
    void bindImageTexture(QRhiTexture *texture); // with the overlay textures
    // `outside`: what the clear colour is in linear output units (overlay quads need it).
    void recordFrame(QRhiCommandBuffer *cb, QRhiRenderTarget *target, QRhiGraphicsPipeline *pipeline,
                     QRhiResourceUpdateBatch *updates, const Frame &frame, const Output &output,
                     const float clearColour[4], const float outside[3], QRhiResourceUpdateBatch *afterPass);

    QWindow *m_window;
    QVulkanInstance *m_vulkanInstance = nullptr;
    std::unique_ptr<QOffscreenSurface> m_fallbackSurface;
    QRhi *m_rhi = nullptr;
    QRhiSwapChain *m_swapChain = nullptr;
    QRhiRenderPassDescriptor *m_renderPass = nullptr;
    QRhiGraphicsPipeline *m_pipeline = nullptr;
    QRhiGraphicsPipeline *m_checksPipeline = nullptr; // made by the first frame with a quality check on
    QRhiBuffer *m_vertices = nullptr;
    QRhiBuffer *m_imageUniforms = nullptr;
    QRhiSampler *m_linearSampler = nullptr;
    QRhiSampler *m_nearestSampler = nullptr;
    QRhiSampler *m_detailSampler = nullptr;
    QRhiTexture *m_placeholderTexture = nullptr; // transparent (createPlaceholder()), bound while there is no detail
    QRhiTexture *m_placeholderImage = nullptr;   // ...while there is no image: an array, as an image's texture is
    QRhiTexture *m_imageTexture = nullptr;       // null when there is no image
    QRhiTexture *m_detailTexture = nullptr;      // the zoom's detail; null when there is none
    QRhiTexture *m_secondTexture = nullptr;      // the second image (D-140); null when there is none
    QRhiTexture *m_boundImage = nullptr;         // the image texture or the placeholder
    QRhiShaderResourceBindings *m_imageBindingsLinear = nullptr;
    QRhiShaderResourceBindings *m_imageBindingsNearest = nullptr;
    struct OverlaySlot {
        QRhiTexture *texture = nullptr;
        QImage pending;
        bool isPending = false;
        bool present = false;
    };
    std::array<OverlaySlot, OverlayLayerCount> m_overlays;
    OutputPreference m_outputPreference = OutputPreference::Automatic;
    QRhiResourceUpdateBatch *m_initialUpdates = nullptr;
    bool m_swapChainReady = false;
    bool m_outputDirty = true; // hdrInfo must be read again
    Output m_output;

    using Pixels = std::shared_ptr<const std::vector<qfloat16>>;
    // Waiting for the next frame, or kept with an alternate that no frame has needed yet (D-183).
    Pixels m_pendingPixels, m_pendingAlternate;
    QSize m_pendingSize;
    Pixels m_pendingDetail; // as m_pendingPixels, for the detail
    QSize m_pendingDetailSize;
    QRectF m_pendingDetailRect;
    QRectF m_detailRect; // what m_detailTexture covers, texture coordinates
    bool m_detailPending = false;
    Pixels m_pendingSecond, m_pendingSecondAlternate; // as m_pendingPixels, for the second image
    QSize m_pendingSecondSize;
    bool m_secondPending = false;
    bool m_secondUploadFailed = false;
    bool m_imagePending = false;
    std::vector<Pixels> m_inFlight; // they back an upload until the frame ends
    bool m_hasImage = false;
    bool m_frameUpdate = false; // the pending pixels are a new frame for the current texture
    bool m_imageUploadFailed = false;
    std::array<bool, 2> m_alternateUploadFailed{}; // the image's, the second's
};
