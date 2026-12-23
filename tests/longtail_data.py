#!/usr/bin/env python3
"""Writes the test files that no common tool writes correctly (decision D-38): each one is
built here from its specification, so that the registry's formats have test files of known
content. Content: sRGB (255, 128, 0), 6x4 unless said otherwise.

The other test files of the registry were written by tools from the same 6x4 orange image
(orange.ppm):
- GraphicsMagick 1.3.48, `gm convert orange.ppm gm.<ext>`: gm.pcx, gm.dcx, gm.pict, gm.wpg,
  gm.miff, gm.ras, gm.viff, gm.mat, gm.cin, gm.psd, gm.xpm, gm.xbm, gm.wbmp; gm.vicar in gray;
  gm.otb from an 8x4 bitmap, left half black.
- oiiotool 2.4, `oiiotool orange.ppm -o orange.<ext>`: orange.dpx, .hdr, .bmp, .ico,
  .sgi, .iff, .tga, .rla; gray.zfile from the green channel as float.
- Pillow 12.3: orange.dds (16x16 RGBA), orange.icns (from 16x16: PNG entries of 32 to 1024 px,
  128x128 first, with a table of contents); alpha8.bmp and alpha8.sgi from
  alpha8.png (straight alpha, which oiiotool would premultiply); transparent.gif, noloop.gif and
  loop2.gif (no loop count, and a count of 2).
- cjxl 0.7, `cjxl camera.jpg camera.jxl` (lossless recompression, EXIF in a Brotli box).
- IV_claude_v5_mix_v1.svg: the owner's artwork (D-79, D-90), its comments in English; its
  rendering by Chromium 153 at 1024 px, reduced to 256 px (IV_claude_v5_mix_v1.chromium.png),
  is what tests/render_test.py compares the viewer's with.
- ICC profiles that take a LUT (D-100), built with LittleCMS 2.14's pipeline API:
  - lut-matrix.png (Pillow 12.3, 6x4 orange): an RGB profile whose matrix and curves have the
    red and green colorants swapped beside an A2B0/A2B1 LUT that is plain sRGB (curves, matrix,
    curves), as DisplayCAL's "swapped matrix" profiles; the LUT must win (ICC.1).
  - cmyk-icc.jpg and cmyk-icc.tif (Pillow 12.3: a JPEG with Adobe's marker, its ink inverted; an
    uncompressed TIFF), cmyk-noicc.jpg (the same JPEG without a profile), cmyk-icc.psd (written
    by hand: one 8-bit composite, uncompressed, each ink inverted as Photoshop stores it, the
    profile as image resource 1039). Columns: cyan, magenta, yellow, 50 % black, no ink, and
    (128, 64, 32, 16). The profile "Test CMYK ink model" (CMYK to Lab, a 5-point CLUT in A2B0
    and A2B1) is sampled from an ink model in which cyan also absorbs 40 % of the green and
    12 % of the blue: sRGB (0, 153, 224) for full cyan, where (1 - C)(1 - K) gives (0, 255, 255).

usage: python3 tests/longtail_data.py <output directory>
"""
import gzip
import os
import struct
import sys
import zlib

out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), "data")


def write(name, data):
    with open(os.path.join(out, name), "wb") as f:
        f.write(data)


