// The operating system's decoders (decision D-39): HEIC/HEIF through ImageIO on macOS and WIC
// on Windows, whose HEVC decoders are licensed with the system, and the samples of a HEIC's gain
// map (D-186). ImageViewer ships no HEVC decoder; where the system has none, the message says how
// to add one.
#include "decoders.h"

#include <QCoreApplication>
#include <QFile>

#include <cstring>
#include <memory>
#include <type_traits>

#if defined(Q_OS_MACOS)
#include <CoreFoundation/CoreFoundation.h>
#include <CoreGraphics/CoreGraphics.h>
#include <ImageIO/ImageIO.h>
#elif defined(Q_OS_WIN)
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <windows.h>
#include <objbase.h>
#include <propidl.h>
#include <wincodec.h>
#include <wrl/client.h>
#endif

namespace {

#if defined(Q_OS_MACOS)
// CoreFoundation objects released when they go out of scope.
template <typename Ref>
using CfPtr = std::unique_ptr<std::remove_pointer_t<Ref>, decltype(&CFRelease)>;

template <typename Ref>
CfPtr<Ref> owned(Ref ref)
{
    return CfPtr<Ref>(ref, &CFRelease);
}

int intProperty(CFDictionaryRef properties, CFStringRef key, int fallback)
{
    const auto number = static_cast<CFNumberRef>(properties ? CFDictionaryGetValue(properties, key) : nullptr);
    int value = fallback;
    if (number && CFGetTypeID(number) == CFNumberGetTypeID())
        CFNumberGetValue(number, kCFNumberIntType, &value);
    return value;
}

CfPtr<CGImageSourceRef> openSource(const QString &path)
{
    const QByteArray name = QFile::encodeName(path);
    const auto url = owned(CFURLCreateFromFileSystemRepresentation(kCFAllocatorDefault, reinterpret_cast<const UInt8 *>(name.constData()),
                                                                   name.size(), false));
    return owned(url ? CGImageSourceCreateWithURL(url.get(), nullptr) : nullptr);
}

QString cfString(CFStringRef string)
{
    if (!string)
        return {};
    const CFIndex length = CFStringGetLength(string);
    QString text(qsizetype(length), Qt::Uninitialized);
    CFStringGetCharacters(string, CFRangeMake(0, length), reinterpret_cast<UniChar *>(text.data()));
    return text;
}
#elif defined(Q_OS_WIN)
using Microsoft::WRL::ComPtr;

// COM on the calling thread for the duration of a decode (decodes run on worker threads).
struct ComScope {
    HRESULT result = CoInitializeEx(nullptr, COINIT_MULTITHREADED);
    ~ComScope()
    {
        if (SUCCEEDED(result))
            CoUninitialize();
    }
};

ComPtr<IWICImagingFactory> imagingFactory()
{
    ComPtr<IWICImagingFactory> factory;
    CoCreateInstance(CLSID_WICImagingFactory, nullptr, CLSCTX_INPROC_SERVER, IID_PPV_ARGS(&factory));
    return factory;
}

// Errors that mean "no HEIF or HEVC decoder on this machine", not a damaged file.
bool isMissingCodec(HRESULT result)
{
    return result == WINCODEC_ERR_COMPONENTNOTFOUND || result == WINCODEC_ERR_UNSUPPORTEDOPERATION
           || result == HRESULT(0xC00D5212L); // MF_E_TOPO_CODEC_NOT_FOUND: the HEVC extension is missing
}

HRESULT openFrame(IWICImagingFactory *factory, const QString &path, IWICBitmapFrameDecode **frame)
{
    ComPtr<IWICBitmapDecoder> decoder;
    const HRESULT result = factory->CreateDecoderFromFilename(reinterpret_cast<LPCWSTR>(path.utf16()), nullptr, GENERIC_READ,
                                                              WICDecodeMetadataCacheOnDemand, &decoder);
    return SUCCEEDED(result) ? decoder->GetFrame(0, frame) : result;
}

// From wincodec.h of the SDK 10.0.26100 as serviced in 2025, declared here so that any SDK builds them: the frames linked to
// another (IWICBitmapFrameChainReader, whose chain 7 holds the gain map), and the pixel formats of a gain map's samples.
struct __declspec(uuid("0c599495-a120-4222-9130-a8c29410bd0b")) FrameChainReader : IUnknown {
    virtual HRESULT STDMETHODCALLTYPE GetChainedFrameCount(int chain, UINT *count) = 0;
    virtual HRESULT STDMETHODCALLTYPE GetChainedFrame(int chain, UINT index, IWICBitmapFrameDecode **frame) = 0;
};
constexpr int kGainMapChain = 7;
constexpr GUID kGain8{0xa884022a, 0xaf13, 0x4c16, {0xb7, 0x46, 0x61, 0x9b, 0xf6, 0x18, 0xb8, 0x78}};
constexpr GUID kGainRgb24{0xa5022b24, 0x7109, 0x443b, {0x99, 0x48, 0x25, 0xb6, 0xed, 0x8f, 0x39, 0xfd}};
constexpr GUID kGainBgr32{0x837d6738, 0x208a, 0x43e0, {0x89, 0x95, 0x79, 0xab, 0x74, 0x40, 0x74, 0x02}};

// A gain map's frame, its samples as they are stored.
HRESULT copyGainMap(IWICImagingFactory *factory, IWICBitmapSource *frame, GainMap *map)
{
    WICPixelFormatGUID format{};
    UINT width = 0, height = 0;
    HRESULT result = frame->GetPixelFormat(&format);
    if (SUCCEEDED(result))
        result = frame->GetSize(&width, &height);
    if (FAILED(result))
        return result;
    if (qint64(width) * height != qint64(map->width) * map->height) // the size that was checked; turned at most
        return WINCODEC_ERR_INVALIDPARAMETER;
    const bool gray = format == kGain8 || format == GUID_WICPixelFormat8bppGray;
    const bool bgr = format == kGainBgr32 || format == GUID_WICPixelFormat32bppBGR || format == GUID_WICPixelFormat24bppBGR;
    const UINT pixel = gray ? 1 : format == kGainBgr32 || format == GUID_WICPixelFormat32bppBGR ? 4 : 3;
    ComPtr<IWICBitmapSource> source(frame);
    if (!gray && !bgr && format != kGainRgb24 && format != GUID_WICPixelFormat24bppRGB) {
        result = WICConvertBitmapSource(GUID_WICPixelFormat24bppRGB, frame, &source);
        if (FAILED(result))
            return result;
    }
    const UINT stride = width * pixel;
    const std::size_t count = std::size_t(width) * height;
    if (quint64(stride) * height > 0xFFFFFFFFull) // CopyPixels counts in 32 bits
        return WINCODEC_ERR_IMAGESIZEOUTOFRANGE;
    std::unique_ptr<unsigned char[]> samples(new unsigned char[count * pixel]);
    result = source->CopyPixels(nullptr, stride, UINT(stride * height), samples.get());
    if (FAILED(result))
        return result;
    for (std::size_t i = 0; bgr && i < count; ++i) {
        const unsigned char *from = samples.get() + i * pixel;
        const unsigned char rgb[3] = {from[2], from[1], from[0]};
        std::memcpy(samples.get() + i * 3, rgb, 3);
    }
    map->width = int(width);
    map->height = int(height);
    map->channels = gray ? 1 : 3;
    map->sampleBytes = 1;
    map->samples = std::move(samples);
    return S_OK;
}
#endif

} // namespace

