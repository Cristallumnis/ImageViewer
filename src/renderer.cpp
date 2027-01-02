#include "renderer.h"

#include <rhi/qrhi.h>

#include <QCoreApplication>
#include <QFile>
#include <QLocale>
#include <QLoggingCategory>
#include <QMatrix4x4>
#include <QOffscreenSurface>
#include <QWindow>

#include <algorithm>
#include <cstring>
#include <utility>

#if defined(Q_OS_WIN)
#include <qt_windows.h> // windows.h, with NOMINMAX, before the next one includes it
#include <QtGui/private/qdxgihdrinfo_p.h> // the displays as DXGI sees them now (displaysChanged())
#endif

Q_LOGGING_CATEGORY(lcRender, "imageviewer.render")

namespace {

constexpr float kScRgbUnitNits = 80.0f; // scRGB: 1.0 = 80 cd/m2 (IEC 61966-2-2)

QShader loadShader(const QString &name)
{
    QFile file(name);
    return file.open(QIODevice::ReadOnly) ? QShader::fromSerialized(file.readAll()) : QShader();
}

// A transparent texture, bound where the image, an overlay layer or the zoom's detail has none yet.
// With `array`, as an image's texture is, of one layer (D-183).
// 3 x 3 rather than 1 x 1 (D-119): Mesa's llvmpipe (OpenGL without a GPU) compiles a variant of the
// fragment shader for each state of the bound textures, a side that is a power of two among it, and
// image.frag samples 14 textures, so a layer's first texture in place of a 1 x 1 placeholder cost a
// frame of about a second (the information panel, the picker), and costs none when both sides are
// not powers of two, as with almost every overlay. Vulkan's lavapipe showed no such frame.
QRhiTexture *createPlaceholder(QRhi *rhi, QRhiTexture::Format format, QRhiResourceUpdateBatch *updates, bool array = false)
{
    constexpr int kSide = 3;
    QRhiTexture *texture = array ? rhi->newTextureArray(format, 1, QSize(kSide, kSide)) : rhi->newTexture(format, QSize(kSide, kSide));
    texture->create();
    if (format == QRhiTexture::RGBA16F) {
        const qfloat16 transparent[kSide * kSide * 4] = {};
        updates->uploadTexture(texture, QRhiTextureUploadDescription(
                                            {0, 0, QRhiTextureSubresourceUploadDescription(transparent, sizeof transparent)}));
    } else {
        QImage image(kSide, kSide, QImage::Format_RGBA8888_Premultiplied);
        image.fill(Qt::transparent);
        updates->uploadTexture(texture, image);
    }
    return texture;
}

// How many values an RGBA image of `size` holds; 0 for an empty or invalid size.
std::size_t rgbaValues(QSize size)
{
    return std::size_t(std::max(0, size.width())) * std::size_t(std::max(0, size.height())) * 4;
}

// `pixels` as the first level of a texture's layer, read where they are, not copied: the buffer must
// stay alive until the frame that carries the upload has ended.
QRhiTextureUploadDescription firstLevel(const std::vector<qfloat16> &pixels, int layer = 0)
{
    QRhiTextureSubresourceUploadDescription level0;
    level0.setData(QByteArray::fromRawData(reinterpret_cast<const char *>(pixels.data()),
                                           qsizetype(pixels.size() * sizeof(qfloat16))));
    return QRhiTextureUploadDescription({layer, 0, level0});
}

// Gives a texture's GPU memory back now; QRhi defers the native release until the GPU no longer
// uses it, and the object goes with the frame.
void discard(QRhiTexture *&texture)
{
    texture->destroy();
    texture->deleteLater();
    texture = nullptr;
}

} // namespace

Renderer::Output Renderer::sdrOutput()
{
    Output out;
    out.description = QCoreApplication::translate("Renderer", "SDR (sRGB)");
    return out;
}

Renderer::Output Renderer::edrOutput(float headroom)
{
    Output out;
    out.mode = OutputMode::ScRgb;
    out.peak = std::max(1.0f, headroom);
    //: EDR: Extended Dynamic Range (macOS); %1: how many times SDR white the display can show, e.g. "2.50".
    out.description = out.peak > 1.0f
                          ? QCoreApplication::translate("Renderer", "EDR · headroom %1×").arg(QLocale().toString(double(out.peak), 'f', 2))
                          : QCoreApplication::translate("Renderer", "Linear sRGB managed by ColorSync · no HDR headroom");
    return out;
}

Renderer::Output Renderer::scRgbOutput(float whiteNits, float peakNits)
{
    Output out;
    out.mode = OutputMode::ScRgb;
    out.scale = whiteNits / kScRgbUnitNits;
    out.absoluteScale = color::kSdrReferenceWhiteNits / kScRgbUnitNits;
    out.peak = std::max(out.scale, peakNits / kScRgbUnitNits);
    out.nitsPerUnit = kScRgbUnitNits;
    //: nits: candela per square metre, the unit of luminance.
    out.description = QCoreApplication::translate("Renderer", "scRGB · SDR white %1 nits · peak %2 nits")
                          .arg(QLocale().toString(double(whiteNits), 'f', 0), QLocale().toString(double(peakNits), 'f', 0));
    return out;
}

