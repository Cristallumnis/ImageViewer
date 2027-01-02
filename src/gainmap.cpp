#include "gainmap.h"

#include "decoders.h"

#include <QFloat16>
#include <QHash>
#include <QIODevice>
#include <QStringList>
#include <QXmlStreamReader>

#include <algorithm>
#include <cmath>
#include <cstring>

namespace {

// Every reading of bytes from a file goes through here: a value outside the block reads as 0 and leaves
// `ok` false.
struct Bytes {
    QByteArrayView data;
    bool bigEndian = true;
    bool ok = true;

    quint32 read(qint64 at, int size)
    {
        if (at < 0 || at + size > data.size()) {
            ok = false;
            return 0;
        }
        quint32 v = 0;
        for (int i = 0; i < size; ++i)
            v = v << 8 | quint32(quint8(data[qsizetype(bigEndian ? at + i : at + size - 1 - i)]));
        return v;
    }
    quint32 u8(qint64 at) { return read(at, 1); }
    quint32 u16(qint64 at) { return read(at, 2); }
    quint32 u32(qint64 at) { return read(at, 4); }
    QByteArrayView part(qint64 at, qint64 size) const
    {
        return at >= 0 && size >= 0 && at <= data.size() && size <= data.size() - at ? data.sliced(qsizetype(at), qsizetype(size))
                                                                                     : QByteArrayView();
    }
};

// No file has a gain, a headroom or an offset beyond this; a half float ends at 2^16.
constexpr double kLargest = 64.0;
bool usable(double v)
{
    return std::isfinite(v) && std::abs(v) <= kLargest;
}

// Gains are stored as the HDR version's over the SDR one's whichever of the two is the base (ISO 21496-1's
// signed weight, Adobe's BaseRenditionIsHDR): turned into the alternate's over the base's.
void orientGains(GainMap *map)
{
    if (map->alternateHeadroom >= map->baseHeadroom)
        return;
    for (std::size_t c = 0; c < 3; ++c) {
        map->min[c] = -map->min[c];
        map->max[c] = -map->max[c];
    }
}

// A TIFF directory's entry for `tag`: where its value lies from `base` on, and its type and count.
struct TiffEntry {
    qint64 value = -1; // the value itself, or where it points to
    quint32 type = 0, count = 0;
};
std::optional<TiffEntry> tiffEntry(Bytes &in, qint64 directory, quint32 tag)
{
    const quint32 entries = in.u16(directory);
    for (quint32 i = 0; i < entries && in.ok; ++i) {
        const qint64 at = directory + 2 + 12 * qint64(i);
        if (in.u16(at) != tag)
            continue;
        TiffEntry e{at + 8, in.u16(at + 2), in.u32(at + 4)};
        static constexpr int kSizes[] = {0, 1, 1, 2, 4, 8, 1, 1, 2, 4, 8, 4, 8};
        const qint64 size = e.type < std::size(kSizes) ? qint64(kSizes[e.type]) * e.count : 0;
        if (size > 4)
            e.value = in.u32(at + 8);
        return in.ok && size > 0 ? std::optional(e) : std::nullopt;
    }
    return std::nullopt;
}

// What the segments before a JPEG's first scan hold for a gain map.
struct JpegHeader {
    int width = 0, height = 0, components = 0, precision = 0;
    QByteArrayView xmp, iso, exif;
    QByteArrayView mpf; // from its TIFF header on
    qint64 mpfAt = 0;   // ...which lies there in the file
    QByteArray icc;
    bool hasIso = false;
};

// Reads them. False for anything that is no JPEG, or whose first scan is not within `jpeg`.
bool readHeader(QByteArrayView jpeg, JpegHeader *out)
{
    static constexpr char kXmp[] = "http://ns.adobe.com/xap/1.0/", kExif[] = "Exif\0", kMpf[] = "MPF", kIcc[] = "ICC_PROFILE",
                          kIso[] = "urn:iso:std:iso:ts:21496:-1";
    // The payload after a name and its final NUL.
    const auto after = [](QByteArrayView segment, const char *name, qsizetype size, QByteArrayView *rest) {
        if (segment.size() < size || std::memcmp(segment.data(), name, std::size_t(size)) != 0)
            return false;
        *rest = segment.sliced(size);
        return true;
    };
    Bytes in{jpeg};
    if (in.u16(0) != 0xFFD8)
        return false;
    QHash<int, QByteArrayView> iccParts;
    qint64 at = 2;
    for (;;) {
        if (in.u8(at) != 0xFF || !in.ok)
            return false;
        while (in.u8(at + 1) == 0xFF && in.ok) // fill bytes
            ++at;
        const quint32 marker = in.u8(at + 1);
        if (marker == 0xDA)
            break;
        const quint32 length = in.u16(at + 2);
        if (!in.ok || length < 2 || marker == 0xD9)
            return false;
        const QByteArrayView segment = in.part(at + 4, length - 2);
        if (segment.size() != qsizetype(length - 2))
            return false;
        QByteArrayView rest;
        if (marker == 0xE1 && out->xmp.isEmpty() && after(segment, kXmp, sizeof kXmp, &rest)) {
            out->xmp = rest;
        } else if (marker == 0xE1 && out->exif.isEmpty() && after(segment, kExif, sizeof kExif, &rest)) {
            out->exif = rest;
        } else if (marker == 0xE2 && out->mpf.isEmpty() && after(segment, kMpf, sizeof kMpf, &rest)) {
            out->mpf = rest;
            out->mpfAt = at + 4 + qint64(sizeof kMpf);
        } else if (marker == 0xE2 && after(segment, kIso, sizeof kIso, &rest)) {
            out->hasIso = true;
            out->iso = rest;
        } else if (marker == 0xE2 && after(segment, kIcc, sizeof kIcc, &rest) && rest.size() > 2) {
            iccParts.insert(int(quint8(rest[0])), rest.sliced(2));
        } else if (marker >= 0xC0 && marker <= 0xCF && marker != 0xC4 && marker != 0xC8 && marker != 0xCC) {
            out->precision = int(in.u8(at + 4));
            out->height = int(in.u16(at + 5));
            out->width = int(in.u16(at + 7));
            out->components = int(in.u8(at + 9));
            if (!in.ok)
                return false;
        }
        at += 2 + qint64(length);
    }
    for (int i = 1; iccParts.contains(i); ++i)
        out->icc += iccParts.value(i);
    return out->width > 0 && out->height > 0;
}

// Where a JPEG ends: just after its end-of-image marker, past every scan; -1 when it has none.
qint64 endOfJpeg(QByteArrayView jpeg)
{
    Bytes in{jpeg};
    qint64 at = 2;
    while (in.u8(at) == 0xFF && in.ok) {
        const quint32 marker = in.u8(at + 1);
        if (marker == 0xD9)
            return at + 2;
        if (marker == 0xFF) { // a fill byte
            ++at;
            continue;
        }
        at += 2 + qint64(in.u16(at + 2));
        if (marker != 0xDA)
            continue;
        for (;; at += 2) { // the scan's own data: up to a marker that is neither a stuffed byte nor a restart
            at = jpeg.indexOf('\xFF', qsizetype(std::min<qint64>(at, jpeg.size())));
            const quint32 next = in.u8(at + 1);
            if (at < 0 || !in.ok)
                return -1;
            if (next != 0 && !(next >= 0xD0 && next <= 0xD7))
                break;
        }
    }
    return -1;
}

struct Extent { // of an image in the file
    qint64 at = 0, size = 0;
};

// The images after the first that a Multi-Picture Format index names (CIPA DC-007).
QList<Extent> imagesOfMpf(const JpegHeader &header, qint64 fileSize)
{
    constexpr quint32 kEntries = 0xB002, kEntryBytes = 16, kMost = 32; // an iPhone's file holds a few, a camera's two or three
    Bytes in{header.mpf};
    in.bigEndian = header.mpf.startsWith("MM");
    QList<Extent> images;
    if (!in.bigEndian && !header.mpf.startsWith("II"))
        return images;
    const std::optional<TiffEntry> list = tiffEntry(in, in.u32(4), kEntries);
    if (!list)
        return images;
    for (quint32 i = 1; i < std::min(list->count / kEntryBytes, kMost); ++i) {
        const qint64 entry = list->value + qint64(i) * kEntryBytes;
        Extent image{header.mpfAt + in.u32(entry + 8), in.u32(entry + 4)};
        if (!in.ok)
            break;
        image.size = std::min(image.size, fileSize - image.at); // a file cut short
        if (image.size > 0)
            images << image;
    }
    return images;
}

// The values of a property of an XMP packet: one, or those of its rdf:Seq.
using Properties = QHash<QString, QStringList>;

// A packet's properties of the namespaces given, each in the hash at the namespace's place, and with
// `items` the lengths of the images a Google container lists (GContainer, Ultra HDR), by what each is.
bool readXmp(QByteArrayView xmp, const QStringList &namespaces, QList<Properties> *out, QList<std::pair<QString, qint64>> *items)
{
    static const QString kRdf = QStringLiteral("http://www.w3.org/1999/02/22-rdf-syntax-ns#"),
                         kContainer = QStringLiteral("http://ns.google.com/photos/1.0/container/"),
                         kItem = QStringLiteral("http://ns.google.com/photos/1.0/container/item/");
    out->resize(namespaces.size());
    while (!xmp.isEmpty() && xmp.back() == '\0') // some writers end it as a string
        xmp.chop(1);
    QXmlStreamReader in(xmp.toByteArray());
    int depth = 0, propertyDepth = 0;
    QString name, text;
    qsizetype space = -1;
    QStringList values;
    bool closed = false;
    while (!in.atEnd()) {
        switch (in.readNext()) {
        case QXmlStreamReader::StartElement: {
            ++depth;
            text.clear();
            for (const QXmlStreamAttribute &a : in.attributes())
                if (const qsizetype n = namespaces.indexOf(a.namespaceUri()); n >= 0)
                    (*out)[n].insert(a.name().toString(), {a.value().toString().trimmed()});
            if (propertyDepth == 0 && (space = namespaces.indexOf(in.namespaceUri())) >= 0) {
                propertyDepth = depth;
                name = in.name().toString();
                values.clear();
            }
            if (items && in.namespaceUri() == kContainer && in.name() == QLatin1String("Item")) {
                const QXmlStreamAttributes a = in.attributes();
                // 32 bits each, or 0: a file decoded here is no longer, and their sum stays a number.
                const auto length = [&a](const QString &name) { return qint64(a.value(kItem, name).toUInt()); };
                *items << std::pair(a.value(kItem, QStringLiteral("Semantic")).toString(),
                                    length(QStringLiteral("Length")) + length(QStringLiteral("Padding")));
            }
            break;
        }
        case QXmlStreamReader::Characters:
            text += in.text();
            break;
        case QXmlStreamReader::EndElement:
            if (propertyDepth > 0 && depth > propertyDepth && in.namespaceUri() == kRdf && in.name() == QLatin1String("li")) {
                values << text.trimmed();
            } else if (depth == propertyDepth) {
                (*out)[space].insert(name, values.isEmpty() ? QStringList{text.trimmed()} : values);
                propertyDepth = 0;
            }
            text.clear();
            closed = --depth == 0;
            break;
        default:
            break;
        }
    }
    return !in.hasError() || closed; // what follows the packet is not its business
}

// The colour of an ICC profile, for its primaries alone.
color::Descriptor profiled(const QByteArray &icc)
{
    color::Descriptor d;
    d.source = color::Descriptor::Source::Icc;
    d.icc = icc;
    return d;
}

const QString &adobeNamespace()
{
    static const QString uri = QStringLiteral("http://ns.adobe.com/hdr-gain-map/1.0/");
    return uri;
}

// A property's numbers, one for every channel or the same for the three: nothing when it is absent,
// `*ok` false when it is no number.
std::optional<std::array<float, 3>> numbers(const Properties &properties, const char *name, bool *ok)
{
    const auto found = properties.constFind(QLatin1String(name));
    if (found == properties.cend())
        return std::nullopt;
    std::array<float, 3> v{};
    const QStringList &texts = *found;
    if (texts.size() != 1 && texts.size() != 3) {
        *ok = false;
        return std::nullopt;
    }
    for (qsizetype c = 0; c < 3; ++c) {
        bool number = false;
        const double value = texts.at(texts.size() == 3 ? c : 0).toDouble(&number);
        if (!number || !usable(value)) {
            *ok = false;
            return std::nullopt;
        }
        v[std::size_t(c)] = float(value);
    }
    return v;
}

} // namespace