# GIMP XCF (version 0, RLE tiles as GIMP saves them): a 6x4 canvas, an opaque orange layer
# under a 3x4 blue layer at 50 % opacity (128/255) in the top-left corner.
def xcf():
    def rle_constant(count, value):  # one repeat run; count <= 127
        return bytes([count - 1, value])

    def layer(width, height, rgba, opacity, name):
        n = width * height
        tile = b"".join(rle_constant(n, c) for c in rgba)  # one channel after another
        props = (struct.pack(">III", 6, 4, opacity) + struct.pack(">III", 8, 4, 1)  # opacity, visible
                 + struct.pack(">IIii", 15, 8, 0, 0) + struct.pack(">II", 0, 0))  # offsets, end
        header = struct.pack(">III", width, height, 1) + struct.pack(">I", len(name) + 1) + name + b"\0" + props
        return header, tile, width, height

    width, height = 6, 4
    layers = [layer(3, 4, (0, 0, 255, 255), 128, b"blue"),  # first in the file = topmost
              layer(6, 4, (255, 128, 0, 255), 255, b"orange")]
    data = bytearray(b"gimp xcf file\0" + struct.pack(">III", width, height, 0))
    data += struct.pack(">IIB", 17, 1, 1) + struct.pack(">II", 0, 0)  # PROP_COMPRESSION RLE, PROP_END
    table = len(data)
    data += bytes(4 * (len(layers) + 1) + 4)  # layer offsets, 0, channel offsets: 0
    offsets = []
    for header, tile, w, h in layers:
        offsets.append(len(data))
        data += header
        hierarchy_at = len(data)
        data += bytes(8)  # hierarchy offset, layer mask offset (none)
        hierarchy = len(data)
        data += struct.pack(">III", w, h, 4)
        level_at = len(data)
        data += bytes(8)  # level offset, end of levels
        level = len(data)
        data += struct.pack(">II", w, h)
        tile_at = len(data)
        data += bytes(8)  # tile offset, end of tiles
        tile_offset = len(data)
        data += tile
        struct.pack_into(">II", data, hierarchy_at, hierarchy, 0)
        struct.pack_into(">I", data, level_at, level)
        struct.pack_into(">I", data, tile_at, tile_offset)
    for i, offset in enumerate(offsets):
        struct.pack_into(">I", data, table + 4 * i, offset)
    write("layers.xcf", bytes(data))


# DICOM (Part 10, explicit VR little endian): 4x3 16-bit MONOCHROME2; pixel (0,0) = 32768,
# the others span 0..65535.
def dicom():
    def element(group, elem, vr, value):
        if vr in (b"OB", b"OW", b"UN", b"SQ"):
            return struct.pack("<HH", group, elem) + vr + b"\0\0" + struct.pack("<I", len(value)) + value
        return struct.pack("<HH", group, elem) + vr + struct.pack("<H", len(value)) + value

    def us(v):
        return struct.pack("<H", v)

    syntax = b"1.2.840.10008.1.2.1\0"  # even length
    meta = (element(0x0002, 0x0001, b"OB", b"\0\1") + element(0x0002, 0x0002, b"UI", b"1.2.840.10008.5.1.4.1.1.7\0")
            + element(0x0002, 0x0003, b"UI", b"1.2.3.4\0") + element(0x0002, 0x0010, b"UI", syntax))
    group_length = element(0x0002, 0x0000, b"UL", struct.pack("<I", len(meta)))
    values = [32768, 0, 65535, 16384, 49152, 8192, 24576, 40960, 57344, 4096, 12288, 20480]
    pixels = struct.pack("<12H", *values)
    dataset = (element(0x0028, 0x0002, b"US", us(1)) + element(0x0028, 0x0004, b"CS", b"MONOCHROME2 ")
               + element(0x0028, 0x0010, b"US", us(3)) + element(0x0028, 0x0011, b"US", us(4))
               + element(0x0028, 0x0100, b"US", us(16)) + element(0x0028, 0x0101, b"US", us(16))
               + element(0x0028, 0x0102, b"US", us(15)) + element(0x0028, 0x0103, b"US", us(0))
               + element(0x7FE0, 0x0010, b"OW", pixels))
    write("gray16.dcm", bytes(128) + b"DICM" + group_length + meta + dataset)


# PlayStation TIM, 24 bits per pixel: 6x4 sRGB (255, 128, 0). The width is counted in
# 16-bit units (18 bytes per row = 9).
def tim():
    pixels = bytes([255, 128, 0]) * 24
    block = struct.pack("<IHHHH", 12 + len(pixels), 0, 0, 9, 4) + pixels
    write("rgb.tim", struct.pack("<II", 0x10, 3) + block)


# Dr. Halo CUT, 8 bits, no palette file: 6x4 of gray 128. Each row: its byte count, one run
# of 6, the end-of-row 0.
def cut():
    row = struct.pack("<H", 3) + bytes([0x86, 128, 0])
    write("gray.cut", struct.pack("<HHH", 6, 4, 0) + row * 4)


# MacPaint: 512-byte header, 720 rows of 576 pixels, PackBits; left half black, right half
# white (MacPaint bit 1 = black).
def macpaint():
    row = bytes([256 - 35, 0xFF, 256 - 35, 0x00])  # 36 bytes of 0xFF, 36 of 0x00
    write("bw.mac", bytes(512) + row * 720)