Renderer::Output Renderer::pqOutput(float whiteNits, float peakNits)
{
    Output out;
    out.mode = OutputMode::Pq;
    out.scale = whiteNits; // the shader works in cd/m2 for PQ
    out.absoluteScale = color::kSdrReferenceWhiteNits;
    out.peak = std::max(whiteNits, peakNits);
    out.nitsPerUnit = 1.0f;
    //: nits: candela per square metre, the unit of luminance.
    out.description = QCoreApplication::translate("Renderer", "HDR10 (PQ) · SDR white %1 nits · peak %2 nits")
                          .arg(QLocale().toString(double(whiteNits), 'f', 0), QLocale().toString(double(peakNits), 'f', 0));
    return out;
}

float Renderer::gainWeight(const Output &output, const std::optional<GainMapMix> &gainMap)
{
    return gainMap ? gainMap->weight(output.peak / output.scale) : 0.0f;
}

Renderer::Peaks Renderer::shownPeaks(const Output &output, const std::optional<GainMapMix> &gainMap, float component, float luminance)
{
    const float weight = gainWeight(output, gainMap);
    if (!(weight > 0.0f))
        return {component, luminance};
    return {gainMap->peak(weight, component, gainMap->alternatePeak),
            gainMap->peak(weight, luminance, gainMap->alternateLuminancePeak), 1.02f};
}

color::OutputStage Renderer::stageFor(const Output &output, const Frame &frame, bool second)
{
    color::OutputStage s;
    s.encoding = output.mode;
    s.exposure = frame.exposure;
    // A mix of two versions is relative to SDR white, as the brightness it is mixed for (D-183).
    const auto scaleOf = [&output](bool absolute, const std::optional<GainMapMix> &gainMap) {
        return absolute && !(gainWeight(output, gainMap) > 0.0f) ? output.absoluteScale : output.scale;
    };
    s.scale = scaleOf(frame.absoluteLuminance, frame.gainMap);
    s.peak = output.peak;
    s.nitsPerUnit = output.nitsPerUnit;
    s.clipWarning = frame.clipWarning;
    for (int c = 0; c < 3; ++c)
        s.clipColour[c] = color::srgbToLinear(frame.clipColour[c]);
    // Tone mapping only when the content's luminance exceeds the output: SDR content with
    // wide-gamut components above 1.0 is a gamut matter, not a luminance one, and stays untouched.
    const float k = s.exposure * s.scale;
    const Peaks shown = shownPeaks(output, frame.gainMap, frame.contentPeak, frame.contentLuminancePeak);
    float luminancePeak = shown.luminance * k / shown.slack, peak = shown.component * k;
    if (frame.second) { // two images compared: one EETF for both, from the brighter (D-140)
        const float secondScale = scaleOf(frame.secondAbsoluteLuminance, frame.secondGainMap);
        const Peaks other = shownPeaks(output, frame.secondGainMap, frame.secondContentPeak, frame.secondContentLuminancePeak);
        luminancePeak = std::max(luminancePeak, other.luminance * s.exposure * secondScale / other.slack);
        peak = std::max(peak, other.component * s.exposure * secondScale);
        if (second)
            s.scale = secondScale;
    }
    if (frame.toneMap && luminancePeak > s.peak) // PQ, hence the EETF, ends at 10 000 nits
        s.sourcePeak = std::min(peak, color::kPqPeakNits / s.nitsPerUnit);
    for (int c = 0; c < 3; ++c) // the UI grey sits relative to SDR white, like the overlay layers
        s.background[c] = color::srgbToLinear(frame.background[c]) * output.scale;
    return s;
}

Renderer::Renderer(QWindow *window) : m_window(window) {}

Renderer::~Renderer()
{
    releaseResources();
}

void Renderer::releaseResources()
{
    destroySwapChainResources();
    if (m_initialUpdates)
        m_initialUpdates->release();
    m_initialUpdates = nullptr;
    const auto drop = [](auto *&resource) {
        delete resource;
        resource = nullptr;
    };
    drop(m_imageBindingsLinear);
    drop(m_imageBindingsNearest);
    drop(m_imageTexture);
    drop(m_detailTexture);
    drop(m_secondTexture);
    drop(m_placeholderTexture);
    drop(m_placeholderImage);
    m_boundImage = nullptr;
    for (OverlaySlot &slot : m_overlays) {
        drop(slot.texture);
        slot.pending = QImage();
        slot.isPending = slot.present = false;
    }
    drop(m_linearSampler);
    drop(m_nearestSampler);
    drop(m_detailSampler);
    drop(m_vertices);
    drop(m_imageUniforms);
    drop(m_rhi);
    m_fallbackSurface.reset();
    m_pendingPixels = m_pendingAlternate = m_pendingDetail = m_pendingSecond = m_pendingSecondAlternate = {};
    m_inFlight.clear();
    m_imagePending = m_detailPending = m_secondPending = m_hasImage = false;
    m_outputDirty = true;
}

