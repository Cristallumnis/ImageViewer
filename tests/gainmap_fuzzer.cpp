// Coverage-guided fuzzing of the gain maps' readers (D-183): all they read comes from a file, and none of it
// passes through a library that is fuzzed already. libFuzzer, with AddressSanitizer and UBSan; built only with
// the CMake option IMAGEVIEWER_FUZZER (clang), never packaged. CI runs it on Linux for two minutes, from the
// samples of tests/data:
//     gainmap_fuzzer -max_total_time=120 <a directory for what it finds> <a directory with the samples>
// The libraries that decode the pixels are left out: a map's samples are zeros here.
#include "color.h"
#include "decoders.h"
#include "gainmap.h"

#include <QBuffer>

#include <array>
#include <cmath>
#include <cstdlib>

qint64 decodeMemoryBudget()
{
    return 0;
}

std::unique_ptr<unsigned char[]> decodeReducedJpeg(const QByteArray &, int, int components, int width, int height)
{
    return std::make_unique<unsigned char[]>(std::size_t(width) * std::size_t(height) * std::size_t(components));
}

namespace {

// A map that is accepted gives finite light, whatever its metadata says.
void apply(const GainMap &map)
{
    static const color::Converter converter(color::Descriptor{}, 0);
    constexpr std::size_t kSide = 4;
    std::array<float, kSide * kSide * 4> base, alternate;
    base.fill(0.5f);
    const GainMapApplier applier(map, converter, int(kSide), int(kSide));
    if (!applier.valid())
        return;
    applier.apply(0, kSide * kSide, base.data(), alternate.data());
    std::array<float, 4> shown;
    applier.mix().mix(0.5f, base.data(), alternate.data(), shown.data());
    for (std::size_t i = 0; i < 4; ++i)
        if (!std::isfinite(alternate[i]) || !std::isfinite(shown[i]))
            std::abort();
}

} // namespace

extern "C" int LLVMFuzzerTestOneInput(const unsigned char *data, std::size_t size)
{
    const QByteArrayView bytes(data, qsizetype(size));
    GainMap map;
    bool flag = false;
    GainMap::parseIso(bytes, &map, &flag);
    GainMap::parseXmp(bytes, &map, &flag);
    GainMap::appleHeadroom(bytes);
    GainMap::itemColour(bytes, 3);
    QByteArray copy = bytes.toByteArray();
    QBuffer file(&copy);
    GainMap::Problem problem = GainMap::Problem::None;
    if (file.open(QIODevice::ReadOnly))
        if (const auto read = GainMap::readJpeg(file, &problem))
            apply(*read);
    return 0;
}