# Alias PIX, 24 bits: 6x4 sRGB (255, 128, 0), one run (count, blue, green, red) per row.
def pix():
    write("rgb.pix", struct.pack(">HHHHH", 6, 4, 0, 0, 24) + bytes([6, 0, 128, 255]) * 4)


# Softimage PIC: one mixed run-length packet (R, G, B), each row a single run of 6 pixels.
# (OpenImageIO 2.4 reads uncompressed PIC packets as black; real files use run lengths.)
def softimage():
    header = struct.pack(">If80s4sHHfHH", 0x5380F634, 3.71, b"ImageViewer test", b"PICT", 6, 4, 1.0, 3, 0)
    packet = bytes([0, 8, 2, 0x80 | 0x40 | 0x20])  # last packet, 8 bits, mixed run length, R G B
    write("orange.pic", header + packet + bytes([128 + 5, 255, 128, 0]) * 4)
    # Under the names of formats whose signatures they also match ("<svg" in the comment, "DICM"
    # at byte 128): OpenImageIO, tried after the SVG or DICOM decoder, picked its PIC reader by
    # content and crashed on the truncated ones (0.4 review). Our own reader decodes the whole one.
    disguised = struct.pack(">If80s4sHHfHH", 0x5380F634, 3.71, b"<svg>", b"PICT", 6, 4, 1.0, 3, 0) + packet
    write("pic-named.svg", disguised + bytes([128 + 5, 255, 128, 0]) * 4)
    write("pic-truncated.svg", disguised + bytes([128 + 5, 255, 128, 0]))
    dicom = bytearray(header + packet + bytes([128 + 5, 255, 128, 0]))
    dicom += bytes(132 - len(dicom))
    dicom[128:132] = b"DICM"
    write("pic-truncated.dcm", bytes(dicom))


# Windows cursor: 16x16, 32-bit BGRA with its AND mask (rows padded to 4 bytes), hotspot
# (1, 1). Pillow's ICO writer leaves the mask rows unpadded, which Qt rejects.
def cursor():
    w = h = 16
    xor = bytes([0, 128, 255, 255]) * (w * h)
    mask = bytes(4) * h
    dib = struct.pack("<IiiHHIIiiII", 40, w, 2 * h, 1, 32, 0, len(xor) + len(mask), 0, 0, 0, 0) + xor + mask
    entry = struct.pack("<BBBBHHII", w, h, 0, 0, 1, 1, len(dib), 6 + 16)
    write("orange.cur", struct.pack("<HHH", 0, 2, 1) + entry + dib)


# FITS (NOST 100-2.0), BITPIX 8: NAXIS1 is the width, NAXIS2 the height and NAXIS3 the colour
# planes, R then G then B, each 6x4; header and data padded to 2880-byte blocks. (oiiotool 2.4
# wrote the channels along NAXIS1, which OpenImageIO 3.2 reads, as the standard says, as width.)
def fits():
    cards = ["SIMPLE  =                    T", "BITPIX  =                    8", "NAXIS   =                    3",
             "NAXIS1  =                    6", "NAXIS2  =                    4", "NAXIS3  =                    3", "END"]
    header = "".join(card.ljust(80) for card in cards).encode("ascii")
    header += b" " * (-len(header) % 2880)
    data = bytes([255]) * 24 + bytes([128]) * 24 + bytes(24)
    write("orange.fits", header + data + bytes(-len(data) % 2880))
    # A volume (NAXIS3 = 5 > 4): 5 slices of 6x4, slice k of gray 200 - 40k. OpenImageIO reads
    # every slice into the buffer; a buffer sized for one slice overflowed (0.4 review).
    cards[5] = "NAXIS3  =                    5"
    header = "".join(card.ljust(80) for card in cards).encode("ascii")
    header += b" " * (-len(header) % 2880)
    data = b"".join(bytes([200 - 40 * k]) * 24 for k in range(5))
    write("volume.fits", header + data + bytes(-len(data) % 2880))
    # Rows differ: FITS stores the bottom row first, so the top-left pixel is the last row's (128).
    # OpenImageIO 3.2.1.1 read every row one off (0.4 review, our fits-row-offset patch).
    cards = cards[:5] + ["END"]
    cards[2] = "NAXIS   =                    2"
    header = "".join(card.ljust(80) for card in cards).encode("ascii")
    header += b" " * (-len(header) % 2880)
    data = b"".join(bytes([value]) * 6 for value in (32, 64, 96, 128))
    write("rows.fits", header + data + bytes(-len(data) % 2880))