bool Renderer::createRhi()
{
    QSurface::SurfaceType type = QSurface::OpenGLSurface;
    if (m_window) {
        type = m_window->surfaceType();
    } else {
#if defined(Q_OS_WIN)
        type = QSurface::Direct3DSurface;
#elif defined(Q_OS_MACOS)
        type = QSurface::MetalSurface;
#elif defined(IMAGEVIEWER_VULKAN)
        if (m_vulkanInstance)
            type = QSurface::VulkanSurface;
#endif
    }

    switch (type) {
#if defined(Q_OS_WIN)
    case QSurface::Direct3DSurface: {
        QRhiD3D11InitParams params;
        m_rhi = QRhi::create(QRhi::D3D11, &params);
        break;
    }
#endif
#if QT_CONFIG(metal)
    case QSurface::MetalSurface: {
        QRhiMetalInitParams params;
        m_rhi = QRhi::create(QRhi::Metal, &params);
        break;
    }
#endif
#ifdef IMAGEVIEWER_VULKAN
    case QSurface::VulkanSurface: {
        QRhiVulkanInitParams params;
        params.inst = m_window ? m_window->vulkanInstance() : m_vulkanInstance;
        params.window = m_window;
        m_rhi = QRhi::create(QRhi::Vulkan, &params);
        break;
    }
#endif
#if QT_CONFIG(opengl)
    case QSurface::OpenGLSurface: {
        m_fallbackSurface.reset(QRhiGles2InitParams::newFallbackSurface());
        QRhiGles2InitParams params;
        params.fallbackSurface = m_fallbackSurface.get();
        params.window = m_window;
        m_rhi = QRhi::create(QRhi::OpenGLES2, &params);
        break;
    }
#endif
    default:
        break;
    }
    return m_rhi != nullptr;
}

bool Renderer::initialize(QString *error)
{
    if (!createRhi()) {
        *error = QCoreApplication::translate("Renderer", "Cannot initialize the GPU (QRhi).");
        return false;
    }
    if (!m_rhi->isTextureFormatSupported(QRhiTexture::RGBA16F)) {
        *error = QCoreApplication::translate("Renderer", "The GPU does not support RGBA16F textures.");
        return false;
    }
    if (!m_rhi->isFeatureSupported(QRhi::TextureArrays)) { // OpenGL before 3.0 (D-183)
        *error = QCoreApplication::translate("Renderer", "Cannot create GPU resources.");
        return false;
    }
    qCInfo(lcRender) << "backend" << m_rhi->backendName() << m_rhi->driverInfo();

    m_vertices = m_rhi->newBuffer(QRhiBuffer::Dynamic, QRhiBuffer::VertexBuffer, kQuads * kQuadBytes);
    m_imageUniforms = m_rhi->newBuffer(QRhiBuffer::Dynamic, QRhiBuffer::UniformBuffer, kUniformBytes);
    m_linearSampler = m_rhi->newSampler(QRhiSampler::Linear, QRhiSampler::Linear, QRhiSampler::Linear,
                                        QRhiSampler::ClampToEdge, QRhiSampler::ClampToEdge);
    m_nearestSampler = m_rhi->newSampler(QRhiSampler::Nearest, QRhiSampler::Nearest, QRhiSampler::None,
                                         QRhiSampler::ClampToEdge, QRhiSampler::ClampToEdge);
    // The zoom's detail has no mipmaps: a sampler that reads them would make it incomplete for
    // OpenGL, which then draws it black.
    m_detailSampler = m_rhi->newSampler(QRhiSampler::Linear, QRhiSampler::Linear, QRhiSampler::None,
                                        QRhiSampler::ClampToEdge, QRhiSampler::ClampToEdge);
    const bool created = m_vertices->create() && m_imageUniforms->create() && m_linearSampler->create() && m_detailSampler->create()
                         && m_nearestSampler->create();
    if (!created) {
        *error = QCoreApplication::translate("Renderer", "Cannot create GPU resources.");
        return false;
    }

    QRhiResourceUpdateBatch *updates = m_rhi->nextResourceUpdateBatch();
    m_placeholderTexture = createPlaceholder(m_rhi, QRhiTexture::RGBA16F, updates);
    m_placeholderImage = createPlaceholder(m_rhi, QRhiTexture::RGBA16F, updates, true);
    for (OverlaySlot &slot : m_overlays)
        slot.texture = createPlaceholder(m_rhi, QRhiTexture::RGBA8, updates);
    m_imageBindingsLinear = m_rhi->newShaderResourceBindings();
    m_imageBindingsNearest = m_rhi->newShaderResourceBindings();
    bindImageTexture(m_placeholderImage);
    m_initialUpdates = updates; // placeholder uploads ride along with the first frame

    if (m_window && !createSwapChainResources()) {
        *error = QCoreApplication::translate("Renderer", "Cannot create the swapchain.");
        return false;
    }
    return true;
}

