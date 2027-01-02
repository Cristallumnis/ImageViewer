#!/usr/bin/env python3
"""Gain map corpus (O1, D-183): JPEG, AVIF and JPEG XL files with a gain map, and what each must decode to.

Every file is put together here from a base image, a map and metadata written by hand from the
specifications, never by the viewer's code nor by a library that writes gain maps (§10: the product's
engine is not the reference):
  - JPEG: the base and the map encoded by Pillow, the map after the base, found by the base's MPF
    index (CIPA DC-007); ISO 21496-1's binary block or Adobe's XMP (hdrgm) in the map, or Apple's
    XMP or its maker notes;
  - AVIF: two files of tests/data (exact-*.avif: coded images whose every pixel their PNG twins hold)
    joined as the items of one file, with a tone-mapped item (`tmap`) made of both;
  - JPEG XL: codestreams without loss of the same pictures, and the map's box (`jhgm`) around its own.

`expected()` applies ISO 21496-1's formula (or Apple's) to the base and the map with numpy, and
`shown()` mixes the two versions for a display. The files in tests/data (gainmap-*),
which the corrupted files' test mutates, are made by
    python3 tests/gainmap_corpus.py --data

needs: numpy, Pillow
"""
import base64
import io
import os
import struct
import sys

import numpy as np
from PIL import Image

import hdr_corpus as hdr

DATA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")
XY = {"bt709": ((0.64, 0.33), (0.30, 0.60), (0.15, 0.06)), "p3": ((0.68, 0.32), (0.265, 0.69), (0.15, 0.06)),
      "bt2020": ((0.708, 0.292), (0.17, 0.797), (0.131, 0.046))}
D65 = (0.3127, 0.3290)
D50 = np.array([0.9642, 1.0, 0.8249])  # the ICC's connection space
BRADFORD = np.array([[0.8951, 0.2664, -0.1614], [-0.7502, 1.7135, 0.0367], [0.0389, -0.0685, 1.0296]])
GAMMA = 563 / 256  # the test profiles' exponent, as an ICC `curv` of one value stores it


def to_xyz(space):
    return hdr.rgb_to_xyz(XY[space], D65)


def conversion(source, target):
    return np.linalg.inv(to_xyz(target)) @ to_xyz(source)


def srgb_decode(v):
    return np.where(v <= 0.04045, v / 12.92, ((v + 0.055) / 1.055) ** 2.4)


def srgb_encode(v):
    return np.where(v <= 0.0031308, v * 12.92, 1.055 * np.maximum(v, 0.0031308) ** (1 / 2.4) - 0.055)


def icc(space):
    """A display profile of these primaries: matrix and one exponent (ICC.1, version 2.1)."""
    white = np.array([D65[0] / D65[1], 1.0, (1 - D65[0] - D65[1]) / D65[1]])
    cone = (BRADFORD @ D50) / (BRADFORD @ white)
    columns = np.linalg.inv(BRADFORD) @ np.diag(cone) @ BRADFORD @ to_xyz(space)
    fixed = lambda v: struct.pack(">3i", *(int(round(x * 65536)) for x in v))
    name = f"Test {space}".encode()
    tags = [(b"desc", b"desc" + bytes(4) + struct.pack(">I", len(name) + 1) + name + b"\0" + bytes(78)),
            (b"cprt", b"text" + bytes(4) + b"None\0"), (b"wtpt", b"XYZ " + bytes(4) + fixed(D50))]
    tags += [(tag, b"XYZ " + bytes(4) + fixed(columns[:, i])) for i, tag in enumerate((b"rXYZ", b"gXYZ", b"bXYZ"))]
    tags += [(tag, b"curv" + bytes(4) + struct.pack(">IH", 1, 563)) for tag in (b"rTRC", b"gTRC", b"bTRC")]
    table, body = b"", b""
    at = 128 + 4 + 12 * len(tags)
    for tag, content in tags:
        content += bytes(-len(content) % 4)
        table += tag + struct.pack(">II", at + len(body), len(content))
        body += content
    size = at + len(body)
    header = struct.pack(">I4sI4s4s4s12s4s4s", size, bytes(4), 0x02100000, b"mntr", b"RGB ", b"XYZ ",
                         struct.pack(">6H", 2027, 1, 1, 0, 0, 0), b"acsp", bytes(4))
    header += bytes(68 - len(header)) + fixed(D50)
    return header + bytes(128 - len(header)) + struct.pack(">I", len(tags)) + table + body


class Meta:
    """A gain map's metadata, in stops: the gains from the SDR version to the HDR one, whichever the base is, for
    each channel or one for the three; each version's headroom; the offsets by version as ISO names them."""

    def __init__(self, low, high, gamma=1.0, base_offset=1 / 64, other_offset=1 / 64, base_headroom=0.0, other_headroom=1.0,
                 space=None, apple=False):
        three = lambda v: np.broadcast_to(np.asarray(v, dtype=np.float64), 3).copy()
        self.low, self.high, self.gamma = three(low), three(high), three(gamma)
        self.base_offset, self.other_offset = three(base_offset), three(other_offset)
        self.base_headroom, self.other_headroom = base_headroom, other_headroom
        self.space = space  # where the gain is applied: a name in XY, the base's own unless the file says otherwise
        self.apple = apple

    def iso(self, channels, base_space=True, common=False, versions=(0, 0), extra=b""):
        """ISO 21496-1's binary block: versions, flags, then each value a numerator and a denominator."""
        flags = (0x80 if channels == 3 else 0) | (0x40 if base_space else 0) | (0x08 if common else 0)
        out = struct.pack(">HHB", *versions, flags)
        n, d = 1000000 if common else 0, 1000000
        number = lambda v, sign: struct.pack(">i" if sign else ">I", int(round(v * d))) + (b"" if common else struct.pack(">I", d))
        if common:
            out += struct.pack(">I", n)
        out += number(self.base_headroom, False) + number(self.other_headroom, False)
        for c in range(channels):
            out += number(self.low[c], True) + number(self.high[c], True) + number(self.gamma[c], False)
            out += number(self.base_offset[c], True) + number(self.other_offset[c], True)
        return out + extra

    def adobe(self, channels):
        """Adobe's XMP: attributes, or a list for each value that the channels do not share."""
        base_is_hdr = self.base_headroom > self.other_headroom
        sdr, other = (self.other_offset, self.base_offset) if base_is_hdr else (self.base_offset, self.other_offset)
        attributes, lists = ["hdrgm:Version=\"1.0\"", f"hdrgm:BaseRenditionIsHDR=\"{base_is_hdr}\"",
                             f"hdrgm:HDRCapacityMin=\"{min(self.base_headroom, self.other_headroom)!r}\"",
                             f"hdrgm:HDRCapacityMax=\"{max(self.base_headroom, self.other_headroom)!r}\""], ""
        for name, v in (("GainMapMin", self.low), ("GainMapMax", self.high), ("Gamma", self.gamma), ("OffsetSDR", sdr),
                        ("OffsetHDR", other)):
            if channels == 1:
                attributes.append(f"hdrgm:{name}=\"{float(v[0])!r}\"")
            else:
                items = "".join(f"<rdf:li>{float(x)!r}</rdf:li>" for x in v)
                lists += f"<hdrgm:{name}><rdf:Seq>{items}</rdf:Seq></hdrgm:{name}>"
        return packet("http://ns.adobe.com/hdr-gain-map/1.0/", "hdrgm", attributes, lists)