# Netpbm PPM, 8 bits: sRGB values in practice, though OpenImageIO labels it "Rec709" (D-54).
def ppm():
    write("orange.ppm", b"P6\n6 4\n255\n" + bytes([255, 128, 0]) * 24)


# PNG with a gAMA chunk and no sRGB chunk, one gray pixel of 128. OpenImageIO names the gamma
# rounded ("g22", "Gamma2.2") or in a form not parsed (γ 0.5); the exact exponent is used.
def png_gamma():
    def chunk(kind, body):
        return struct.pack(">I", len(body)) + kind + body + struct.pack(">I", zlib.crc32(kind + body))
    for name, gama in (("gamma-2.22.png", 45000), ("gamma-0.5.png", 200000)):
        write(name, b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", 1, 1, 8, 0, 0, 0, 0))
              + chunk(b"gAMA", struct.pack(">I", gama)) + chunk(b"IDAT", zlib.compress(b"\x00\x80"))
              + chunk(b"IEND", b""))


# BMP of 32 bits with a BITMAPV5HEADER and BI_BITFIELDS: its pixels are read through the header's
# masks (OpenImageIO 3.2.3.0, #5650; before, as B, G, R, A bytes whatever the masks said).
# bitfields32.bmp: masks in R, G, B, A byte order, every pixel (200, 100, 50) at alpha 128, as
# alpha8.bmp; bitfields32-x.bmp: B, G, R masks and no alpha mask, every pixel orange with a zero
# fourth byte, which is no alpha: opaque.
def bmp_bitfields():
    def bmp(name, masks, pixel):
        width, height = 6, 4
        pixels = pixel * (width * height)
        header = (struct.pack("<IiiHHIIiiII", 124, width, height, 1, 32, 3, len(pixels), 2835, 2835, 0, 0)
                  + struct.pack("<IIII", *masks) + b"BGRs" + bytes(36) + bytes(12)  # LCS_sRGB, no endpoints
                  + struct.pack("<IIII", 4, 0, 0, 0))  # LCS_GM_IMAGES, no profile
        offset = 14 + len(header)
        write(name, b"BM" + struct.pack("<IHHI", offset + len(pixels), 0, 0, offset) + header + pixels)
    bmp("bitfields32.bmp", (0x000000FF, 0x0000FF00, 0x00FF0000, 0xFF000000), bytes([200, 100, 50, 128]))
    bmp("bitfields32-x.bmp", (0x00FF0000, 0x0000FF00, 0x000000FF, 0), bytes([0, 128, 255, 0]))


# A fourth byte that is not an alpha (D-173): 32-bit BMP with a BITMAPINFOHEADER and BI_RGB, whose
# fourth byte the format does not use, and a 32-bit Targa that declares no attribute bits, both
# orange with that byte at zero throughout: opaque. gray-alpha.tga: 8-bit gray 128 with the 8
# attribute bits the header declares, 64, its alpha.
def fourth_byte():
    width, height = 6, 4
    pixels = bytes([0, 128, 255, 0]) * (width * height)
    header = struct.pack("<IiiHHIIiiII", 40, width, height, 1, 32, 0, len(pixels), 2835, 2835, 0, 0)
    write("alpha0.bmp", b"BM" + struct.pack("<IHHI", 54 + len(pixels), 0, 0, 54) + header + pixels)

    def targa(name, kind, bits, attributes, pixel):  # rows from the top (0x20)
        write(name, struct.pack("<BBBHHBHHHHBB", 0, 0, kind, 0, 0, 0, 0, 0, width, height, bits, attributes | 0x20)
              + pixel * (width * height))
    targa("alpha0.tga", 2, 32, 0, bytes([0, 128, 255, 0]))
    targa("gray-alpha.tga", 3, 16, 8, bytes([128, 64]))