bool GainMap::parseIso(QByteArrayView data, GainMap *out, bool *unsupported)
{
    Bytes in{data};
    *unsupported = in.u16(0) != 0 && in.ok; // the version a reader must know at least; then the writer's
    const quint32 flags = in.u8(4);
    if (*unsupported || !in.ok)
        return false;
    // Three channels' values or one's for all; the primaries of the gain; and, as libultrahdr writes some of
    // its files, one denominator for every number.
    const int given = flags & 0x80 ? 3 : 1;
    qint64 at = 5;
    bool ok = true;
    quint32 common = 0;
    if (flags & 0x08) {
        common = in.u32(at);
        at += 4;
        ok = common != 0;
    }
    const auto fraction = [&](bool isSigned) {
        const quint32 n = in.u32(at);
        const quint32 d = common ? common : in.u32(at + 4);
        at += common ? 4 : 8;
        const double v = d ? (isSigned ? double(qint32(n)) : double(n)) / d : 0.0;
        ok = ok && d != 0 && usable(v);
        return float(v);
    };
    out->type = Type::Iso;
    out->inBasePrimaries = (flags & 0x40) != 0;
    out->baseHeadroom = fraction(false);
    out->alternateHeadroom = fraction(false);
    for (int c = 0; c < given; ++c) {
        const std::size_t i = std::size_t(c);
        out->min[i] = fraction(true);
        out->max[i] = fraction(true);
        out->gamma[i] = fraction(false);
        out->baseOffset[i] = fraction(true);
        out->alternateOffset[i] = fraction(true);
        ok = ok && out->gamma[i] > 0.0f;
    }
    if (given == 1)
        for (std::array<float, 3> *v : {&out->min, &out->max, &out->gamma, &out->baseOffset, &out->alternateOffset})
            v->fill((*v)[0]);
    if (!ok || !in.ok)
        return false;
    orientGains(out);
    return true;
}