QSize Renderer::surfaceSize() const
{
    return m_swapChain ? m_swapChain->surfacePixelSize() : QSize();
}

QString Renderer::backendName() const
{
    return m_rhi ? QString::fromLatin1(m_rhi->backendName()) : QString();
}

QString Renderer::deviceName() const
{
    return m_rhi ? QString::fromUtf8(m_rhi->driverInfo().deviceName) : QString();
}

int Renderer::maxTextureSize() const
{
    return m_rhi ? m_rhi->resourceLimit(QRhi::TextureSizeMax) : 8192;
}

// Prefers linear extended sRGB (scRGB / EDR) whenever the screen can show HDR:
// it matches the working space directly. The user's preference (Settings) and,
// above it, IMAGEVIEWER_OUTPUT=sdr|hdr10 (tests, diagnosis) override.
int Renderer::chooseFormat() const
{
    const QByteArray forced = qgetenv("IMAGEVIEWER_OUTPUT").toLower();
    auto supported = [this](QRhiSwapChain::Format f) { return m_swapChain->isFormatSupported(f); };
    if (forced == "sdr" || (forced.isEmpty() && m_outputPreference == OutputPreference::Sdr))
        return QRhiSwapChain::SDR;
    if ((forced == "hdr10" || (forced.isEmpty() && m_outputPreference == OutputPreference::Hdr10))
        && supported(QRhiSwapChain::HDR10))
        return QRhiSwapChain::HDR10;
    // macOS: an SDR layer carries the display's colour space, so sRGB values would reach
    // wide-gamut screens unconverted. The extended linear sRGB tag works on every screen
    // (qrhimetal.mm sets it regardless of isFormatSupported) and ColorSync matches it.
    if (m_rhi->backend() == QRhi::Metal || supported(QRhiSwapChain::HDRExtendedSrgbLinear))
        return QRhiSwapChain::HDRExtendedSrgbLinear;
    if (supported(QRhiSwapChain::HDR10))
        return QRhiSwapChain::HDR10;
    return QRhiSwapChain::SDR;
}

bool Renderer::createSwapChainResources()
{
    m_swapChain = m_rhi->newSwapChain();
    m_swapChain->setWindow(m_window);

    m_swapChain->setFormat(QRhiSwapChain::Format(chooseFormat()));

    m_renderPass = m_swapChain->newCompatibleRenderPassDescriptor();
    m_swapChain->setRenderPassDescriptor(m_renderPass);
    m_swapChainReady = false;
    m_pipeline = createPipeline(m_renderPass, false);
    return m_pipeline != nullptr;
}

void Renderer::destroySwapChainResources()
{
    delete m_pipeline;
    m_pipeline = nullptr;
    delete m_checksPipeline;
    m_checksPipeline = nullptr;
    if (m_swapChain)
        m_swapChain->destroy();
    delete m_renderPass;
    m_renderPass = nullptr;
    delete m_swapChain;
    m_swapChain = nullptr;
    m_swapChainReady = false;
}

QRhiGraphicsPipeline *Renderer::createPipeline(QRhiRenderPassDescriptor *renderPass, bool checks)
{
    const QShader vs = loadShader(QStringLiteral(":/shaders/image.vert.qsb"));
    const QShader fs = loadShader(checks ? QStringLiteral(":/shaders/imagechecks.frag.qsb") : QStringLiteral(":/shaders/image.frag.qsb"));
    if (!vs.isValid() || !fs.isValid())
        return nullptr;

    // No blending: overlay quads composite in the shader, over the image worked out again (D-49).
    QRhiGraphicsPipeline *pipeline = m_rhi->newGraphicsPipeline();
    pipeline->setTopology(QRhiGraphicsPipeline::TriangleStrip);
    pipeline->setShaderStages({{QRhiShaderStage::Vertex, vs}, {QRhiShaderStage::Fragment, fs}});
    QRhiVertexInputLayout layout;
    layout.setBindings({{kVertexStride}});
    layout.setAttributes({{0, 0, QRhiVertexInputAttribute::Float2, 0},
                          {0, 1, QRhiVertexInputAttribute::Float2, 2 * sizeof(float)}});
    pipeline->setVertexInputLayout(layout);
    pipeline->setShaderResourceBindings(m_imageBindingsLinear);
    pipeline->setRenderPassDescriptor(renderPass);
    if (!pipeline->create()) {
        delete pipeline;
        return nullptr;
    }
    return pipeline;
}