QString missingHevcMessage()
{
#if defined(Q_OS_WIN)
    return QCoreApplication::translate("Image", "HEIC images need Microsoft's “HEIF Image Extensions” and “HEVC Video "
                                                "Extensions”, from the Microsoft Store.");
#else
    return QCoreApplication::translate("Image", "HEIC images need an HEVC decoder, which ImageViewer does not include on "
                                                "this system (patents); convert them to another format first.");
#endif
}

bool systemHeicAvailable()
{
#if defined(Q_OS_MACOS)
    return true; // ImageIO decodes HEIC since macOS 10.13
#elif defined(Q_OS_WIN)
    static const bool available = [] {
        ComScope com;
        const ComPtr<IWICImagingFactory> factory = imagingFactory();
        ComPtr<IWICBitmapDecoder> decoder;
        return factory && SUCCEEDED(factory->CreateDecoder(GUID_ContainerFormatHeif, nullptr, &decoder));
    }();
    return available;
#else
    return false;
#endif
}

bool decodeSystemHeic(const QString &path, qint64 maxPixels, Decoded *out, QString *error)
{
#if defined(Q_OS_MACOS)
    // ImageIO decodes; ColorSync converts into a float context in extended linear sRGB, which
    // is the working space itself (D-10): the colour conversion of the pipeline is identity.
    const auto source = openSource(path);
    if (!source || CGImageSourceGetCount(source.get()) < 1) {
        *error = damaged("HEIC");
        return false;
    }
    // The size before decoding, so that an image over the limit is not decoded; then the
    // decoded image's own size, which is what is drawn.
    const auto properties = owned(CGImageSourceCopyPropertiesAtIndex(source.get(), 0, nullptr));
    if (!checkDimensions(intProperty(properties.get(), kCGImagePropertyPixelWidth, 0),
                         intProperty(properties.get(), kCGImagePropertyPixelHeight, 0), 4, 16, maxPixels, out, error))
        return false;
    const auto image = owned(CGImageSourceCreateImageAtIndex(source.get(), 0, nullptr));
    const auto target = owned(CGColorSpaceCreateWithName(kCGColorSpaceExtendedLinearSRGB));
    if (!image || !target) {
        *error = damaged("HEIC");
        return false;
    }
    const qint64 width = qint64(CGImageGetWidth(image.get())), height = qint64(CGImageGetHeight(image.get()));
    if (!checkDimensions(width, height, 4, 16, maxPixels, out, error))
        return false;
    const std::size_t rowBytes = std::size_t(width) * 4 * sizeof(float);
    out->data.reset(new unsigned char[rowBytes * std::size_t(height)]);
    std::memset(out->data.get(), 0, rowBytes * std::size_t(height));
    const auto context = owned(CGBitmapContextCreate(out->data.get(), std::size_t(width), std::size_t(height), 32, rowBytes, target.get(),
                                                     kCGImageAlphaPremultipliedLast | kCGBitmapFloatComponents | kCGBitmapByteOrder32Host));
    if (!context) {
        *error = damaged("HEIC");
        return false;
    }
    CGContextSetBlendMode(context.get(), kCGBlendModeCopy);
    CGContextDrawImage(context.get(), CGRectMake(0, 0, width, height), image.get()); // row 0 in memory is the top
    const int orientation = intProperty(properties.get(), kCGImagePropertyOrientation, 1);
    const auto sourceName = owned(CGColorSpaceCopyName(CGImageGetColorSpace(image.get())));
    out->width = int(width);
    out->height = int(height);
    out->sample = Decoded::Sample::F32;
    out->channels = 4;
    out->alphaIndex = CGImageGetAlphaInfo(image.get()) == kCGImageAlphaNone ? -1 : 3;
    out->associatedAlpha = true;
    out->sourceChannels = out->alphaIndex >= 0 ? 4 : 3;
    out->bits = intProperty(properties.get(), kCGImagePropertyDepth, 8);
    out->orientation = orientation >= 1 && orientation <= 8 ? orientation : 1;
    out->codec = QStringLiteral("ImageIO (macOS)");
    out->colour.source = color::Descriptor::Source::FormatAttributes;
    out->colour.primaries = color::kBt709;
    out->colour.transfer = color::Transfer::Linear;
    const QString from = cfString(sourceName.get()).remove(QStringLiteral("kCGColorSpace"));
    out->colour.description = QStringLiteral("%1 → linear BT.709 (ColorSync)").arg(from.isEmpty() ? QStringLiteral("ICC") : from);
    return true;
#elif defined(Q_OS_WIN)
    ComScope com;
    const ComPtr<IWICImagingFactory> factory = imagingFactory();
    if (!factory) {
        *error = missingHevcMessage();
        return false;
    }
    ComPtr<IWICBitmapFrameDecode> frame;
    HRESULT result = openFrame(factory.Get(), path, &frame);
    UINT width = 0, height = 0;
    if (SUCCEEDED(result))
        result = frame->GetSize(&width, &height);
    if (FAILED(result)) {
        *error = isMissingCodec(result) ? missingHevcMessage() : damaged("HEIC");
        return false;
    }
    if (!checkDimensions(width, height, 4, 4, maxPixels, out, error))
        return false;
    // The embedded profile, if any; the pipeline converts from it.
    UINT contexts = 0;
    if (SUCCEEDED(frame->GetColorContexts(0, nullptr, &contexts)) && contexts > 0 && contexts < 16) {
        ComPtr<IWICColorContext> list[16];
        IWICColorContext *raw[16] = {};
        for (UINT i = 0; i < contexts; ++i) {
            factory->CreateColorContext(&list[i]);
            raw[i] = list[i].Get();
        }
        if (SUCCEEDED(frame->GetColorContexts(contexts, raw, &contexts))) {
            for (UINT i = 0; i < contexts; ++i) {
                WICColorContextType type{};
                UINT size = 0;
                if (raw[i] && SUCCEEDED(raw[i]->GetType(&type)) && type == WICColorContextProfile
                    && SUCCEEDED(raw[i]->GetProfileBytes(0, nullptr, &size)) && size > 0 && size < kMaxIccBytes) {
                    QByteArray icc(qsizetype(size), Qt::Uninitialized);
                    if (SUCCEEDED(raw[i]->GetProfileBytes(size, reinterpret_cast<BYTE *>(icc.data()), &size))) {
                        describeIcc(icc, &out->colour);
                        break;
                    }
                }
            }
        }
    }
    if (out->colour.source != color::Descriptor::Source::Icc)
        assumeDefault(false, &out->colour);
    int orientation = 1;
    ComPtr<IWICMetadataQueryReader> metadata;
    if (SUCCEEDED(frame->GetMetadataQueryReader(&metadata))) {
        PROPVARIANT value;
        PropVariantInit(&value);
        if (SUCCEEDED(metadata->GetMetadataByName(L"System.Photo.Orientation", &value)) && value.vt == VT_UI2)
            orientation = value.uiVal >= 1 && value.uiVal <= 8 ? value.uiVal : 1;
        PropVariantClear(&value);
    }
    bool alpha = false;
    UINT channelCount = 0;
    WICPixelFormatGUID native{};
    ComPtr<IWICComponentInfo> info;
    ComPtr<IWICPixelFormatInfo2> pixelInfo;
    if (SUCCEEDED(frame->GetPixelFormat(&native)) && SUCCEEDED(factory->CreateComponentInfo(native, &info))
        && SUCCEEDED(info.As(&pixelInfo))) {
        BOOL transparency = FALSE;
        pixelInfo->SupportsTransparency(&transparency);
        alpha = transparency != FALSE;
        pixelInfo->GetChannelCount(&channelCount);
    }
    // 8 bits per channel, straight alpha, in the file's own encoding, which the profile above
    // describes. Not 16: WIC treats its 16-bit integer formats as linear (gamma 1.0) and would
    // change the curve on the way; 8-bit formats are only reordered. The HEIF extension decodes
    // 8-bit HEIC (phones); 10-bit files lose their extra precision here.
    ComPtr<IWICFormatConverter> converter;
    const quint64 stride = quint64(width) * 4, bytes = stride * height;
    if (bytes > 0xFFFFFFFFull) { // CopyPixels counts in 32 bits
        *error = damaged("HEIC");
        return false;
    }
    out->data.reset(new unsigned char[std::size_t(bytes)]);
    result = factory->CreateFormatConverter(&converter);
    if (SUCCEEDED(result))
        result = converter->Initialize(frame.Get(), GUID_WICPixelFormat32bppRGBA, WICBitmapDitherTypeNone, nullptr, 0.0,
                                       WICBitmapPaletteTypeCustom);
    if (SUCCEEDED(result))
        result = converter->CopyPixels(nullptr, UINT(stride), UINT(bytes), out->data.get());
    if (FAILED(result)) {
        *error = isMissingCodec(result) ? missingHevcMessage() : damaged("HEIC");
        return false;
    }
    out->width = int(width);
    out->height = int(height);
    out->sample = Decoded::Sample::U8;
    out->channels = 4;
    out->alphaIndex = alpha ? 3 : -1;
    out->sourceChannels = channelCount > 0 ? int(channelCount) : (alpha ? 4 : 3);
    out->bits = 8;
    out->orientation = orientation;
    out->codec = QStringLiteral("WIC (Windows)");
    return true;
#else
    Q_UNUSED(path);
    Q_UNUSED(maxPixels);
    Q_UNUSED(out);
    *error = missingHevcMessage();
    return false;
#endif
}