bool GainMap::parseXmp(QByteArrayView xmp, GainMap *out, bool *isGainMap)
{
    QList<Properties> found;
    const bool whole = readXmp(xmp, {adobeNamespace(), QStringLiteral("http://ns.apple.com/HDRGainMap/1.0/"),
                                     QStringLiteral("http://ns.apple.com/pixeldatainfo/1.0/")}, &found, nullptr);
    const Properties &adobe = found.at(0), &apple = found.at(1);
    bool ok = whole;
    if (adobe.contains(QLatin1String("Version"))) {
        *isGainMap = true;
        const QStringList base = adobe.value(QStringLiteral("BaseRenditionIsHDR"));
        const bool baseIsHdr = !base.isEmpty() && base.first().compare(QLatin1String("True"), Qt::CaseInsensitive) == 0;
        const auto value = [&](const char *name, float otherwise) {
            return numbers(adobe, name, &ok).value_or(std::array<float, 3>{otherwise, otherwise, otherwise});
        };
        out->type = Type::Adobe;
        out->min = value("GainMapMin", 0.0f);
        const auto max = numbers(adobe, "GainMapMax", &ok);
        out->max = max.value_or(out->max);
        out->gamma = value("Gamma", 1.0f);
        const std::array<float, 3> sdr = value("OffsetSDR", 1.0f / 64.0f), hdr = value("OffsetHDR", 1.0f / 64.0f);
        out->baseOffset = baseIsHdr ? hdr : sdr;
        out->alternateOffset = baseIsHdr ? sdr : hdr;
        float low = value("HDRCapacityMin", 0.0f)[0];
        auto high = numbers(adobe, "HDRCapacityMax", &ok);
        if (high) {
            out->baseHeadroom = baseIsHdr ? (*high)[0] : low;
            out->alternateHeadroom = baseIsHdr ? low : (*high)[0];
        } else if ((high = numbers(adobe, "AlternateHeadroom", &ok))) { // as Apple writes the same block since 2026
            out->baseHeadroom = value("BaseHeadroom", 0.0f)[0];
            out->alternateHeadroom = (*high)[0];
        }
        const bool gammas = std::all_of(out->gamma.cbegin(), out->gamma.cend(), [](float g) { return g > 0.0f; });
        if (!ok || !max || !high || !gammas || out->baseHeadroom < 0.0f || out->alternateHeadroom < 0.0f)
            return false;
        orientGains(out);
        return true;
    }
    const QStringList kind = found.at(2).value(QStringLiteral("AuxiliaryImageType"));
    *isGainMap = apple.contains(QLatin1String("HDRGainMapVersion"))
                 || (!kind.isEmpty() && kind.first() == QLatin1String("urn:com:apple:photo:2020:aux:hdrgainmap"));
    if (!*isGainMap)
        return true;
    out->type = Type::Apple;
    const auto headroom = numbers(apple, "HDRGainMapHeadroom", &ok); // linear, unlike Adobe's
    out->max.fill(headroom && (*headroom)[0] > 1.0f ? std::log2((*headroom)[0]) : 0.0f);
    out->alternateHeadroom = out->max[0];
    return ok;
}