void Renderer::releaseSwapChain()
{
    // Unconditional: after an out-of-date frame the native swapchain still exists
    // even though it is not "ready", and it must not outlive its surface.
    if (m_swapChain)
        m_swapChain->destroy();
    m_swapChainReady = false;
}

// Windows: whether the displays are no longer as Qt reads them (D-184). DXGI keeps what it found when its factory was
// made, and Qt makes one, with the device: once HDR is switched on or off, or a display plugged in, it still gives
// whether the display takes HDR and its peak as they were, and its swapchain follows that too, so only a new device
// brings them up to date. SDR white is not among them: Qt asks Windows for it each time.
bool Renderer::displaysChanged() const
{
#if defined(Q_OS_WIN)
    if (m_rhi->backend() != QRhi::D3D11)
        return false;
    const auto *device = static_cast<const QRhiD3D11NativeHandles *>(m_rhi->nativeHandles());
    // The same adapter, so that a display on another one, which the device never sees, is no change.
    QDxgiHdrInfo now(LUID{device->adapterLuidLow, device->adapterLuidHigh}); // with a factory of its own
    const bool hdr = now.isHdrCapable(m_window);
    const auto peak = [](const QRhiSwapChainHdrInfo &info) { return info.limits.luminanceInNits.maxLuminance; };
    return hdr != m_swapChain->isFormatSupported(QRhiSwapChain::HDRExtendedSrgbLinear)
           || (hdr && peak(now.queryHdrInfo(m_window)) != peak(m_swapChain->hdrInfo()));
#else
    return false;
#endif
}

void Renderer::refreshOutput()
{
    if (!m_rhi || !m_swapChain)
        return;
    if (displaysChanged()) {
        qCInfo(lcRender) << "the displays changed: a new device";
        delete m_pipeline; // render() then reports a lost device: the viewer builds it all again
        m_pipeline = nullptr;
    } else if (chooseFormat() != int(m_swapChain->format())) {
        destroySwapChainResources();
        if (!createSwapChainResources()) // render() then reports a lost device: the viewer builds it all again
            qCWarning(lcRender) << "cannot create the swapchain's pipeline for the new format";
    } else if (m_rhi->backend() == QRhi::Metal) {
        // AppKit re-assigns the layer's colour space on screen and profile changes;
        // createOrResize() puts the extended linear sRGB tag back.
        m_swapChainReady = false;
    }
    m_outputDirty = true; // same format, but SDR white or peak may have changed
    m_window->requestUpdate();
}

bool Renderer::headroomChanged() const
{
    if (!m_swapChainReady || m_swapChain->format() != QRhiSwapChain::HDRExtendedSrgbLinear)
        return false;
    const QRhiSwapChainHdrInfo info = m_swapChain->hdrInfo();
    return info.limitsType == QRhiSwapChainHdrInfo::ColorComponentValue
           && edrOutput(info.limits.colorComponentValue.maxColorComponentValue).peak != m_output.peak;
}

bool Renderer::ensureSwapChain()
{
    if (!m_swapChainReady || m_swapChain->currentPixelSize() != m_swapChain->surfacePixelSize()) {
        if (m_swapChain->surfacePixelSize().isEmpty())
            return false;
        m_swapChainReady = m_swapChain->createOrResize();
        if (!m_swapChainReady)
            return false;
    }
    // hdrInfo() can be expensive (DXGI output enumeration): read it when the format or
    // screen changes, not on every resize. The EDR headroom on macOS is the exception:
    // it is cheap, is often wrong on the first frame and follows the brightness slider.
    if (m_outputDirty || m_rhi->backend() == QRhi::Metal) {
        updateOutput();
        m_outputDirty = false;
    }
    return true;
}

bool Renderer::outputIsMeasured() const
{
    // EDR headroom comes from AppKit; nits and SDR white only from DXGI on Windows.
    // Everywhere else Qt reports fixed defaults (1000 nits peak, SDR white 200).
    const QRhi::Implementation backend = m_rhi->backend();
    return m_swapChain->hdrInfo().limitsType == QRhiSwapChainHdrInfo::ColorComponentValue
               ? m_swapChain->format() != QRhiSwapChain::HDR10
               : backend == QRhi::D3D11 || backend == QRhi::D3D12;
}