def packet(namespace, prefix, attributes, content=""):
    return (f"<x:xmpmeta xmlns:x=\"adobe:ns:meta/\"><rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\">"
            f"<rdf:Description rdf:about=\"\" xmlns:{prefix}=\"{namespace}\" {' '.join(attributes)}>{content}"
            f"</rdf:Description></rdf:RDF></x:xmpmeta>").encode()


def apple_xmp(headroom=None):
    attributes = ["HDRGainMap:HDRGainMapVersion=\"131072\""]
    if headroom is not None:
        attributes.append(f"HDRGainMap:HDRGainMapHeadroom=\"{headroom!r}\"")
    return packet("http://ns.apple.com/HDRGainMap/1.0/", "HDRGainMap", attributes)


def apple_exif(note33, note48):
    """An EXIF block whose maker notes hold Apple's 33 and 48 (offsets from the note's own start)."""
    note = b"Apple iOS\0\0\1MM" + struct.pack(">H", 2)
    values = 14 + 2 + 2 * 12 + 4
    rational = lambda v: struct.pack(">ii", int(round(v * 100000)), 100000)
    note += struct.pack(">HHII", 33, 10, 1, values) + struct.pack(">HHII", 48, 10, 1, values + 8) + bytes(4)
    note += rational(note33) + rational(note48)
    tiff = b"MM\0*" + struct.pack(">I", 8) + struct.pack(">HHHIII", 1, 0x8769, 4, 1, 26, 0)
    tiff += struct.pack(">HHHIII", 1, 0x927C, 7, len(note), 44, 0) + note
    return tiff


def orientation_exif(value):
    return b"MM\0*" + struct.pack(">I", 8) + struct.pack(">HHHIHHI", 1, 0x0112, 3, 1, value, 0, 0)


# JPEG

def jpeg(pixels, profile=None):
    f = io.BytesIO()
    options = {} if pixels.ndim == 2 else {"subsampling": 0}
    Image.fromarray(pixels).save(f, "JPEG", quality=95, **({"icc_profile": profile} if profile else {}), **options)
    return f.getvalue()


def jpeg_pixels(data):
    return np.asarray(Image.open(io.BytesIO(data))).astype(np.float64) / 255


def segment(marker, content):
    return b"\xff" + bytes([marker]) + struct.pack(">H", len(content) + 2) + content


def xmp_segment(xmp):
    return segment(0xE1, b"http://ns.adobe.com/xap/1.0/\0" + xmp)


def iso_segment(block):
    return segment(0xE2, b"urn:iso:std:iso:ts:21496:-1\0" + block)


def exif_segment(tiff):
    return segment(0xE1, b"Exif\0\0" + tiff)


def announcement(size):
    """What an Ultra HDR file's base says: that there is a gain map, and its size in Google's container."""
    item = lambda what, length: f"<rdf:li rdf:parseType=\"Resource\"><Container:Item Item:Semantic=\"{what}\" Item:Mime=\"image/jpeg\"{length}/></rdf:li>"
    return (f"<x:xmpmeta xmlns:x=\"adobe:ns:meta/\"><rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\"><rdf:Description "
            f"rdf:about=\"\" xmlns:hdrgm=\"http://ns.adobe.com/hdr-gain-map/1.0/\" xmlns:Container=\"http://ns.google.com/photos/1.0/container/\" "
            f"xmlns:Item=\"http://ns.google.com/photos/1.0/container/item/\" hdrgm:Version=\"1.0\"><Container:Directory><rdf:Seq>"
            f"{item('Primary', '')}{item('GainMap', f' Item:Length=\"{size}\"')}</rdf:Seq></Container:Directory></rdf:Description>"
            f"</rdf:RDF></x:xmpmeta>").encode()


def container_only(base, gain_map, map_segments, says=None):
    """An Ultra HDR file without an MPF index, its map found by the container's list alone (`says` in its place)."""
    second = gain_map[:2] + map_segments + gain_map[2:]
    return base[:2] + xmp_segment(says or announcement(len(second))) + base[2:] + second


def with_gain_map(base, gain_map, base_segments=b"", map_segments=b"", order="<"):
    """Base, then map, each with its segments, and the MPF index in the base that finds the second."""
    second = gain_map[:2] + map_segments + gain_map[2:]

    def index(first_size):
        mark = b"II*\0" if order == "<" else b"MM\0*"
        out = mark + struct.pack(order + "I", 8) + struct.pack(order + "H", 3)
        out += struct.pack(order + "HHI4s", 0xB000, 7, 4, b"0100") + struct.pack(order + "HHII", 0xB001, 4, 1, 2)
        out += struct.pack(order + "HHII", 0xB002, 7, 32, 50) + struct.pack(order + "I", 0)
        start = 2 + len(base_segments) + 8  # of the index's own offsets: after "MPF\0"
        out += struct.pack(order + "IIIHH", 0x030000, first_size, 0, 0, 0)
        out += struct.pack(order + "IIIHH", 0, len(second), first_size - start, 0, 0)
        return segment(0xE2, b"MPF\0" + out)

    first_size = len(base) + len(base_segments) + len(index(1 << 24))
    return base[:2] + base_segments + index(first_size) + base[2:] + second


# AVIF

def boxes(data, start=0, end=None):
    end = len(data) if end is None else end
    while start + 8 <= end:
        size, kind = struct.unpack(">I4s", data[start:start + 8])
        yield kind, start + 8, start + size
        start += size


def box(kind, content, full=None):
    content = (b"" if full is None else struct.pack(">I", full)) + content
    return struct.pack(">I4s", len(content) + 8, kind) + content