std::optional<float> GainMap::appleHeadroom(QByteArrayView tiff)
{
    Bytes in{tiff};
    in.bigEndian = tiff.startsWith("MM");
    if (!in.bigEndian && !tiff.startsWith("II"))
        return std::nullopt;
    constexpr quint32 kExifDirectory = 0x8769, kMakerNote = 0x927C, kSignedRational = 10;
    const auto directory = tiffEntry(in, in.u32(4), kExifDirectory);
    const auto note = directory ? tiffEntry(in, in.u32(directory->value), kMakerNote) : std::nullopt;
    if (!note)
        return std::nullopt;
    // "Apple iOS", a version, the byte order, then a directory; its offsets count from the note's start.
    Bytes apple{in.part(note->value, note->count)};
    if (!apple.data.startsWith("Apple iOS") || apple.u16(12) != 0x4D4D)
        return std::nullopt;
    const auto value = [&apple](quint32 tag) -> std::optional<double> {
        const auto entry = tiffEntry(apple, 14, tag);
        if (!entry || entry->type != kSignedRational)
            return std::nullopt;
        const double n = qint32(apple.u32(entry->value)), d = qint32(apple.u32(entry->value + 4));
        return apple.ok && d != 0.0 ? std::optional(n / d) : std::nullopt;
    };
    // Apple, "Applying Apple HDR effect to your photos": the headroom from the maker notes 33 and 48.
    const std::optional<double> m33 = value(33);
    if (!m33)
        return std::nullopt;
    const double m48 = value(48).value_or(0.0);
    const double stops = *m33 < 1.0 ? (m48 <= 0.01 ? -20.0 * m48 + 1.8 : -0.101 * m48 + 1.601)
                                    : (m48 <= 0.01 ? -70.0 * m48 + 3.0 : -0.303 * m48 + 2.303);
    return float(std::clamp(stops, 0.0, 16.0));
}