void Renderer::updateOutput()
{
    const QRhiSwapChainHdrInfo info = m_swapChain->hdrInfo();
    const float peakNits = info.limitsType == QRhiSwapChainHdrInfo::LuminanceInNits
                                   && info.limits.luminanceInNits.maxLuminance > 0
                               ? info.limits.luminanceInNits.maxLuminance
                               : 1000.0f;
    Output out;
    switch (m_swapChain->format()) {
    case QRhiSwapChain::HDRExtendedSrgbLinear:
        if (info.limitsType == QRhiSwapChainHdrInfo::ColorComponentValue)
            out = edrOutput(info.limits.colorComponentValue.maxColorComponentValue);
        else // Windows: SDR white follows the user's SDR brightness setting
            out = scRgbOutput(info.sdrWhiteLevel > 0 ? info.sdrWhiteLevel : kScRgbUnitNits, peakNits);
        break;
    case QRhiSwapChain::HDR10:
        out = pqOutput(info.sdrWhiteLevel > 0 ? info.sdrWhiteLevel : color::kSdrReferenceWhiteNits, peakNits);
        break;
    case QRhiSwapChain::SDR:
    default:
        out = sdrOutput();
        break;
    }
    out.measured = out.mode == OutputMode::Sdr || outputIsMeasured();
    if (!out.measured)
        out.description += QLatin1Char(' ') + QCoreApplication::translate("Renderer", "(Qt defaults, not measured)");
    if (out.description != m_output.description)
        qCInfo(lcRender) << "output" << out.description << info;
    m_output = out;
}

void Renderer::setImage(std::shared_ptr<const std::vector<qfloat16>> pixels, QSize size,
                        std::shared_ptr<const std::vector<qfloat16>> alternate)
{
    clearDetail(); // drawn from the image it replaces
    m_pendingPixels = std::move(pixels);
    m_pendingAlternate = std::move(alternate);
    m_pendingSize = size;
    m_imagePending = true;
    m_frameUpdate = false;
}

void Renderer::setDetail(std::shared_ptr<const std::vector<qfloat16>> pixels, QSize size, QRectF rect)
{
    m_pendingDetail = std::move(pixels);
    m_pendingDetailSize = size;
    m_pendingDetailRect = rect;
    m_detailPending = true;
}

void Renderer::clearDetail()
{
    m_pendingDetail = {};
    m_detailPending = false;
    if (m_detailTexture) { // the GPU memory back now
        discard(m_detailTexture);
        bindImageTexture(m_boundImage);
    }
}

void Renderer::setSecondImage(std::shared_ptr<const std::vector<qfloat16>> pixels, QSize size,
                              std::shared_ptr<const std::vector<qfloat16>> alternate)
{
    m_pendingSecond = std::move(pixels);
    m_pendingSecondAlternate = std::move(alternate);
    m_pendingSecondSize = size;
    m_secondPending = true;
}

void Renderer::clearSecondImage()
{
    m_pendingSecond = m_pendingSecondAlternate = {};
    m_secondPending = false;
    if (m_secondTexture) { // the GPU memory back now
        discard(m_secondTexture);
        bindImageTexture(m_boundImage);
    }
}

bool Renderer::takeSecondImageUploadFailure()
{
    return std::exchange(m_secondUploadFailed, false);
}

void Renderer::setFrame(std::shared_ptr<const std::vector<qfloat16>> pixels, QSize size)
{
    const bool replacesImage = m_imagePending && !m_frameUpdate; // a new image still waits: keep its path
    setImage(std::move(pixels), size);
    m_frameUpdate = !replacesImage;
}

void Renderer::clearImage()
{
    clearDetail();
    m_pendingPixels = m_pendingAlternate = {};
    m_imagePending = false;
    m_hasImage = false;
    if (m_imageTexture) { // give the GPU memory back now, not at the next image
        bindImageTexture(m_placeholderImage);
        discard(m_imageTexture);
    }
}

void Renderer::setOverlay(int layer, const QImage &overlay)
{
    if (layer < 0 || layer >= OverlayLayerCount)
        return;
    m_overlays[layer].pending = overlay;
    m_overlays[layer].isPending = true;
}

void Renderer::setOutputPreference(OutputPreference preference)
{
    if (preference == m_outputPreference)
        return;
    m_outputPreference = preference;
    refreshOutput();
}