# What OpenImageIO 3.2.3.0 refused or misread before our patches (D-173): an RLE8 BMP whose last row
# ends with its own end of line before the end of the bitmap; a 32-bit BMP with a BITMAPINFOHEADER
# and BI_BITFIELDS, its bytes R, G, B and an unused one at 64; a 24-bit BMP that suggests a palette
# of two colours; all three orange. padded.dpx: 8-bit RGB, 5 pixels wide, so every line of 15 bytes
# ends with one of padding, which the header does not declare; every pixel is 64, every padding byte
# 255, which must not be drawn.
def lines_and_masks():
    width, height = 6, 4

    def bmp(name, bits, compression, colours, extra, pixels):
        header = struct.pack("<IiiHHIIiiII", 40, width, height, 1, bits, compression, len(pixels), 2835, 2835,
                             colours, 0) + extra
        offset = 14 + len(header)
        write(name, b"BM" + struct.pack("<IHHI", offset + len(pixels), 0, 0, offset) + header + pixels)
    palette = bytes([255, 0, 0, 0]) + bytes([0, 128, 255, 0])  # blue, orange
    bmp("rle8.bmp", 8, 1, 2, palette, bytes([width, 1, 0, 0]) * height + bytes([0, 1]))
    bmp("masks32.bmp", 32, 3, 0, struct.pack("<III", 0x000000FF, 0x0000FF00, 0x00FF0000),
        bytes([255, 128, 0, 64]) * (width * height))
    bmp("palette24.bmp", 24, 0, 2, palette, (bytes([0, 128, 255]) * width + bytes(2)) * height)

    lines = (bytes([64] * 15) + b"\xff") * height
    element = struct.pack(">IIfIfBBBBHHIII", 0, 0, 0.0, 255, 1.0, 50, 0, 0, 8, 0, 0, 2048, 0, 0)  # RGB, 8 bits
    header = struct.pack(">4sI8sII", b"SDPX", 2048, b"V1.0", 2048 + len(lines), 1).ljust(768, b"\0")
    header += struct.pack(">HHII", 0, 1, 5, height) + element
    write("padded.dpx", header.ljust(2048, b"\xff") + lines)