bool GainMap::setAppleHeadroom(QByteArrayView tiff)
{
    const std::optional<float> headroom = appleHeadroom(tiff);
    max.fill(headroom.value_or(0.0f));
    alternateHeadroom = headroom.value_or(0.0f);
    return headroom.has_value();
}

std::optional<color::Descriptor> GainMap::itemColour(QByteArrayView file, quint32 item)
{
    Bytes in{file};
    struct Box {
        quint32 type;
        qint64 at, end; // its content
    };
    // The boxes between two places, until the one asked for (or each, for its place in the list).
    const auto next = [&in](qint64 *at, qint64 end, Box *box) {
        if (*at + 8 > end)
            return false;
        qint64 size = in.u32(*at);
        box->type = in.u32(*at + 4);
        box->at = *at + 8;
        if (size == 1) { // 64 bits
            const quint32 high = in.u32(*at + 8);
            size = high < 0x40000000 ? qint64(high) << 32 | in.u32(*at + 12) : -1;
            box->at += 8;
        } else if (size == 0) { // to the end
            size = end - *at;
        }
        box->end = *at + size;
        if (!in.ok || size < box->at - *at || box->end > end)
            return false;
        *at = box->end;
        return true;
    };
    const auto find = [&next](qint64 from, qint64 end, quint32 type) -> std::optional<Box> {
        for (Box box{}; next(&from, end, &box);)
            if (box.type == type)
                return box;
        return std::nullopt;
    };
    const auto name = [](const char (&t)[5]) { return Bytes{QByteArrayView(t, 4)}.u32(0); };
    const auto meta = find(0, file.size(), name("meta"));
    const auto iprp = meta ? find(meta->at + 4, meta->end, name("iprp")) : std::nullopt; // after its version and flags
    const auto ipco = iprp ? find(iprp->at, iprp->end, name("ipco")) : std::nullopt;
    if (!ipco)
        return std::nullopt;
    QList<Box> properties;
    for (qint64 at = ipco->at;;) {
        Box box{};
        if (!next(&at, ipco->end, &box))
            break;
        properties << box;
    }
    QByteArrayView icc; // copied once, whatever the number of associations that name one
    for (qint64 at = iprp->at;;) {
        Box box{};
        if (!next(&at, iprp->end, &box))
            break;
        if (box.type != name("ipma"))
            continue;
        const quint32 version = in.u8(box.at), flags = in.u8(box.at + 3), entries = in.u32(box.at + 4);
        qint64 p = box.at + 8;
        for (quint32 i = 0; i < entries && p < box.end && in.ok; ++i) {
            const quint32 id = version < 1 ? in.u16(p) : in.u32(p);
            p += version < 1 ? 2 : 4;
            const quint32 count = in.u8(p++);
            for (quint32 k = 0; k < count && in.ok; ++k) {
                const quint32 index = flags & 1 ? in.u16(p) & 0x7FFF : in.u8(p) & 0x7F;
                p += flags & 1 ? 2 : 1;
                if (id != item || index == 0 || index > quint32(properties.size()))
                    continue;
                const Box &property = properties.at(qsizetype(index) - 1);
                if (property.type != name("colr"))
                    continue;
                const quint32 kind = in.u32(property.at);
                if (kind == name("nclx")) {
                    color::Descriptor d; // its primaries alone: the gain is in linear light
                    d.source = color::Descriptor::Source::Cicp;
                    d.transfer = color::Transfer::Linear;
                    if (color::primariesFromCicp(int(in.u16(property.at + 4)), &d.primaries) && in.ok)
                        return d;
                } else if (kind == name("prof") || kind == name("rICC")) {
                    icc = in.part(property.at + 4, property.end - property.at - 4);
                }
            }
        }
    }
    return !icc.isEmpty() && icc.size() < kMaxIccBytes ? std::optional(profiled(icc.toByteArray())) : std::nullopt;
}