QRhiResourceUpdateBatch *Renderer::takeUpdates(const Frame &frame, const Output &output)
{
    QRhiResourceUpdateBatch *updates = m_rhi->nextResourceUpdateBatch();
    if (m_initialUpdates) {
        updates->merge(m_initialUpdates);
        m_initialUpdates->release();
        m_initialUpdates = nullptr;
    }

    // The two versions of an image with a gain map (D-183): the alternate goes to the GPU with the first frame
    // that shows some of it, or measures it; an SDR display usually needs the base alone.
    const auto needsAlternate = [&](const std::optional<GainMapMix> &gainMap) {
        return gainMap && (gainWeight(output, gainMap) > 0.0f || ((frame.checks.any() || frame.difference) && gainMap->alternateIsHdr()));
    };
    // An image's texture, mipmapped, with its pixels' upload: null when the GPU has no room for it. A fresh
    // object each time: an upload still queued for an old object must never land in it.
    const auto upload = [&](Pixels *pixels, Pixels *alternate, QSize size, bool needed, bool *alternateFailed) -> QRhiTexture * {
        const std::size_t values = rgbaValues(size);
        if (!*pixels || (*pixels)->size() != values || values == 0)
            return nullptr;
        if (*alternate && (*alternate)->size() != values)
            *alternate = {};
        QRhiTexture *texture = nullptr;
        for (int layers = needed && *alternate ? 2 : 1; layers > 0 && !texture; --layers) {
            texture = m_rhi->newTextureArray(QRhiTexture::RGBA16F, layers, size, 1,
                                             QRhiTexture::MipMapped | QRhiTexture::UsedWithGenerateMips);
            if (texture->create())
                break;
            delete std::exchange(texture, nullptr);
            if (layers == 2) { // the image alone may fit
                qCWarning(lcRender) << "cannot create a texture of" << size << "for both versions of the image";
                *alternate = {};
                *alternateFailed = true;
            }
        }
        if (!texture)
            return nullptr;
        // No copy: the pixels stay alive until the frame carrying this batch has ended.
        updates->uploadTexture(texture, firstLevel(**pixels));
        m_inFlight.push_back(*pixels);
        if (texture->arraySize() == 2) {
            updates->uploadTexture(texture, firstLevel(**alternate, 1));
            m_inFlight.push_back(std::exchange(*alternate, {}));
        }
        if (!*alternate) // nothing left to put on the GPU later
            *pixels = {};
        updates->generateMips(texture);
        return texture;
    };
    if (m_pendingAlternate && m_imageTexture && needsAlternate(frame.gainMap))
        m_imagePending = true;
    if (m_pendingSecondAlternate && m_secondTexture && needsAlternate(frame.secondGainMap))
        m_secondPending = true;

    if (m_imagePending && m_frameUpdate && m_imageTexture && m_hasImage && m_imageTexture->pixelSize() == m_pendingSize
        && m_pendingPixels && m_pendingPixels->size() == rgbaValues(m_pendingSize)) {
        // Another frame of the same animation: the texture stays, only its contents change.
        m_imagePending = m_frameUpdate = false;
        updates->uploadTexture(m_imageTexture, firstLevel(*m_pendingPixels));
        updates->generateMips(m_imageTexture);
        m_inFlight.push_back(std::exchange(m_pendingPixels, {}));
    }
    if (m_imagePending) {
        m_imagePending = m_frameUpdate = false;
        // Free the previous image before allocating the next one, so two large textures never
        // coexist; QRhi defers the native release until the GPU no longer uses it.
        if (m_imageTexture) {
            bindImageTexture(m_placeholderImage);
            discard(m_imageTexture);
        }
        m_imageTexture = upload(&m_pendingPixels, &m_pendingAlternate, m_pendingSize, needsAlternate(frame.gainMap),
                                &m_alternateUploadFailed[0]);
        m_hasImage = m_imageTexture != nullptr;
        if (m_hasImage) {
            bindImageTexture(m_imageTexture);
        } else {
            // Typically larger than the device allows for one resource; the viewer retries
            // at a lower resolution.
            qCWarning(lcRender) << "cannot create a texture of" << m_pendingSize;
            m_imageUploadFailed = true;
            m_pendingPixels = m_pendingAlternate = {};
        }
    }

    if (m_detailPending) {
        // As a new image: the old texture goes first, a fresh object takes the pixels. No mipmaps:
        // the detail is drawn at the scale shown, or larger while the next one is drawn.
        m_detailPending = false;
        if (m_detailTexture)
            discard(m_detailTexture);
        QRhiTexture *texture = m_rhi->newTexture(QRhiTexture::RGBA16F, m_pendingDetailSize);
        const std::size_t expected = rgbaValues(m_pendingDetailSize);
        if (m_pendingDetail && m_pendingDetail->size() == expected && expected > 0 && texture->create()) {
            updates->uploadTexture(texture, firstLevel(*m_pendingDetail));
            m_detailTexture = texture;
            m_detailRect = m_pendingDetailRect;
            m_inFlight.push_back(std::exchange(m_pendingDetail, {}));
        } else {
            qCWarning(lcRender) << "cannot create a detail texture of" << m_pendingDetailSize;
            delete texture;
            m_pendingDetail = {};
        }
        bindImageTexture(m_boundImage);
    }

    if (m_secondPending) {
        // As a new image (D-140): the old texture goes first, a fresh object takes the pixels.
        m_secondPending = false;
        if (m_secondTexture)
            discard(m_secondTexture);
        m_secondTexture = upload(&m_pendingSecond, &m_pendingSecondAlternate, m_pendingSecondSize, needsAlternate(frame.secondGainMap),
                                 &m_alternateUploadFailed[1]);
        if (!m_secondTexture) {
            qCWarning(lcRender) << "cannot create a texture of" << m_pendingSecondSize << "for the second image";
            m_secondUploadFailed = true;
            m_pendingSecond = m_pendingSecondAlternate = {};
        }
        bindImageTexture(m_boundImage);
    }

    bool newOverlayTexture = false;
    for (OverlaySlot &slot : m_overlays) {
        if (!slot.isPending)
            continue;
        slot.isPending = false;
        slot.present = !slot.pending.isNull();
        if (slot.present) {
            if (slot.texture->pixelSize() != slot.pending.size()) {
                slot.texture->deleteLater();
                slot.texture = m_rhi->newTexture(QRhiTexture::RGBA8, slot.pending.size());
                slot.texture->create();
                newOverlayTexture = true;
            }
            updates->uploadTexture(slot.texture, slot.pending);
        }
        slot.pending = QImage();
    }
    if (newOverlayTexture)
        bindImageTexture(m_boundImage);
    return updates;
}