def coded_image(name):
    """The one image item of a file of tests/data: its bytes and its properties."""
    data = open(os.path.join(DATA, name), "rb").read()
    top = {kind: (s, e) for kind, s, e in boxes(data)}
    meta = {kind: (s, e) for kind, s, e in boxes(data, top[b"meta"][0] + 4, top[b"meta"][1])}
    offset, length = struct.unpack(">II", data[meta[b"iloc"][1] - 8:meta[b"iloc"][1]])
    ipco = next((s, e) for kind, s, e in boxes(data, *meta[b"iprp"]) if kind == b"ipco")
    properties = [(kind, data[s:e]) for kind, s, e in boxes(data, *ipco)]
    return data[offset:offset + length], properties


def nclx(primaries, transfer, matrix, full_range=True):
    return b"nclx" + struct.pack(">HHHB", primaries, transfer, matrix, 0x80 if full_range else 0)


def heif_file(brand, brands, items, references, alternatives=()):
    """A HEIF file. `items`: (kind, hidden, payload, properties) from 1 on, the first the image shown, each property (kind,
    content); `references`: (kind, from, to...); `alternatives`: items in the order a reader is to prefer them."""
    container, places = [], []
    for _, _, _, properties in items:
        places.append([])
        for kind, content in properties:
            container.append(box(kind, content))
            places[-1].append(len(container) | (0x80 if kind in (b"av1C", b"hvcC", b"irot") else 0))  # essential
    ipma = [(i, of) for i, of in enumerate(places, 1) if of]
    ipma = struct.pack(">I", len(ipma)) + b"".join(struct.pack(">HB", i, len(of)) + bytes(of) for i, of in ipma)
    iprp = box(b"iprp", box(b"ipco", b"".join(container)) + box(b"ipma", ipma, 0))
    infe = b"".join(box(b"infe", struct.pack(">HH4s", i, 0, kind) + b"\0" + (b"application/rdf+xml\0" if kind == b"mime" else b""),
                        0x02000000 | hidden) for i, (kind, hidden, _, _) in enumerate(items, 1))
    iinf = box(b"iinf", struct.pack(">H", len(items)) + infe, 0)
    iref = box(b"iref", b"".join(box(kind, struct.pack(f">HH{len(to)}H", item, len(to), *to)) for kind, item, *to in references), 0)
    grpl = box(b"grpl", box(b"altr", struct.pack(f">II{len(alternatives)}I", 9, len(alternatives), *alternatives), 0)) if alternatives else b""
    handler = box(b"hdlr", struct.pack(">I4s12x", 0, b"pict") + b"\0", 0)

    def meta(at):
        iloc = struct.pack(">BBH", 0x44, 0, len(items))
        for i, (_, _, payload, _) in enumerate(items, 1):
            iloc += struct.pack(">HHHII", i, 0, 1, at, len(payload))
            at += len(payload)
        return box(b"meta", handler + box(b"pitm", struct.pack(">H", 1), 0) + box(b"iloc", iloc, 0) + iinf + iref + iprp + grpl, 0)

    head = box(b"ftyp", brand + bytes(4) + brands)
    return head + meta(len(head) + len(meta(0)) + 8) + box(b"mdat", b"".join(payload for _, _, payload, _ in items))


def avif_with_gain_map(base_name, map_name, block, other_colour, base_colour=None, map_colour=None,
                       brands=b"avifmif1miaftmap", first=3):
    """`base_colour`, `map_colour`: in the place of the files' own. `first`: the item a reader of gain maps is to prefer, as
    the `altr` group orders them (3: the tone-mapped)."""
    (base, base_properties), (gain_map, map_properties) = coded_image(base_name), coded_image(map_name)
    base_properties, map_properties = ([(kind, colour if colour and kind == b"colr" else content) for kind, content in properties]
                                       for properties, colour in ((base_properties, base_colour), (map_properties, map_colour)))
    size = next(content for kind, content in base_properties if kind == b"ispe")
    items = [(b"av01", 0, base, base_properties), (b"av01", 1, gain_map, map_properties),
             (b"tmap", 0, b"\0" + block, [(b"ispe", size), (b"colr", other_colour)])]
    return heif_file(b"avif", brands, items, [(b"dimg", 3, 1, 2)], (first, 4 - first))


# HEIC

# HEVC without an encoder: every 16 x 16 block as it is (pcm, which every decoder of the Main profile reads), so that what
# the file holds is known, and no patented tool made it.