std::shared_ptr<const GainMap> GainMap::readJpeg(QIODevice &file, Problem *problem)
{
    *problem = Problem::None;
    const auto read = [&file](qint64 at, qint64 size) { return file.seek(at) ? file.read(size) : QByteArray(); };
    // The header of most files is a few hundred kilobytes at most; depth maps in extended XMP make it longer.
    constexpr qint64 kUsual = qint64(1) << 20, kLongest = qint64(1) << 26;
    QByteArray head = read(0, kUsual);
    JpegHeader header;
    if (!readHeader(head, &header)) {
        if (head.size() < kUsual)
            return nullptr;
        head = read(0, kLongest);
        header = {};
        if (!readHeader(head, &header))
            return nullptr;
    }
    if (header.components != 1 && header.components != 3) // ink has no HDR version
        return nullptr;
    QList<Properties> xmp;
    QList<std::pair<QString, qint64>> items;
    if (!header.xmp.isEmpty())
        readXmp(header.xmp, {adobeNamespace()}, &xmp, &items);
    const bool announced = header.hasIso || (!xmp.isEmpty() && xmp.first().contains(QLatin1String("Version")));
    QList<Extent> places = imagesOfMpf(header, file.size());
    const auto listed = std::find_if(items.cbegin(), items.cend(), [](const auto &i) { return i.first == QLatin1String("GainMap"); });
    if (places.isEmpty() && listed != items.cend() && listed->second > 0 && file.size() <= kMaxFileBytes) {
        // No index of the images, only the list of what follows the first (Ultra HDR's GContainer).
        qint64 at = endOfJpeg(read(0, file.size()));
        for (auto i = items.cbegin(); i != listed && at >= 0; ++i)
            at = i->second >= 0 && i->second < file.size() ? at + i->second : -1;
        if (at > 0 && at < file.size())
            places << Extent{at, std::min(listed->second, file.size() - at)};
    }

    for (const Extent &place : std::as_const(places)) {
        const QByteArray start = read(place.at, std::min(place.size, kUsual));
        JpegHeader second;
        if (!readHeader(start, &second))
            continue;
        auto map = std::make_shared<GainMap>();
        bool isGainMap = second.iso.size() > 4; // its version alone is the announcement, not the metadata
        bool unsupported = false, ok = false;
        if (isGainMap)
            ok = parseIso(second.iso, map.get(), &unsupported);
        else if (!second.xmp.isEmpty())
            ok = parseXmp(second.xmp, map.get(), &isGainMap);
        if (!isGainMap)
            continue;
        if (ok && map->type == Type::Apple && !(map->max[0] > 0.0f))
            ok = map->setAppleHeadroom(header.exif);
        if (!ok) {
            *problem = unsupported ? Problem::Unsupported : Problem::Metadata;
            return nullptr;
        }
        if (!map->inBasePrimaries && !second.icc.isEmpty())
            map->alternateColour = profiled(second.icc);
        map->width = second.width;
        map->height = second.height;
        map->channels = second.components;
        *problem = second.precision != 8 || (second.components != 1 && second.components != 3)
                       ? Problem::Unsupported
                       : map->oversize(qint64(header.width) * header.height);
        if (*problem != Problem::None)
            return nullptr;
        map->samples = decodeReducedJpeg(read(place.at, place.size), 1, map->channels, map->width, map->height);
        if (!map->samples) {
            *problem = Problem::Image;
            return nullptr;
        }
        return map;
    }
    if (announced) // stripped by an editor, or the file cut short
        *problem = Problem::Image;
    return nullptr;
}