# What the owner had corrected in D-175.
#
# FFmpeg writes "linear" (2) as the transfer characteristic of every DPX, whatever it holds
# (libavcodec's dpxenc.c), with its name as the creator: ffmpeg.dpx, 8-bit RGB, every pixel 128.
#
# TIFF in CIE L*a*b*, every pixel (60, -60, 40), outside sRGB: photometric interpretation 8, a* and b*
# signed (lab-cie8.tif, lab-cie16.tif), and 9, the ICC's, from 128 and from 32768, L* 100 at 65280
# (lab-icc8.tif, and lab-icc16a.tif with an alpha of a half, unassociated).
#
# Icons of several sizes, orange in the one to show and blue in the others: sizes.ico and sizes.cur,
# 16, 48 and 32 pixels wide at 32 bits, a 48 of 1 bit before them; sizes.icns, 16 and 32 before 128, all PNG;
# damaged.ico, whose largest, 256, is a PNG cut short: the first, orange, is shown.
def ffmpeg_lab_icons():
    width, height = 6, 4
    line = (bytes([128] * 3 * width)).ljust((3 * width + 3) // 4 * 4, b"\0")
    header = struct.pack(">4sI8sII", b"SDPX", 2048, b"V1.0", 2048 + len(line) * height, 1).ljust(160, b"\0")
    header = (header + b"Lavc62.11.100").ljust(768, b"\0") + struct.pack(">HHII", 0, 1, width, height)
    header += struct.pack(">IIfIfBBBBHHIII", 0, 0, 0.0, 255, 1.0, 50, 2, 2, 8, 0, 0, 2048, 0, 0)
    write("ffmpeg.dpx", header.ljust(2048, b"\xff") + line * height)

    def lab(name, bits, photometric, codes):
        samples = len(codes)
        data = struct.pack("<%d%s" % (samples, "B" if bits == 8 else "H"), *codes) * (width * height)
        tags = [(256, 3, [width]), (257, 3, [height]), (258, 3, [bits] * samples), (259, 3, [1]), (262, 3, [photometric]),
                (273, 4, [8]), (277, 3, [samples]), (278, 3, [height]), (279, 4, [len(data)]), (284, 3, [1])]
        if samples == 4:
            tags.append((338, 3, [2]))  # unassociated alpha
        directory, beyond = struct.pack("<H", len(tags)), b""
        after = 8 + len(data) + 2 + 12 * len(tags) + 4
        for tag, kind, values in tags:
            value = struct.pack("<%d%s" % (len(values), "H" if kind == 3 else "I"), *values)
            if len(value) > 4:
                value, beyond = struct.pack("<I", after + len(beyond)), beyond + value
            directory += struct.pack("<HHI", tag, kind, len(values)) + value.ljust(4, b"\0")
        write(name, struct.pack("<2sHI", b"II", 42, 8 + len(data)) + data + directory + bytes(4) + beyond)
    lab("lab-cie8.tif", 8, 8, [153, 256 - 60, 40])
    lab("lab-icc8.tif", 8, 9, [153, 128 - 60, 128 + 40])
    lab("lab-cie16.tif", 16, 8, [39321, 65536 - 60 * 256, 40 * 256])
    lab("lab-icc16a.tif", 16, 9, [39168, 32768 - 60 * 256, 32768 + 40 * 256, 32768])

    orange, blue = (255, 128, 0), (0, 0, 255)

    def png(side, rgb):
        def chunk(kind, body):
            return struct.pack(">I", len(body)) + kind + body + struct.pack(">I", zlib.crc32(kind + body))
        rows = (b"\0" + bytes(rgb + (255,)) * side) * side
        return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", side, side, 8, 6, 0, 0, 0))
                + chunk(b"IDAT", zlib.compress(rows, 9)) + chunk(b"IEND", b""))

    def dib(side, rgb, bits=32):
        mask = bytes((side + 31) // 32 * 4) * side
        if bits == 32:
            palette, pixels = b"", bytes(rgb[::-1] + (255,)) * (side * side)
        else:  # one bit: every pixel the palette's second colour
            palette, pixels = bytes(4) + bytes(rgb[::-1] + (0,)), b"\xff" * len(mask)
        return struct.pack("<IiiHHIIiiII", 40, side, 2 * side, 1, bits, 0, len(pixels), 0, 0, len(palette) // 4, 0) + palette + pixels + mask

    def icon(name, kind, images):  # 1: an icon, its planes and bits; 2: a cursor, its hotspot
        entries, data = struct.pack("<HHH", 0, kind, len(images)), b""
        for side, bits, image in images:
            entries += struct.pack("<BBBBHHII", side & 255, side & 255, 2 if bits == 1 else 0, 0, 1, bits if kind == 1 else 1,
                                   len(image), 6 + 16 * len(images) + len(data))
            data += image
        write(name, entries + data)
    for name, kind in (("sizes.ico", 1), ("sizes.cur", 2)):
        icon(name, kind, [(48, 1, dib(48, blue, 1)), (16, 32, dib(16, blue)), (48, 32, dib(48, orange)), (32, 32, dib(32, blue))])
    icon("damaged.ico", 1, [(16, 32, dib(16, orange)), (256, 32, png(256, blue)[:80]), (32, 32, dib(32, blue))])
    entries = b"".join(kind + struct.pack(">I", 8 + len(image)) + image for kind, image in
                       ((b"icp4", png(16, blue)), (b"ic11", png(32, blue)), (b"ic07", png(128, orange))))
    write("sizes.icns", b"icns" + struct.pack(">I", 8 + len(entries)) + entries)


def svg():
    orange = (b'<svg xmlns="http://www.w3.org/2000/svg" width="6" height="4">'
              b'<rect width="6" height="4" fill="#ff8000"/></svg>\n')
    write("orange.svg", orange)
    # The same as svgz: gzip with no name and no time, so the file is the same at every run.
    write("orange.svgz", gzip.compress(orange, compresslevel=9, mtime=0))
    # Text, drawn with the system's fonts (D-90): a full block (U+2588) large enough to cover the
    # first pixel, in whichever font has it (the renderer falls back to any font that does).
    write("text.svg", '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64">'
                      '<text x="-20" y="80" font-family="monospace" font-size="160" fill="#ffffff">\u2588</text>'
                      '</svg>\n'.encode())


for make in (xcf, dicom, tim, cut, macpaint, pix, softimage, cursor, fits, ppm, png_gamma, bmp_bitfields, fourth_byte,
             lines_and_masks, ffmpeg_lab_icons, svg):
    make()