GainMap::Problem readSystemGainMap(const QString &path, bool apples, GainMap *map)
{
#if defined(Q_OS_MACOS)
    const auto source = openSource(path);
    if (!source)
        return GainMap::Problem::Image;
    // The kind the metadata is of; an iPhone's file may say both of the same map, and macOS 14 reads only Apple's.
    CFDictionaryRef found = nullptr;
    if (map->type == GainMap::Type::Iso)
        if (__builtin_available(macOS 15.0, *))
            found = CGImageSourceCopyAuxiliaryDataInfoAtIndex(source.get(), 0, kCGImageAuxiliaryDataTypeISOGainMap);
    if (!found && apples)
        found = CGImageSourceCopyAuxiliaryDataInfoAtIndex(source.get(), 0, kCGImageAuxiliaryDataTypeHDRGainMap);
    const auto info = owned(found);
    if (!info)
        return apples ? GainMap::Problem::Image : GainMap::Problem::Unsupported;
    const auto data = static_cast<CFDataRef>(CFDictionaryGetValue(info.get(), kCGImageAuxiliaryDataInfoData));
    const auto layout = static_cast<CFDictionaryRef>(CFDictionaryGetValue(info.get(), kCGImageAuxiliaryDataInfoDataDescription));
    if (!data || CFGetTypeID(data) != CFDataGetTypeID() || !layout || CFGetTypeID(layout) != CFDictionaryGetTypeID())
        return GainMap::Problem::Image;
    const int width = intProperty(layout, kCGImagePropertyWidth, 0), height = intProperty(layout, kCGImagePropertyHeight, 0);
    const int stride = intProperty(layout, kCGImagePropertyBytesPerRow, 0), format = intProperty(layout, kCGImagePropertyPixelFormat, 0);
    constexpr int kGray8 = 0x4C303038, kBgra8 = 0x42475241; // CoreVideo's L008 and BGRA
    const int pixel = format == kGray8 ? 1 : 4;
    if (format != kGray8 && format != kBgra8) {
        qWarning("ImageViewer: ImageIO gives the gain map as 0x%08x, which is not read", unsigned(format));
        return GainMap::Problem::Unsupported;
    }
    if (width <= 0 || height <= 0 || qint64(width) * height != qint64(map->width) * map->height // the size that was checked
        || stride < qint64(width) * pixel || CFDataGetLength(data) < qint64(stride) * (height - 1) + qint64(width) * pixel)
        return GainMap::Problem::Image;
    map->width = width;
    map->height = height;
    map->channels = pixel == 1 ? 1 : 3;
    map->sampleBytes = 1;
    map->samples.reset(new unsigned char[std::size_t(map->bytes())]);
    for (int y = 0; y < height; ++y) {
        const unsigned char *from = CFDataGetBytePtr(data) + qint64(y) * stride;
        unsigned char *to = map->samples.get() + qint64(y) * width * map->channels;
        if (pixel == 1)
            std::memcpy(to, from, std::size_t(width));
        for (int x = 0; pixel == 4 && x < width; ++x)
            for (int c = 0; c < 3; ++c)
                to[3 * x + c] = from[4 * x + 2 - c];
    }
    return GainMap::Problem::None;
#elif defined(Q_OS_WIN)
    ComScope com;
    const ComPtr<IWICImagingFactory> factory = imagingFactory();
    ComPtr<IWICBitmapFrameDecode> frame, gainMap;
    if (!factory || FAILED(openFrame(factory.Get(), path, &frame)))
        return GainMap::Problem::Image;
    // Newer systems give the map as a frame of its own...
    ComPtr<FrameChainReader> chains;
    UINT count = 0;
    if (SUCCEEDED(frame.As(&chains)) && SUCCEEDED(chains->GetChainedFrameCount(kGainMapChain, &count)) && count > 0
        && SUCCEEDED(chains->GetChainedFrame(kGainMapChain, 0, &gainMap)) && SUCCEEDED(copyGainMap(factory.Get(), gainMap.Get(), map)))
        return GainMap::Problem::None;
    // ...older ones an iPhone's as another way to read the image.
    ComPtr<IWICBitmapSourceTransform> transform;
    WICPixelFormatGUID format = kGain8;
    UINT width = UINT(map->width), height = UINT(map->height), fullWidth = 0, fullHeight = 0;
    if (!apples || FAILED(frame.As(&transform)) || FAILED(transform->GetClosestPixelFormat(&format)) || format != kGain8)
        return GainMap::Problem::Unsupported;
    if (FAILED(frame->GetSize(&fullWidth, &fullHeight)) || FAILED(transform->GetClosestSize(&width, &height)) || width == 0 || height == 0
        || width > fullWidth || height > fullHeight || quint64(width) * height > 0xFFFFFFFFull)
        return GainMap::Problem::Image;
    std::unique_ptr<unsigned char[]> samples(new unsigned char[std::size_t(width) * height]);
    if (FAILED(transform->CopyPixels(nullptr, width, height, &format, WICBitmapTransformRotate0, width, width * height, samples.get())))
        return GainMap::Problem::Image;
    map->width = int(width);
    map->height = int(height);
    map->channels = 1;
    map->sampleBytes = 1;
    map->samples = std::move(samples);
    return GainMap::Problem::None;
#else
    Q_UNUSED(path);
    Q_UNUSED(apples);
    Q_UNUSED(map);
    return GainMap::Problem::Unsupported;
#endif
}