GainMap::Problem GainMap::oversize(qint64 imagePixels) const
{
    // No larger than the image, or than a small one (a test file's is).
    constexpr qint64 kSmall = qint64(1) << 20;
    if (width <= 0 || height <= 0 || imagePixels <= 0 || qint64(width) * height > std::max(kSmall, imagePixels))
        return Problem::Unsupported;
    const qint64 budget = decodeMemoryBudget();
    return budget > 0 && imagePixels * (kConversionBytesPerPixel + kAlternateBytesPerPixel) + bytes() > budget ? Problem::Memory
                                                                                                                : Problem::None;
}

QString gainMapTypeName(GainMap::Type type)
{
    switch (type) {
    case GainMap::Type::Iso: return QStringLiteral("ISO 21496-1");
    case GainMap::Type::Adobe: return QStringLiteral("Adobe");
    case GainMap::Type::Apple: return QStringLiteral("Apple");
    }
    return {};
}

float GainMapMix::weight(float headroom) const
{
    if (baseHeadroom == alternateHeadroom)
        return 0.0f;
    const float stops = std::log2(std::max(headroom, 1.0f));
    return std::clamp((stops - baseHeadroom) / (alternateHeadroom - baseHeadroom), 0.0f, 1.0f);
}

namespace {

// Below this (0.002 cd/m²) a channel is black: the ratio of the two versions means nothing there.
constexpr float kBlack = 1e-5f;

void multiply(const std::array<float, 9> &m, const float *in, float *out)
{
    const float r = in[0], g = in[1], b = in[2];
    for (std::size_t c = 0; c < 3; ++c)
        out[c] = m[3 * c] * r + m[3 * c + 1] * g + m[3 * c + 2] * b;
}

} // namespace

void GainMapMix::mix(float weight, const float *base, const float *alternate, float *out) const
{
    if (!(weight > 0.0f) || weight >= 1.0f || !(base[3] > 0.0f)) {
        std::copy_n(weight >= 1.0f ? alternate : base, 4, out);
        return;
    }
    const float alpha = base[3];
    float b[3], a[3];
    multiply(toMap, base, b);
    multiply(toMap, alternate, a);
    for (std::size_t c = 0; c < 3; ++c) {
        const float from = std::max(b[c] / alpha + baseOffset[c], kBlack);
        const float to = std::max(a[c] / alpha + alternateOffset[c], kBlack);
        b[c] = (from * std::pow(to / from, weight) - alternateOffset[c]) * alpha;
    }
    multiply(fromMap, b, out);
    out[3] = alpha;
}

float GainMapMix::peak(float weight, float base, float alternate) const
{
    if (!(weight > 0.0f))
        return base;
    float &sdr = alternateIsHdr() ? base : alternate;
    sdr = std::min(sdr, std::exp2(std::min(baseHeadroom, alternateHeadroom)));
    if (weight >= 1.0f)
        return alternate;
    const float from = *std::max_element(baseOffset.cbegin(), baseOffset.cend());
    const float to = *std::min_element(alternateOffset.cbegin(), alternateOffset.cend());
    return std::pow(std::max(base + from, kBlack), 1.0f - weight) * std::pow(std::max(alternate + to, kBlack), weight) - to;
}