def hevc_bits(*fields):
    """(value, bits), or a number alone for an Exp-Golomb code, then the stop bit: the payload of a parameter set."""
    text = ""
    for f in fields:
        text += format(f[0], f"0{f[1]}b") if isinstance(f, tuple) else "0" * ((f + 1).bit_length() - 1) + format(f + 1, "b")
    text += "1"
    text += "0" * (-len(text) % 8)
    return int(text, 2).to_bytes(len(text) // 8, "big")


def nal(kind, payload):
    """A unit of the stream, without two zeros before a byte below 4 (emulation prevention)."""
    out, zeros = bytearray(), 0
    for byte in payload:
        if zeros >= 2 and byte <= 3:
            out.append(3)
            zeros = 0
        out.append(byte)
        zeros = zeros + 1 if byte == 0 else 0
    return bytes([kind << 1, 1]) + bytes(out)


def hevc(planes):
    """A picture of 8 bits, its luma alone or with two chroma planes of half its sides: the contents of its `hvcC` box, its
    stream. At most twelve blocks."""
    height, width = planes[0].shape
    rows, columns = -(-height // 16), -(-width // 16)
    colour = len(planes) == 3
    padded = [np.pad(p, ((0, rows * 16 // (1 + (i > 0)) - p.shape[0]), (0, columns * 16 // (1 + (i > 0)) - p.shape[1])), "edge")
              for i, p in enumerate(planes)]
    # Main for colour (read by Main 10 too), the format range extensions' Monochrome for luma alone.
    profile, compatible, limits = (1, 0x60000000, 0) if colour else (4, 0x08000000, 0b111111001 << 34)
    level = ((0, 2), (0, 1), (profile, 5), (compatible, 32), (0b1011, 4), (limits, 43), (0, 1), (30, 8))
    unit = 2 if colour else 1  # of the cut, in the chroma's pixels
    vps = hevc_bits((0, 4), (3, 2), (0, 6), (0, 3), (1, 1), (0xFFFF, 16), *level, (1, 1), 0, 0, 0, (0, 6), 0, (0, 2))
    sps = hevc_bits((0, 4), (0, 3), (1, 1), *level, 0, int(colour), columns * 16, rows * 16,
                    (1, 1), 0, (columns * 16 - width) // unit, 0, (rows * 16 - height) // unit, 0, 0, 4, (1, 1), 0, 0, 0,
                    1, 0, 0, 2, 0, 0,  # coding blocks of 16 only, transforms of 4 to 16
                    (0, 3), (1, 1), (7, 4), (7, 4), 1, 0, (1, 1),  # blocks as they are: 8 bits, of 16, never filtered
                    0, (0, 3), (1, 1), (0, 2), (1, 1), (5, 3), (1, 1), (1, 1), (1, 8), (13, 8), (1, 8),  # full range, BT.709
                    (0, 4), (0, 1), (0, 2), (0, 1))
    pps = hevc_bits(0, 0, (0, 2), (0, 3), (0, 2), 0, 0, 0, (0, 3), 0, 0, (0, 7), (1, 1), (0, 1), (1, 1), (0, 2), 0, (0, 2))
    out = bytearray(hevc_bits((1, 1), (0, 1), 0, 2, 0))  # the slice's header: an intra picture
    # Before each block three decisions of the arithmetic coder, always the same: no end of the slice, one coding block, as it
    # is. Its interval (H.265 9.3.4.3) then starts at 0 and loses 2, the part of the unlikely other way to cut the block (the last
    # column of table 9-52, a row further each time), and 2; what ends it is the interval's upper end and a 1.
    unlikely = (240, 227, 216, 205, 195, 185, 175, 166, 158, 150, 142, 135)
    ended = lambda at: (int(format(at | 1, "09b"), 2) << 7).to_bytes(2, "big")
    for i in range(rows * columns):
        out += ended((508 if i else 510) - unlikely[i] - 2)
        for c, plane in enumerate(padded):
            side = 8 if c else 16
            y, x = i // columns * side, i % columns * side
            out += plane[y:y + side, x:x + side].tobytes()
    out += ended(510 - 2)
    sets = [(32, nal(32, vps)), (33, nal(33, sps)), (34, nal(34, pps))]
    header = struct.pack(">BBIQ", 1, profile, compatible, (0b1011 << 44 | limits << 1) << 8 | 30)[:6]
    header += ((0b1011 << 44 | limits << 1) << 8 | 30).to_bytes(7, "big")
    header += struct.pack(">HBBBBHBB", 0xF000, 0xFC, 0xFC | colour, 0xF8, 0xF8, 0, 1 << 3 | 1 << 2 | 3, len(sets))
    header += b"".join(struct.pack(">BHH", 0x80 | kind, 1, len(data)) + data for kind, data in sets)
    picture = nal(19, bytes(out))
    return header, struct.pack(">I", len(picture)) + picture


def heic_picture():
    """The base's planes, 64 x 48: ramps of light under one tint, so that no decoder's way of enlarging the chroma shows."""
    y, x = np.mgrid[0:48, 0:64]
    return (30 + (x * 3 + y // 8 * 8) % 216).astype(np.uint8), np.full((24, 32), 118, np.uint8), np.full((24, 32), 136, np.uint8)


def heic_rgb(planes):
    """As sRGB from 0 to 1, by BT.709's matrix in the full range."""
    y, cb, cr = planes[0] / 255, (int(planes[1][0, 0]) - 128) / 255, (int(planes[2][0, 0]) - 128) / 255
    return np.clip(np.stack([y + 1.5748 * cr, y - 0.1873 * cb - 0.4681 * cr, y + 1.8556 * cb], axis=-1), 0, 1)


def heic_with_gain_map(apple=None, block=None, exif=b"", turned=0, samples=None):
    """A HEIC as iPhones write them: the map an auxiliary image of Apple's with its XMP (`apple`), the map of a tone-mapped item
    (`block`, its metadata), or both. `turned`: quarters of a turn counter-clockwise, in the container."""
    def image(planes):
        header, stream = hevc(planes)
        height, width = planes[0].shape
        return stream, [(b"hvcC", header), (b"ispe", struct.pack(">III", 0, width, height)),
                        (b"pixi", struct.pack(">IB", 0, len(planes)) + bytes([8] * len(planes))),
                        *([(b"irot", bytes([turned]))] if turned else [])]
    (base, base_properties), (gain, gain_properties) = image(heic_picture()), image([map_picture(1) if samples is None else samples])
    base_properties.insert(2, (b"colr", nclx(1, 13, 1)))
    items, references = [(b"hvc1", 0, base, base_properties), (b"hvc1", 1, gain, gain_properties)], []
    if apple is not None:
        gain_properties.append((b"auxC", bytes(4) + b"urn:com:apple:photo:2020:aux:hdrgainmap\0"))
        references.append((b"auxl", 2, 1))
        if apple:
            items.append((b"mime", 1, apple, []))
            references.append((b"cdsc", len(items), 2))
    if exif:
        items.append((b"Exif", 1, struct.pack(">I", 6) + b"Exif\0\0" + exif, []))
        references.append((b"cdsc", len(items), 1))
    brands, alternatives = b"heicmif1miaf", ()
    if block is not None:
        items.append((b"tmap", 0, b"\0" + block, [(b"ispe", struct.pack(">III", 0, 64, 48)), (b"colr", nclx(1, 16, 0))]))
        references.append((b"dimg", len(items), 1, 2))
        brands, alternatives = brands + b"tmap", (len(items), 1)
    return heif_file(b"heic", brands, items, references, alternatives)


# JPEG XL

# Codestreams of base_picture() and map_picture(), without loss, by the reference encoder (cjxl 0.13.0, -d 0 -e 9
# --container=0): what they hold is known from the pictures, not from a decoder.
CODESTREAMS = {name: base64.b64decode(text) for name, text in {
    "base":  # the base's picture
            "/wrLQCQIAAEADARLKDKFi53tLO4HD37b3B8qKGypoKAwloKCgoIj0VgMkwjzPNOJMAZiRxEjYhiLgd95WseLjmEMo+IQo2JjGANR"
            "H048H0IEjCuaeQN4QnFwAOXzuCQGL+i2666r8FNzkkp6GIB9JfH9R89uj1F3stP/Te+O9jExMMSi6DAEVwIOlAKWPG3aNWe74Bgy"
            "qbSTRV5NT02lwE7kTJAxTmr0Lj8uq1TnBtHmerCRcEmKA22RkoPj0FS7aKGSyeSUQ4abXvkHOkARZLlIY41HCMVFyJHn/FrnHv6S"
            "jYWDAmaLJii0NOHPrrSQ6tRo0jjvrlOF+Ow4qAmyXS0yZM5SHIMlzjR5/upI",
    "pq":  # the same samples as PQ in BT.2020
            "/wrLBBCQR484HAAAAAACCAABAAwESygyhYud7SzuBw9+29wfKihsqaCgMJaCgoKCI9FYDJMI8zzTiTAGYkcRI2IYi4HfeVrHi45h"
            "DKPiEKNiYxgDUR9OPB9CBIwrmnkDeEJxcADl87gkBi/otuuuq/BTc5JKehiAfSXx/UfPbo9Rd7LT/03vjvYxMTDEougwBFcCDpQC"
            "ljxt2jVnu+AYMqm0k0VeTU9NpcBO5EyQMU5q9C4/LqtU5wbR5nqwkXBJigNtkZKD49BUu2ihksnklEOGm175BzpAEWS5SGONRwjF"
            "RciR5/xa5x7+ko2FgwJmiyYotDThz660kOrUaNI4765ThfjsOKgJsl0tMmTOUhyDJc40ef7qSA==",
    "turned":  # the base's picture, to be turned (orientation 6)
            "/wrLLBATCAABAAwESygyhYud7SzuBw9+29wfKihsqaCgMJaCgoKCI9FYDJMI8zzTiTAGYkcRI2IYi4HfeVrHi45hDKPiEKNiYxgD"
            "UR9OPB9CBIwrmnkDeEJxcADl87gkBi/otuuuq/BTc5JKehiAfSXx/UfPbo9Rd7LT/03vjvYxMTDEougwBFcCDpQCljxt2jVnu+AY"
            "Mqm0k0VeTU9NpcBO5EyQMU5q9C4/LqtU5wbR5nqwkXBJigNtkZKD49BUu2ihksnklEOGm175BzpAEWS5SGONRwjFRciR5/xa5x7+"
            "ko2FgwJmiyYotDThz660kOrUaNI4765ThfjsOKgJsl0tMmTOUhyDJc40ef7qSA==",
    "gray":  # the map of one channel
            "/wpYMBAUNwIIAAEAoABLKDXG3g8KCgES3hnchqKs6/mFqCACEFzQzYwQYJXAnQPY8fDViFoF",
    "colour":  # the map of three
            "/wpYMBAJCAABALABSygyhYud47Y/GH9QUNgpKChIKHnTwAxKNBCIwdxADGY2ugQAa0oIETCuaObFUeIQYPVDVa2qepFU1aoKJUxV"
            "raqMqqoqVXW2pKpSVa3Kq6pKC3CKMZMnrk39a/5o8OPWKgjBLa82FtfzB7kG",
    "profiled":  # the map of three, with the BT.2020 profile icc() makes
            "/wpYMBDCrYKEA8RjU/Cg3x2tQAOvQ0MY+L1ZBvcONLsm6sCRarRardZUNaaqMVUNgPgHAIB/1koBAAAAAAAAAAAAAACA5lFX3nz0"
            "ghOPXrlw5UIAAAAAAAAAAAAA59x77pVA7LEqyHQbYV3KHffmn3/+CbDqUsLKmH9aLHjppUWW8aOenaCenaCenQAIAAEAsAFLKDKF"
            "i53jtj8Yf1BQ2CkoKEgoedPADEo0EIjB3EAMZja6BABrSggRMK5o5sVR4hBg9UNVrap6kVTVqgolTFWtqoyqqipVdbakqlJVrcqr"
            "qkoLcIoxkyeuTf1r/mjw49YqCMEtrzYW1/MHuQY=",
}.items()}


class Bits:
    """Bits written from the lowest of each byte, as JPEG XL and Brotli do."""

    def __init__(self):
        self.value, self.length = 0, 0

    def put(self, *pairs):
        for value, bits in pairs:
            self.value |= value << self.length
            self.length += bits
        return self

    def bytes(self):
        return self.value.to_bytes((self.length + 7) // 8, "little")


def jxl_bt2020_pq():
    """The colour encoding of a codestream's header (ISO/IEC 18181-1): not the default, no profile, RGB, D65, the
    primaries 9 and the transfer 16 of H.273, relative intent."""
    return Bits().put((0, 1), (0, 1), (0, 2), (1, 2), (2, 2), (9 - 2, 4), (0, 1), (2, 2), (16 - 2, 4), (1, 2)).bytes()


def jxl_profile():
    """The compressed profile of "profiled": what follows the 31 bits of its header, which say what is before it."""
    data = CODESTREAMS["profiled"]
    bits = int.from_bytes(data[2:], "little")
    # Not small, a height below 512, a ratio; the image's metadata; a profile of an RGB image; the default transforms.
    assert bits & 1 == 0 and bits >> 15 & 0xFFFF == 0b1000010000100000
    return (bits >> 31).to_bytes(len(data), "little")[:len(data) - 5]


def jhgm(codestream, block, colour=b"", profile=b"", version=0):
    """The contents of a gain map's box (ISO/IEC 18181-2)."""
    return (bytes([version]) + struct.pack(">H", len(block)) + block + bytes([len(colour)]) + colour
            + struct.pack(">I", len(profile)) + profile + codestream)


def brob(kind, content):
    """A box compressed by Brotli (RFC 7932), stored in it as it is."""
    out = Bits().put((0, 1), (0, 1), (0, 2), (len(content) - 1, 16), (1, 1)).bytes()
    return box(b"brob", kind + out + content + b"\3")


def jxl_container(*content):
    return box(b"JXL ", b"\r\n\x87\n") + box(b"ftyp", b"jxl \0\0\0\0jxl ") + b"".join(content)


def jxl_parts(codestream, at):
    """The codestream in two boxes."""
    return (box(b"jxlp", struct.pack(">I", 0) + codestream[:at]), box(b"jxlp", struct.pack(">I", 1 << 31 | 1) + codestream[at:]))


# The references

def enlarged(samples, width, height):
    """The map over the whole image: bilinear, the centres of both grids' ends aligned with the edges."""
    samples = samples[..., None] if samples.ndim == 2 else samples
    h, w = samples.shape[:2]

    def axis(shown, stored):
        at = np.clip((np.arange(shown) + 0.5) * stored / shown - 0.5, 0, stored - 1)
        low = np.floor(at).astype(int)
        return low, np.minimum(low + 1, stored - 1), at - low

    x0, x1, fx = axis(width, w)
    y0, y1, fy = axis(height, h)
    rows = samples[:, x0] * (1 - fx)[None, :, None] + samples[:, x1] * fx[None, :, None]
    return rows[y0] * (1 - fy)[:, None, None] + rows[y1] * fy[:, None, None]


def expected(base, samples, meta):
    """The other version in linear scRGB, from the base in linear scRGB and the map's samples (0 to 1)."""
    v = enlarged(samples, base.shape[1], base.shape[0])
    if meta.apple:  # gain = 1 + (headroom - 1) * v, v through the inverse of BT.709's camera curve
        light = np.where(v < 0.081, v / 4.5, ((v + 0.099) / 1.099) ** (1 / 0.45))
        return base * (1 + (2 ** meta.other_headroom - 1) * light)
    there = conversion("bt709", meta.space)
    inside = base @ there.T
    v = v ** (1 / meta.gamma)
    sign = -1 if meta.base_headroom > meta.other_headroom else 1
    lifted = (inside + meta.base_offset) * 2 ** (sign * (meta.low * (1 - v) + meta.high * v)) - meta.other_offset
    return lifted @ np.linalg.inv(there).T


def weight(meta, headroom):
    """ISO 21496-1: how much of the other version a display of this headroom (times SDR white) shows."""
    return float(np.clip((np.log2(max(headroom, 1.0)) - meta.base_headroom) / (meta.other_headroom - meta.base_headroom), 0, 1))


def shown(base, other, meta, headroom):
    w = weight(meta, headroom)
    if w in (0.0, 1.0):
        return other if w else base
    there = conversion("bt709", meta.space) if not meta.apple else np.eye(3)
    b = np.maximum(base @ there.T + (0 if meta.apple else meta.base_offset), 1e-5)
    o = np.maximum(other @ there.T + (0 if meta.apple else meta.other_offset), 1e-5)
    return (b * (o / b) ** w - (0 if meta.apple else meta.other_offset)) @ np.linalg.inv(there).T


# The files

class Case:
    def __init__(self, name, kind, data, base, samples, meta):
        self.name, self.kind, self.data, self.samples, self.meta = name, kind, data, samples, meta
        self.exact = not name.endswith(".heic")  # a system's own conversion from YCbCr rounds as it likes
        self.follow(base)

    def follow(self, base):
        self.base, self.other = base, expected(base, self.samples, self.meta)

    def turned(self):
        """Clockwise, by a quarter."""
        self.base, self.other, self.samples = (np.rot90(v, -1) for v in (self.base, self.other, self.samples))
        return self


def base_picture():
    """64 x 48: a ramp of greys, then hues of every saturation, hard edges between its bands."""
    x = np.linspace(0, 1, 64)
    rows = [(1, 1, 1), (1, 0.6, 0.3), (0.2, 0.7, 1), (1, 0.05, 0.1), (0.1, 0.9, 0.2), (0.9, 0.9, 0.05)]
    bands = np.concatenate([np.repeat((x[:, None] * np.array(c))[None], 8, axis=0) for c in rows])
    return (bands * 255 + 0.5).astype(np.uint8)


def map_picture(channels):
    """16 x 12: a ramp across and down, with a hard edge, each channel its own."""
    y, x = np.mgrid[0:12, 0:16]
    planes = [(x / 15 + y / 11) / 2, np.where(x < 7, 0.15, 0.85) * (1 - y / 22), 1 - x / 15]
    return (np.stack(planes[:channels], axis=-1).squeeze() * 255 + 0.5).astype(np.uint8)


def cases():
    """Every valid file."""
    srgb, grey, colour = jpeg(base_picture()), jpeg(map_picture(1)), jpeg(map_picture(3))
    p3 = jpeg(base_picture(), icc("p3"))
    plain = srgb_decode(jpeg_pixels(srgb))
    wide = jpeg_pixels(p3) ** GAMMA @ conversion("p3", "bt709").T
    grey_map, colour_map = jpeg_pixels(grey), jpeg_pixels(colour)
    version = iso_segment(struct.pack(">HH", 0, 0))  # what the base of an ISO file says: that there is a map
    says = xmp_segment(announcement(0))  # and of an Ultra HDR one

    one = Meta(0.0, 2.3, other_headroom=2.3, space="bt709")
    yield Case("adobe-one-channel.jpg", "Adobe", with_gain_map(srgb, grey, says, xmp_segment(one.adobe(1))), plain, grey_map, one)
    yield Case("adobe-container-only.jpg", "Adobe", container_only(srgb, grey, xmp_segment(one.adobe(1))), plain, grey_map, one)
    three = Meta((-0.2, 0.0, 0.1), (1.9, 2.4, 1.2), (1.0, 0.8, 1.3), (1 / 64, 0.01, 0.02), (1 / 64, 0.005, 0.03), 0.0, 2.0, "p3")
    yield Case("adobe-three-channels.jpg", "Adobe", with_gain_map(p3, colour, says, xmp_segment(three.adobe(3)), ">"), wide,
               colour_map, three)
    iso = Meta((-0.2, 0.0, 0.1), (1.9, 2.4, 1.2), (1.0, 0.8, 1.3), (1 / 64, 0.01, 0.02), (1 / 64, 0.005, 0.03), 0.25, 2.0, "p3")
    wrong = Meta(0.0, 5.0, other_headroom=5.0, space="p3")  # the XMP beside it, which ISO's goes before
    yield Case("iso-three-channels.jpg", "ISO 21496-1",
               with_gain_map(p3, colour, version, xmp_segment(wrong.adobe(1)) + iso_segment(iso.iso(3))), wide, colour_map, iso)
    common = Meta(-0.5, 3.0, 1.2, 0.0, 0.0, 0.0, 2.5, "bt709")
    yield Case("iso-common-denominator.jpg", "ISO 21496-1",
               with_gain_map(srgb, grey, version, iso_segment(common.iso(1, common=True))), plain, grey_map, common)
    # The base the HDR version of the two, which the map darkens: an SDR display shows the other one.
    down = Meta(0.2, 2.0, base_headroom=2.0, other_headroom=0.0, space="bt709")
    yield Case("iso-hdr-base.jpg", "ISO 21496-1", with_gain_map(srgb, grey, version, iso_segment(down.iso(1))), plain, grey_map, down)
    yield Case("adobe-hdr-base.jpg", "Adobe", with_gain_map(srgb, grey, says, xmp_segment(down.adobe(1))), plain, grey_map, down)
    # The gain applied in the other version's primaries, which the map's own profile names.
    there = Meta((-0.2, 0.0, 0.1), (1.9, 2.4, 1.2), other_headroom=2.0, space="bt2020")
    yield Case("iso-other-primaries.jpg", "ISO 21496-1",
               with_gain_map(srgb, jpeg(map_picture(3), icc("bt2020")), version, iso_segment(there.iso(3, base_space=False))),
               plain, colour_map, there)
    # Turned by its EXIF orientation: the map belongs to the image as stored.
    yield Case("turned.jpg", "Adobe", with_gain_map(srgb, grey, exif_segment(orientation_exif(6)), xmp_segment(one.adobe(1))),
               plain, grey_map, one).turned()

    headroom = 3.755272  # Apple's XMP gives it in linear light
    apple = Meta(0, 0, 1, 0, 0, 0.0, float(np.log2(headroom)), "bt709", apple=True)
    yield Case("apple-xmp.jpg", "Apple", with_gain_map(srgb, grey, b"", xmp_segment(apple_xmp(headroom))), plain, grey_map, apple)
    # Without it, from the maker notes 33 and 48 by Apple's formula: 33 above 1 and 48 above 0.01 give
    # -0.303 * m48 + 2.303 stops.
    notes = Meta(0, 0, 1, 0, 0, 0.0, -0.303 * 0.45 + 2.303, "bt709", apple=True)
    yield Case("apple-maker-notes.jpg", "Apple",
               with_gain_map(srgb, grey, exif_segment(apple_exif(1.2, 0.45)), xmp_segment(apple_xmp())), plain, grey_map, notes)

    picture = lambda name, largest: np.asarray(Image.open(os.path.join(DATA, name))).astype(np.float64) / largest
    avif_base, avif_grey = srgb_decode(picture("exact-444-8.png", 255)), picture("exact-gray-10.png", 65535)
    light = Meta(0.0, 2.0, other_headroom=2.0, space="bt709")
    yield Case("avif-one-channel.avif", "ISO 21496-1",
               avif_with_gain_map("exact-444-8.avif", "exact-gray-10.avif", light.iso(1), nclx(1, 16, 0)), avif_base, avif_grey, light)
    # The map in the narrow range: black at 64 and white at 940 of its 10 bits.
    narrow = np.clip((avif_grey * 1023 - 64) / (940 - 64), 0, 1)
    yield Case("avif-narrow-map.avif", "ISO 21496-1",
               avif_with_gain_map("exact-444-8.avif", "exact-gray-10.avif", light.iso(1), nclx(1, 16, 0),
                                  map_colour=nclx(1, 13, 1, full_range=False)), avif_base, narrow, light)
    # Three channels, in the primaries of the tone-mapped item, whose colour only its `colr` box tells.
    far = Meta((-0.2, 0.0, 0.1), (1.9, 2.4, 1.2), (1.0, 0.8, 1.3), other_headroom=2.0, space="bt2020")
    yield Case("avif-other-primaries.avif", "ISO 21496-1",
               avif_with_gain_map("exact-444-8.avif", "exact-444-8.avif", far.iso(3, base_space=False), nclx(9, 16, 0)), avif_base,
               picture("exact-444-8.png", 255), far)
    pq = hdr.pq_to_nits(picture("exact-444-8.png", 255)) / hdr.REFERENCE_WHITE_NITS @ conversion("bt2020", "bt709").T
    dark = Meta(-0.5, 3.0, base_headroom=2.6, other_headroom=0.0, space="bt2020")
    yield Case("avif-hdr-base.avif", "ISO 21496-1",
               avif_with_gain_map("exact-444-8.avif", "exact-gray-10.avif", dark.iso(1), nclx(1, 13, 0), nclx(9, 16, 1)), pq,
               avif_grey, dark)

    # JPEG XL, whose codestreams have no loss. The map after the image, as an encoder that streams writes it.
    exact, grey_exact, colour_exact = srgb_decode(base_picture() / 255), map_picture(1) / 255, map_picture(3) / 255
    image = CODESTREAMS["base"]
    yield Case("jxl-one-channel.jxl", "ISO 21496-1",
               jxl_container(box(b"jxlc", image), box(b"jhgm", jhgm(CODESTREAMS["gray"], light.iso(1)))), exact, grey_exact, light)
    # Before it, the image in two boxes; the gain in the other version's primaries, by its colour encoding...
    yield Case("jxl-other-primaries.jxl", "ISO 21496-1",
               jxl_container(box(b"jhgm", jhgm(CODESTREAMS["colour"], far.iso(3, base_space=False), jxl_bt2020_pq())),
                             *jxl_parts(image, 100)), exact, colour_exact, far)
    # ...and by its profile, in a compressed box.
    yield Case("jxl-profile.jxl", "ISO 21496-1",
               jxl_container(brob(b"jhgm", jhgm(CODESTREAMS["colour"], far.iso(3, base_space=False), profile=jxl_profile())),
                             box(b"jxlc", image)), exact, colour_exact, far)
    pq = hdr.pq_to_nits(base_picture() / 255) / hdr.REFERENCE_WHITE_NITS @ conversion("bt2020", "bt709").T
    yield Case("jxl-hdr-base.jxl", "ISO 21496-1",
               jxl_container(box(b"jxlc", CODESTREAMS["pq"]), box(b"jhgm", jhgm(CODESTREAMS["gray"], dark.iso(1)))), pq,
               grey_exact, dark)
    yield Case("jxl-turned.jxl", "ISO 21496-1",
               jxl_container(box(b"jxlc", CODESTREAMS["turned"]), box(b"jhgm", jhgm(CODESTREAMS["gray"], light.iso(1)))),
               exact, grey_exact, light).turned()

    # HEIC, where there is a decoder of HEVC. An iPhone's: the map an auxiliary image, its headroom in its XMP or the maker notes.
    tinted = srgb_decode(heic_rgb(heic_picture()))
    yield Case("heic-apple-xmp.heic", "Apple", heic_with_gain_map(apple=apple_xmp(headroom)), tinted, grey_exact, apple)
    yield Case("heic-apple-maker-notes.heic", "Apple",
               heic_with_gain_map(apple=apple_xmp(), exif=apple_exif(1.2, 0.45)), tinted, grey_exact, notes)
    yield Case("heic-turned.heic", "Apple", heic_with_gain_map(apple=apple_xmp(headroom), turned=3), tinted, grey_exact, apple).turned()
    # The same map as ISO 21496-1 describes it too, whose metadata goes first; and by that alone, as others write it.
    yield Case("heic-both.heic", "ISO 21496-1", heic_with_gain_map(apple=apple_xmp(headroom), block=light.iso(1)), tinted,
               grey_exact, light)
    yield Case("heic-iso.heic", "ISO 21496-1", heic_with_gain_map(block=light.iso(1)), tinted, grey_exact, light)
    yield Case("heic-both-newer.heic", "Apple",  # an ISO version to come, which leaves Apple's
               heic_with_gain_map(apple=apple_xmp(headroom), block=light.iso(1, versions=(1, 1))), tinted, grey_exact, apple)


def refused():
    """(name, file, why the map is not used): each must show its base. Why None: no gain map at all."""
    srgb, grey = jpeg(base_picture()), jpeg(map_picture(1))
    meta = Meta(0.0, 2.3, other_headroom=2.3, space="bt709")
    version, xmp, says = iso_segment(struct.pack(">HH", 0, 0)), xmp_segment(meta.adobe(1)), xmp_segment(announcement(0))
    whole = with_gain_map(srgb, grey, says, xmp)
    yield "no-map.jpg", srgb, None
    yield "other-second-image.jpg", with_gain_map(srgb, grey), None  # a preview, say
    yield "gamma-zero.jpg", with_gain_map(srgb, grey, b"", xmp.replace(b"Gamma=\"1.0\"", b"Gamma=\"0.0\"")), "metadata"
    yield "gain-not-a-number.jpg", with_gain_map(srgb, grey, b"", xmp.replace(b"GainMapMax=\"2.3\"", b"GainMapMax=\"nan\"")), "metadata"
    yield "iso-cut.jpg", with_gain_map(srgb, grey, version, iso_segment(meta.iso(1)[:40])), "metadata"
    yield "iso-newer.jpg", with_gain_map(srgb, grey, version, iso_segment(meta.iso(1, versions=(1, 1)))), "unsupported"
    yield "map-cut.jpg", whole[:-40], "image"  # within its picture
    yield "map-cut-header.jpg", whole[:-len(grey) + 100], "image"
    far = announcement(0).replace(b"Length=\"0\"", b"Length=\"%d\" Item:Padding=\"%d\"" % (2 ** 63 - 1, 2 ** 63 - 1))
    yield "lengths-past-64-bits.jpg", container_only(srgb, grey, xmp, far), "image"
    yield "map-gone.jpg", with_gain_map(srgb, grey, version, iso_segment(meta.iso(1)))[:-len(grey) - 200], "image"
    images = ("exact-444-8.avif", "exact-gray-10.avif")
    yield "avif-gamma-zero.avif", avif_with_gain_map(*images, Meta(0.0, 2.0, 0.0, space="bt709").iso(1), nclx(1, 16, 0)), "metadata"
    yield "avif-newer.avif", avif_with_gain_map(*images, meta.iso(1, versions=(1, 1)), nclx(1, 16, 0)), "unsupported"
    yield "avif-no-brand.avif", avif_with_gain_map(*images, meta.iso(1), nclx(1, 16, 0), brands=b"avifmif1miaf"), None
    yield "avif-base-first.avif", avif_with_gain_map(*images, meta.iso(1), nclx(1, 16, 0), first=1), None
    image, good = box(b"jxlc", CODESTREAMS["base"]), jhgm(CODESTREAMS["gray"], meta.iso(1))
    yield "jxl-no-map.jxl", jxl_container(image), None
    yield "jxl-animated.jxl", jxl_container(box(b"jhgm", good), box(b"jxlc", open(os.path.join(DATA, "anim.jxl"), "rb").read())), None
    yield "jxl-newer-box.jxl", jxl_container(image, box(b"jhgm", b"\1" + good[1:])), "unsupported"
    yield "jxl-newer.jxl", jxl_container(image, box(b"jhgm", jhgm(CODESTREAMS["gray"], meta.iso(1, versions=(1, 1))))), "unsupported"
    yield "jxl-iso-cut.jxl", jxl_container(image, box(b"jhgm", jhgm(CODESTREAMS["gray"], meta.iso(1)[:40]))), "metadata"
    yield "jxl-box-empty.jxl", jxl_container(image, box(b"jhgm", b"")), "metadata"
    longer = good.replace(bytes(5) + CODESTREAMS["gray"], b"\0\xff\xff\xff\xff" + CODESTREAMS["gray"])
    yield "jxl-profile-too-long.jxl", jxl_container(image, box(b"jhgm", longer)), "metadata"
    yield "jxl-image-cut.jxl", jxl_container(image, box(b"jhgm", good[:-20])), "image"
    yield "jxl-map-is-no-codestream.jxl", jxl_container(image, box(b"jhgm", jhgm(b"\xff\xd8" + bytes(60), meta.iso(1)))), "image"
    turned = jhgm(CODESTREAMS["turned"], meta.iso(1))
    yield "jxl-map-turned.jxl", jxl_container(image, box(b"jhgm", turned)), "unsupported"
    yield "heic-no-map.heic", heic_with_gain_map(), None
    yield "heic-no-xmp.heic", heic_with_gain_map(apple=b""), "metadata"
    yield "heic-no-headroom.heic", heic_with_gain_map(apple=apple_xmp()), "metadata"
    yield "heic-maker-notes-cut.heic", heic_with_gain_map(apple=apple_xmp(), exif=apple_exif(1.2, 0.45)[:-12]), "metadata"
    yield "heic-newer.heic", heic_with_gain_map(block=meta.iso(1, versions=(1, 1))), "unsupported"
    stream = hevc([map_picture(1)])[1]
    yield "heic-map-damaged.heic", heic_with_gain_map(apple=apple_xmp(3.0)).replace(stream, b"\xff" * len(stream)), "image"


DATA_FILES = {"adobe-three-channels.jpg": "gainmap-adobe.jpg", "iso-three-channels.jpg": "gainmap-iso.jpg",
              "apple-maker-notes.jpg": "gainmap-apple.jpg", "avif-other-primaries.avif": "gainmap-iso.avif",
              "avif-hdr-base.avif": "gainmap-hdr-base.avif", "jxl-profile.jxl": "gainmap-iso.jxl",
              "heic-apple-maker-notes.heic": "gainmap-apple.heic"}

if __name__ == "__main__":
    if sys.argv[1:] != ["--data"]:
        sys.exit("usage: gainmap_corpus.py --data")
    for case in cases():
        if case.name in DATA_FILES:
            with open(os.path.join(DATA, DATA_FILES[case.name]), "wb") as f:
                f.write(case.data)
            print(DATA_FILES[case.name], len(case.data), "bytes")