void Renderer::bindImageTexture(QRhiTexture *texture)
{
    // One set for the image and the overlay quads: these read the image too (image.frag).
    m_boundImage = texture;
    const auto stages = QRhiShaderResourceBinding::VertexStage | QRhiShaderResourceBinding::FragmentStage;
    const auto fragment = QRhiShaderResourceBinding::FragmentStage;
    for (QRhiShaderResourceBindings *srb : {m_imageBindingsLinear, m_imageBindingsNearest}) {
        QList<QRhiShaderResourceBinding> bindings = {
            QRhiShaderResourceBinding::uniformBuffer(0, stages, m_imageUniforms),
            QRhiShaderResourceBinding::sampledTexture(1, fragment, texture,
                                                      srb == m_imageBindingsLinear ? m_linearSampler : m_nearestSampler)};
        for (int layer = 0; layer < OverlayLayerCount; ++layer)
            bindings.append(QRhiShaderResourceBinding::sampledTexture(2 + layer, fragment, m_overlays[layer].texture,
                                                                      m_nearestSampler)); // sampled 1:1
        bindings.append(QRhiShaderResourceBinding::sampledTexture(
            2 + OverlayLayerCount, fragment, m_detailTexture ? m_detailTexture : m_placeholderTexture, m_detailSampler));
        bindings.append(QRhiShaderResourceBinding::sampledTexture( // the second image (D-140)
            3 + OverlayLayerCount, fragment, m_secondTexture ? m_secondTexture : m_placeholderImage, m_linearSampler));
        srb->setBindings(bindings.cbegin(), bindings.cend());
        srb->create();
    }
}

bool Renderer::takeImageUploadFailure()
{
    return std::exchange(m_imageUploadFailed, false);
}

bool Renderer::takeAlternateUploadFailure(bool second)
{
    return std::exchange(m_alternateUploadFailed[second ? 1 : 0], false);
}

void Renderer::uploadsEnded()
{
    m_inFlight.clear();
}

Renderer::RenderResult Renderer::render(const Frame &frame)
{
    if (m_rhi && m_swapChain && !m_pipeline) // left without a pipeline by refreshOutput()
        return RenderResult::DeviceLost;
    if (!m_rhi || !m_swapChain || !ensureSwapChain())
        return RenderResult::NotReady;
    if (frame.checks.any() && !m_checksPipeline) {
        m_checksPipeline = createPipeline(m_renderPass, true);
        if (!m_checksPipeline) // the image without them; a lost device is found below
            qCWarning(lcRender) << "cannot create the quality checks' pipeline";
    }

    QRhi::FrameOpResult result = m_rhi->beginFrame(m_swapChain);
    if (result == QRhi::FrameOpSwapChainOutOfDate) {
        m_swapChainReady = false;
        if (!ensureSwapChain())
            return RenderResult::NotReady;
        result = m_rhi->beginFrame(m_swapChain);
    }
    if (result == QRhi::FrameOpDeviceLost)
        return RenderResult::DeviceLost;
    if (result != QRhi::FrameOpSuccess) {
        qCWarning(lcRender) << "beginFrame failed" << result;
        return RenderResult::NotReady;
    }

    // Background: the UI grey at SDR white, encoded like everything else for the output.
    const color::OutputStage stage = stageFor(m_output, frame);
    float clear[4] = {stage.background[0], stage.background[1], stage.background[2], 1.0f};
    color::encodeOutput(m_output.mode, clear);
    recordFrame(m_swapChain->currentFrameCommandBuffer(), m_swapChain->currentFrameRenderTarget(),
                frame.checks.any() && m_checksPipeline ? m_checksPipeline : m_pipeline,
                takeUpdates(frame, m_output), frame, m_output, clear, stage.background, nullptr);
    result = m_rhi->endFrame(m_swapChain);
    uploadsEnded();
    return result == QRhi::FrameOpDeviceLost ? RenderResult::DeviceLost : RenderResult::Done;
}