GainMapApplier::GainMapApplier(const GainMap &map, const color::Converter &base, int width, int height)
    : m_map(map), m_width(width)
{
    m_mix.type = map.type;
    m_mix.baseHeadroom = map.baseHeadroom;
    m_mix.alternateHeadroom = map.alternateHeadroom;
    m_mix.baseOffset = map.baseOffset;
    m_mix.alternateOffset = map.alternateOffset;
    const auto same = [](const std::array<float, 3> &v) { return v[0] == v[1] && v[0] == v[2]; };
    m_convert = map.channels > 1 || !same(map.min) || !same(map.max) || !same(map.gamma) || !same(map.baseOffset)
                || !same(map.alternateOffset);
    for (std::size_t c = 0; c < 3; ++c) {
        const float sign = m_mix.alternateIsHdr() ? 1.0f : -1.0f;
        m_mix.maxStops = std::max({m_mix.maxStops, sign * map.min[c], sign * map.max[c]});
    }
    // The primaries of the gain. One gain for the three channels is the same in any: the mix, which works
    // channel by channel, then only needs some that leave the image's colours positive.
    bool known = false;
    if (!map.inBasePrimaries && map.alternateColour)
        known = color::Converter(*map.alternateColour, 0).primaries(&m_mix.fromMap, &m_mix.toMap);
    else
        known = base.primaries(&m_mix.fromMap, &m_mix.toMap);
    if (!known) {
        color::Descriptor wide;
        wide.primaries = color::kBt2020;
        wide.transfer = color::Transfer::Linear;
        color::Converter(wide, 0).primaries(&m_mix.fromMap, &m_mix.toMap);
    }
    m_valid = (known || !m_convert) && map.samples && width > 0 && height > 0;
    if (!m_valid)
        return;

    // Each pixel's centre among the map's samples, whose centres are theirs; beyond the outer ones, those.
    const auto places = [](int length, int samples) {
        std::vector<Place> out(static_cast<std::size_t>(length));
        for (int i = 0; i < length; ++i) {
            const double at = std::clamp((i + 0.5) * samples / length - 0.5, 0.0, double(samples - 1));
            const int from = int(at);
            out[std::size_t(i)] = {from, std::min(from + 1, samples - 1), float(at - from)};
        }
        return out;
    };
    m_columns = places(width, map.width);
    m_rows = places(height, map.height);
    // The gain by the sample's value, interpolated in the map before the curve: a table whose steps hold
    // every value a sample can have, read between two of them.
    m_steps = map.sampleBytes == 1 ? 255 * 16 : 65535;
    m_gains.resize(3 * std::size_t(m_steps + 1));
    for (std::size_t c = 0; c < 3; ++c) {
        for (int i = 0; i <= m_steps; ++i) {
            const double v = double(i) / m_steps;
            double gain;
            if (map.type == GainMap::Type::Apple) {
                const double linear = v < 0.081 ? v / 4.5 : std::pow((v + 0.099) / 1.099, 1.0 / 0.45);
                gain = 1.0 + (std::exp2(double(map.max[c])) - 1.0) * linear;
            } else {
                gain = std::exp2(map.min[c] + (double(map.max[c]) - map.min[c]) * std::pow(v, 1.0 / map.gamma[c]));
            }
            m_gains[c * std::size_t(m_steps + 1) + std::size_t(i)] = float(gain);
        }
    }
}

void GainMapApplier::apply(std::size_t first, std::size_t count, const float *base, float *alternate) const
{
    if (m_map.sampleBytes == 1)
        applyAs<quint8>(first, count, base, alternate);
    else
        applyAs<quint16>(first, count, base, alternate);
}

template <typename T>
void GainMapApplier::applyAs(std::size_t first, std::size_t count, const float *base, float *alternate) const
{
    const std::size_t channels = std::size_t(m_map.channels), row = std::size_t(m_map.width) * channels;
    const T *samples = reinterpret_cast<const T *>(m_map.samples.get());
    const float scale = sizeof(T) == 1 ? 16.0f : 1.0f; // a sample's value to its step
    const auto gainOf = [this](std::size_t channel, float at) {
        const int step = std::min(int(at), m_steps - 1);
        const float *table = m_gains.data() + channel * std::size_t(m_steps + 1) + step;
        return table[0] + (table[1] - table[0]) * (at - float(step));
    };
    for (std::size_t i = first, end = first + count; i < end;) {
        const Place &y = m_rows[i / std::size_t(m_width)];
        const T *above = samples + std::size_t(y.from) * row, *below = samples + std::size_t(y.to) * row;
        std::size_t x = i % std::size_t(m_width);
        const std::size_t run = std::min(std::size_t(m_width) - x, end - i);
        i += run;
        for (const std::size_t stop = x + run; x < stop; ++x, base += 4, alternate += 4) {
            const Place &at = m_columns[x];
            const std::size_t left = std::size_t(at.from) * channels, right = std::size_t(at.to) * channels;
            const auto step = [&](std::size_t c) {
                const float top = float(above[left + c]) + (float(above[right + c]) - float(above[left + c])) * at.part;
                const float bottom = float(below[left + c]) + (float(below[right + c]) - float(below[left + c])) * at.part;
                return (top + (bottom - top) * y.part) * scale;
            };
            alternate[3] = base[3];
            if (!m_convert) {
                const float gain = gainOf(0, step(0));
                for (std::size_t c = 0; c < 3; ++c)
                    alternate[c] = (base[c] + m_map.baseOffset[c]) * gain - m_map.alternateOffset[c];
                continue;
            }
            float v[3];
            multiply(m_mix.toMap, base, v);
            const float gray = channels == 1 ? step(0) : 0.0f;
            for (std::size_t c = 0; c < 3; ++c)
                v[c] = (v[c] + m_map.baseOffset[c]) * gainOf(c, channels == 1 ? gray : step(c)) - m_map.alternateOffset[c];
            multiply(m_mix.fromMap, v, alternate);
        }
    }
}
