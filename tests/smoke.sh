#!/usr/bin/env bash
# Headless smoke test of the decode + colour pipeline: `ImageViewer --info`.
# `--info` runs on a QCoreApplication (no platform plugin), so this also works on
# packaged binaries on machines without a display.
# Usage: tests/smoke.sh <path-to-ImageViewer-executable>
set -euo pipefail
# Windows: a GUI program without a console sends its log to the debugger, not to stderr.
export QT_FORCE_STDERR_LOGGING=1

exe="$1"
data="$(cd "$(dirname "$0")/data" && pwd)"
failures=0

# The formats this build reads, by decoder: a record in every CI log, and a check that the
# option works on the packaged binary.
"$exe" --formats | sed 's/^/     /'

check() { # file, extended regex expected in the --info output, description
    local out
    out="$("$exe" --info "$data/$1" 2>/dev/null || true)"
    if grep -Eq "$2" <<<"$out"; then
        echo "ok   $1: $3"
    else
        echo "FAIL $1: $3 (expected /$2/)"
        echo "$out" | sed 's/^/     /'
        failures=$((failures + 1))
    fi
}

# Display P3 red must survive as an out-of-gamut scRGB value (unbounded ICC transform).
check p3red16.png 'colour: +ICC: Display P3' "embedded ICC profile recognised"
check p3red16.png 'pixel\[0,0\]: +1\.22[0-9]* -0\.04[0-9]* -0\.019' "P3 red -> scRGB (1.225, -0.042, -0.020)"
# An RGB profile with a LUT (A2B0, A2B1: sRGB) beside a matrix whose red and green colorants are
# swapped, as DisplayCAL's "swapped matrix" profiles: the LUT decides (ICC.1, D-23), so the orange
# (255, 128, 0) stays orange (1, 0.2158, 0); read through the matrix it was green.
check lut-matrix.png 'pixel\[0,0\]: +1 0\.215[89][0-9]* -?[0-9.e-]+ a=1' "an ICC LUT takes precedence over the matrix beside it"
# CMYK with a CMYK profile (D-100): cyan ink (100, 0, 0, 0) through the profile is sRGB (0, 153, 224),
# linear (0, 0.3185, 0.7454) (the profile's 5-point grid interpolated, as LittleCMS does); by the
# textbook formula it was (0, 1, 1). The same ink in a JPEG (libjpeg-turbo, Adobe's inverted
# ink), a TIFF and a Photoshop file (OpenImageIO's raw ink).
for f in cmyk-icc.jpg cmyk-icc.tif cmyk-icc.psd; do
    check "$f" 'colour: +ICC: Test CMYK ink model' "CMYK profile recognised"
    check "$f" 'pixel\[0,0\]: +(-?[0-9.]+e-0[5-9]|0) 0\.31[5-9][0-9]* 0\.7[45][0-9]* a=1' "CMYK ink converted through its profile"
done
check cmyk-icc.jpg 'codec: +libjpeg-turbo \(CMYK\)' "a CMYK JPEG's ink read by libjpeg-turbo"
check cmyk-noicc.jpg 'colour: +CMYK, converted without color management' "CMYK without a profile said as such"

# A gallery thumbnail as the gallery decodes it (--thumbnail): an SVG drawn at the side asked for.
thumbnail="$("$exe" --info --thumbnail 228 "$data/orange.svg" 2>/dev/null || true)"
if grep -Eq 'size: +228x' <<<"$thumbnail"; then
    echo "ok   orange.svg: a 228-pixel thumbnail drawn at that side"
elif "$exe" --formats | grep -Eq '^svg \| .* \| no \|'; then
    echo "skip orange.svg thumbnail: this build has no SVG renderer"
else
    echo "FAIL orange.svg: a 228-pixel thumbnail drawn at that side"
    echo "$thumbnail" | sed 's/^/     /'
    failures=$((failures + 1))
fi

# A JPEG's thumbnail is read reduced (D-111). reduced.jpg is 960 x 720 with a quadrant each of red,
# green, blue (bottom left) and yellow, and EXIF orientation 6: read at half its size (480 x 360, the
# smallest of libjpeg's scales that leaves twice the side asked for), reduced by 3 in linear light and
# turned, it is 120 x 160 with the blue quadrant top left; read whole it was reduced by 5, to
# 144 x 192. Its colour is described as the image's own.
thumbnail="$("$exe" --info --thumbnail 228 "$data/reduced.jpg" 2>/dev/null || true)"
whole="$("$exe" --info "$data/reduced.jpg" 2>/dev/null || true)"
if grep -Eq 'size: +120x160' <<<"$thumbnail" && grep -Eq 'orientation: +6' <<<"$thumbnail" \
    && grep -Eq 'pixel\[0,0\]: +0\.01[0-9]* 0\.01[0-9]* 0\.7[89][0-9]* a=1' <<<"$thumbnail" \
    && grep -Eq 'size: +720x960' <<<"$whole" \
    && [ "$(grep -E '^colour:' <<<"$thumbnail")" = "$(grep -E '^colour:' <<<"$whole")" ]; then
    echo "ok   reduced.jpg: a JPEG's thumbnail read at half its size, the whole image, turned and described as the image is"
else
    echo "FAIL reduced.jpg: a JPEG's thumbnail read at half its size, the whole image, turned and described as the image is"
    echo "$thumbnail" | sed 's/^/     /'
    failures=$((failures + 1))
fi

# Every other thumbnail (D-176) is the image reduced, read in strips or tiles where the format allows it and
# reduced before its colour is converted. Its description is the image's, and its first pixel that of the
# image's first box. Outside CI, an older OpenImageIO names sRGB otherwise and opens no TIFF in CIE L*a*b*.
check_thumbnail() { # file, side, extended regex expected in the --info output, description
    local out whole
    out="$("$exe" --info --thumbnail "$2" "$data/$1" 2>/dev/null | sed 's/srgb_rec709_scene/sRGB/' || true)"
    whole="$("$exe" --info "$data/$1" 2>/dev/null | sed 's/srgb_rec709_scene/sRGB/' || true)"
    if [ -z "${CI:-}" ] && ! grep -q "^size:" <<<"$whole"; then
        echo "skip $1 thumbnail: this build does not open the image"
        return
    fi
    if grep -Eq "$3" <<<"$out" \
        && [ "$(grep -E '^(source|orientation|colour):' <<<"$out")" = "$(grep -E '^(source|orientation|colour):' <<<"$whole")" ]; then
        echo "ok   $1: $4"
    else
        echo "FAIL $1: $4 (expected /$3/, described as the image is)"
        echo "$out" | sed 's/^/     /'
        failures=$((failures + 1))
    fi
}
# reduced.jp2 has reduced.jpg's quadrants, not turned (red top left), and six resolutions: read at half its size,
# which leaves four times the side asked for, by OpenJPEG itself.
if grep -Eq 'codec: +OpenImageIO/' <<<"$("$exe" --info --thumbnail 120 "$data/reduced.jp2" 2>/dev/null)" && [ -z "${CI:-}" ]; then
    echo "skip reduced.jp2 thumbnail: this build has no OpenJPEG of its own"
else
    check_thumbnail reduced.jp2 120 'codec: +OpenJPEG$' "a JPEG 2000 thumbnail read at a smaller resolution"
fi
check_thumbnail reduced.jp2 120 'size: +120x90$' "a JPEG 2000 thumbnail's size"
check_thumbnail reduced.jp2 120 'pixel\[0,0\]: +0\.7[12][0-9]* 0\.01[0-9]* 0\.01[0-9]* a=1' "a JPEG 2000 thumbnail's colour"
# grid.avif: 3 x 2 tiles of 64 x 64 for 180 x 120 pixels, 10 bits with alpha, turned by its "irot" (made with
# libheif): the fourth tile, yellow, comes first, cut on its left.
if grep -Eq 'codec: +OpenImageIO/' <<<"$("$exe" --info --thumbnail 60 "$data/grid.avif" 2>/dev/null)" && [ -z "${CI:-}" ]; then
    echo "skip grid.avif thumbnail: this build's libheif does not hand over tiles"
else
    check_thumbnail grid.avif 60 'codec: +libheif \(tiles\)' "an AVIF grid's thumbnail read tile by tile"
fi
check_thumbnail grid.avif 60 'size: +40x60$' "an AVIF grid's thumbnail, turned"
check_thumbnail grid.avif 60 'pixel\[0,0\]: +0\.8[45][0-9]* 0\.[67][0-9]* 0\.01[0-9]* a=0\.3[34]' "an AVIF grid's thumbnail: its first tile"
check_thumbnail p3red.webp 2 'pixel\[0,0\]: +1\.22[0-9]* -0\.04[0-9]* -0\.019' "a WebP thumbnail through its ICC profile"
check_thumbnail p3red16.png 1 'pixel\[0,0\]: +1\.22[0-9]* -0\.04[0-9]* -0\.019' "a 16-bit PNG's thumbnail through its ICC profile"
for f in rgb16.tif lab-icc8.tif cmyk-icc.tif cmyk-icc.psd hdr4.exr orange.hdr orange.dpx padded.dpx orange.bmp orange.tga alpha8.png gray16.dcm \
         orange.sgi palette.gif gradient.jxl pq-ramp.avif orange.pic orange.ico; do
    check_thumbnail "$f" 2 'size: +(1x[12]|2x1|2x2)$' "a thumbnail described as the image is"
done

# Camera RAW (LibRaw through OpenImageIO), when a sample is given: none is small enough, and free
# enough, to keep here (docs/PLAN.md section 14). CI fetches one at a pinned commit, checked by its
# SHA-256 (build.yml). Developed in full for the viewer; its embedded preview for a thumbnail
# (the owner, D-100), where this build's OpenImageIO extracts it (3.x; 2.4 develops it).
if [ -n "${IMAGEVIEWER_RAW_SAMPLE:-}" ]; then
    raw="$("$exe" --info "$IMAGEVIEWER_RAW_SAMPLE" 2>/dev/null || true)"
    preview="$("$exe" --info --thumbnail 228 "$IMAGEVIEWER_RAW_SAMPLE" 2>/dev/null || true)"
    if grep -Eq 'codec: +OpenImageIO/raw$' <<<"$raw" && grep -Eq "size: +${IMAGEVIEWER_RAW_SIZE:-[0-9]+x[0-9]+}\$" <<<"$raw"; then
        echo "ok   camera RAW sample: developed by LibRaw"
    else
        echo "FAIL camera RAW sample: developed by LibRaw"
        echo "$raw" | sed 's/^/     /'
        failures=$((failures + 1))
    fi
    # The preview turned as the developed image is (an upright photo: the camera stores both as
    # the sensor lies, and LibRaw turns the developed one).
    upright() { sed -nE 's/^size: +([0-9]+)x([0-9]+)$/\1 \2/p' <<<"$1" | awk '{ print ($1 < $2) ? "upright" : "lying" }'; }
    if grep -Eq 'codec: +OpenImageIO/raw \(embedded preview\)' <<<"$preview" && grep -Eq 'size: +(2[01][0-9]|22[0-8])x[0-9]+|size: +[0-9]+x(2[01][0-9]|22[0-8])$' <<<"$preview" \
        && [ "$(upright "$preview")" = "$(upright "$raw")" ]; then
        echo "ok   camera RAW sample: a thumbnail from the embedded preview, turned as the image is"
    elif [ -z "${CI:-}" ] && grep -Eq 'codec: +OpenImageIO/raw$' <<<"$preview"; then
        echo "skip camera RAW preview: this build's OpenImageIO does not extract it (the thumbnail is developed)"
    else
        echo "FAIL camera RAW sample: a thumbnail from the embedded preview, turned as the image is"
        echo "$preview" | sed 's/^/     /'
        failures=$((failures + 1))
    fi
fi

# Linear EXR above SDR white: the file stores premultiplied (4,4,4,0.5), i.e. colour 8 at alpha 0.5.
# The peak that drives tone mapping is what can reach the screen: 8 at alpha 0.5 over a
# background of at most SDR white is 0.5·8 + 0.5 = 4.5 (it was the straight 8 before 0.3).
check hdr4.exr 'max: +4\.5x SDR white' "EXR peak as seen over the background"
check hdr4.exr 'pixel\[0,0\]: +8 8 8 a=0\.5' "EXR premultiplied alpha read as such"
# PNG alpha is straight: every pixel (200,100,50,128) -> sRGB-decoded colour, alpha 128/255.
check alpha8.png 'pixel\[0,0\]: +0\.577[0-9]* 0\.127[0-9]* 0\.031[0-9]* a=0\.50' "PNG straight alpha kept straight"
# The same pixel from BMP and SGI (Pillow 12.3): their readers keep straight alpha without
# saying so, which must not be read as premultiplied (it was, up to 0.3-dev: 1 0.572 0.126).
for f in alpha8.bmp alpha8.sgi; do
    check "$f" 'pixel\[0,0\]: +0\.577[0-9]* 0\.127[0-9]* 0\.031[0-9]* a=0\.50' "straight alpha kept straight"
done
# A fourth byte the file does not use as alpha, zero throughout, is no alpha: the image was shown wholly
# transparent up to 1.5 (D-173). A gray Targa's attribute byte is its alpha; it was dropped.
check alpha0.bmp 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "32-bit BMP whose unused byte is zero is opaque"
check alpha0.tga 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "32-bit Targa without attribute bits, zero there, is opaque"
check gray-alpha.tga 'pixel\[0,0\]: +0\.215[89][0-9]* 0\.215[89][0-9]* 0\.215[89][0-9]* a=0\.25' "gray Targa with its alpha"
# A 32-bit BMP with BI_BITFIELDS in a V5 header is read through its masks (OpenImageIO 3.2.3.0,
# #5650; tests/longtail_data.py): the same pixel as alpha8.bmp stored in R, G, B, A byte order, and
# orange with a zero fourth byte and no alpha mask, which is opaque. CI pins that OpenImageIO; the
# distributions' older ones read B, G, R, A bytes whatever the masks say.
if [ -n "${CI:-}" ]; then
    check bitfields32.bmp 'pixel\[0,0\]: +0\.577[0-9]* 0\.127[0-9]* 0\.031[0-9]* a=0\.50' "32-bit BITFIELDS read through its masks"
    check bitfields32-x.bmp 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "32-bit BITFIELDS without an alpha mask is opaque"
    # Our patches of it (D-173; tests/longtail_data.py): RLE whose last row has an end of line of its own,
    # masks after a BITMAPINFOHEADER, a palette suggested at 24 bits, and DPX lines padded to 32 bits,
    # whose padding (white here) was drawn as pixels, slanting the picture.
    for f in rle8.bmp masks32.bmp palette24.bmp; do
        check "$f" 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "BMP that OpenImageIO refused or misread"
    done
    check padded.dpx '^max: +0\.0512[0-9]*x' "DPX lines padded to 32 bits without the header saying so"
    # TIFF in CIE L*a*b* (D-175; tests/longtail_data.py), (60, -60, 40) in its four encodings, converted by
    # us: linear scRGB (-0.0298, 0.3968, 0.0556). Libtiff's RGB showed white yellowish, and 16 bits, an
    # alpha and the ICC's encoding did not open. An older OpenImageIO does not give the samples themselves.
    for f in lab-cie8.tif lab-icc8.tif lab-cie16.tif lab-icc16a.tif; do
        check "$f" 'colour: +CIE L\*a\*b\* \(D50\)$' "recognised as Lab"
        check "$f" 'pixel\[0,0\]: +-0\.029[0-9]* 0\.39[67][0-9]* 0\.055[0-9]* a=(1|0\.5[0-9]*)$' "Lab colour"
    done
else
    echo "skip bitfields32.bmp, rle8.bmp, masks32.bmp, palette24.bmp, padded.dpx and lab-*.tif: read by the OpenImageIO CI pins and patches"
fi
# FFmpeg declares linear light in every DPX it writes (D-175): 128 is sRGB's, 0.2158, not 0.502.
check ffmpeg.dpx 'pixel\[0,0\]: +0\.215[89][0-9]* 0\.215[89][0-9]* 0\.215[89][0-9]* a=1' "a DPX of FFmpeg's is not linear"
# An icon opens on its largest image, of two as large the one of the most bits (D-175): orange, the
# others blue; damaged.ico's largest is cut short, and its first is shown.
for f in "sizes.ico 48x48" "damaged.ico 16x16" "sizes.cur 48x48" "sizes.icns 128x128"; do
    name="${f% *}"
    if "$exe" --formats 2>/dev/null | grep -q "^ *${name#*.} | .* | yes | "; then
        check "$name" "size: +${f#* }\$" "the largest image that can be read"
        check "$name" 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "its colour"
    fi
done
# A palette GIF whose colour 0 is transparent (OpenImageIO gives the alpha channel index as 4
# of 4; it was dropped up to 0.3-dev).
check transparent.gif 'pixel\[0,0\]: +0 0 0 a=0$' "GIF transparency kept"
# EXIF orientation 6 rotates 300x200 into 200x300 exactly once.
check orient6.jpg 'size: +200x300' "EXIF orientation 6 applied once"
# An orientation outside 1 to 8 (a 6x4 JPEG whose EXIF says 9, written with Pillow): nothing is
# turned, and nothing is said to have been (the information panel's "EXIF 9, applied").
check orient9.jpg 'size: +6x4' "an EXIF orientation outside 1 to 8 turns nothing"
check orient9.jpg 'orientation: +1$' "an EXIF orientation outside 1 to 8 is not reported as applied"

# EXIF shooting data for the information panel (D-34); the model holds a tab and a BEL
# character, which must not reach the panel. Made with Pillow 12.3.
check camera.jpg 'camera: +Cristallumnis \| Cristallumnis Test Camera X1 \| 50mm F1\.8 \| 1/250 s \| f/2\.8 \| ISO 400 \| 50 mm \| 2026-10-07T12:34:56$' "EXIF camera data read and cleaned"
# camera.jpg recompressed losslessly by cjxl 0.7: the EXIF is a Brotli-compressed box (brob).
check camera.jxl 'camera: +Cristallumnis \| Cristallumnis Test Camera X1 \| 50mm F1\.8 \| 1/250 s \| f/2\.8 \| ISO 400 \| 50 mm \| 2026-10-07T12:34:56$' "JPEG XL EXIF box (compressed)"

check rows2.pfm 'colour: +linear' "PFM read as linear (OIIO labels it Rec709)"
check rows2.pfm 'pixel\[0,0\]: +0\.25 0\.5 1 a=1' "PFM rows stored bottom to top are flipped"
# PNG gAMA without sRGB: the exact exponent, (128/255)^(1/0.45) and (128/255)^0.5.
check gamma-2.22.png 'pixel\[0,0\]: +0\.216[0-9]* 0\.216[0-9]* 0\.216[0-9]* a=1' "PNG gAMA 45000: exact exponent 2.222"
check gamma-0.5.png 'pixel\[0,0\]: +0\.708[0-9]* 0\.708[0-9]* 0\.708[0-9]* a=1' "PNG gAMA 200000: exponent 0.5"
check orange.ppm 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "8-bit PPM read as sRGB, not Rec709 (D-54)"

# Codecs enabled in the vcpkg build (vcpkg.json). Pixel (0,0) is sRGB (255,128,0) -> linear (1, 0.2158, 0).
# Made with Pillow 12.3 (WebP, GIF, JPEG 2000, AVIF) and oiiotool 2.4 (TIFF).
check lossless.webp 'size: +6x4' "WebP dimensions"
check lossless.webp 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "WebP lossless pixel exact"
check palette.gif 'size: +5x3' "GIF dimensions"
check palette.gif 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "GIF palette colour exact"
check lossless.jp2 'size: +7x5' "JPEG 2000 dimensions"
check lossless.jp2 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "JPEG 2000 lossless pixel exact"
# HTJ2K (JPEG 2000 Part 15), lossless, made with OpenJPH 0.32.0's ojph_compress: precincts of 2x2
# give code-blocks one row high, the case of our OpenJPH patch (D-73). OpenImageIO decodes it with
# OpenJPH in the CI builds, with OpenJPEG where it has no OpenJPH.
check htj2k.jph 'size: +7x5' "HTJ2K dimensions"
check htj2k.jph 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "HTJ2K lossless pixel exact"
check flat.avif 'size: +8x6' "AVIF dimensions"
check flat.avif 'pixel\[0,0\]: +(1|0\.9[89][0-9]*) 0\.2[12][0-9]* ' "AVIF pixel within 1-2 codes (lossy, 4:4:4)"
# AVIF to the last bit, on every system (D-178): each exact-*.avif, encoded by libaom, and the PNG (APNG for
# the sequence) of the pixels libaom, AV1's reference decoder, gives for it, through the same libheif and
# OpenImageIO. Both are converted by the same code here, so their pixels are the same only if the decoder's
# are. 160 x 96: ramps, texture, hard edges and noise; 8, 10 and 12 bits, 4:2:0, 4:2:2, 4:4:4 and grey, film
# grain, lossless, and five frames that move.
same_pixels() { # file, its reference, description
    local a b
    a="$("$exe" --info "$data/$1" 2>/dev/null | grep '^pixels:' || true)"
    b="$("$exe" --info "$data/$2" 2>/dev/null | grep '^pixels:' || true)"
    if [ -n "$a" ] && [ "$a" = "$b" ]; then
        echo "ok   $1: $3"
    else
        echo "FAIL $1: $3 (${a:-not decoded}, the reference ${b:-not decoded})"
        failures=$((failures + 1))
    fi
}
if [ -z "${CI:-}" ] && ! "$exe" --info "$data/exact-420-10-grain.avif" 2>/dev/null | grep -Eq 'source: +3 ch, 10 bits'; then
    echo "skip exact-*.avif: this build's OpenImageIO reads AVIF at 8 bits"
else
    for f in 420-8 420-10-grain 420-12 422-10 444-8 444-12-lossless gray-10; do
        same_pixels "exact-$f.avif" "exact-$f.png" "every pixel as AV1's reference decoder gives it"
    done
fi
# 16-bit TIFF: G = 33024/65535 lies between two 8-bit codes, so only a 16-bit decode gives 0.2177.
check rgb16.tif 'source: +3 ch, 16 bits' "TIFF read at 16 bits"
check rgb16.tif 'pixel\[0,0\]: +1 0\.217[5-8][0-9]* 0 a=1' "TIFF 16-bit value not quantised to 8 bits"

# Decoders used directly (D-38). JPEG XL made with cjxl 0.7 from 16-bit PNGs: pixel (0,0) is
# sRGB (16384, 32768, 49152)/65535, a value only a 16-bit decode reproduces; pq.jxl is
# BT.2020/PQ at code 0.7518 everywhere, i.e. 1000 nits. The WebP carries the Display P3 ICC
# profile of p3red16.png (cwebp -metadata icc), which OpenImageIO's reader ignored.
check gradient.jxl 'codec: +libjxl' "JPEG XL read by libjxl"
check gradient.jxl 'source: +3 ch, 16 bits' "JPEG XL at 16 bits"
check gradient.jxl 'pixel\[0,0\]: +0\.0508[0-9]* 0\.21398[0-9]* 0\.52246[0-9]* a=1' "JPEG XL 16-bit sRGB value exact"
check pq.jxl 'colour: +JPEG XL: BT\.2020, PQ.*\[HDR\]' "JPEG XL colour encoding (BT.2020, PQ)"
check pq.jxl 'max: +4\.92[0-9]*x SDR white \(99[89]\.[0-9]* nits\)' "JPEG XL PQ 1000 nits"
check p3red.webp 'colour: +ICC: Display P3' "WebP ICC profile read"
check p3red.webp 'pixel\[0,0\]: +1\.22[0-9]* -0\.04[0-9]* -0\.019' "WebP P3 red -> scRGB"

# Animation (E6): three 8x6 frames, red, green and blue, shown 100, 200 and 300 ms, looping
# forever (Pillow 12.3; the JPEG XL with cjxl 0.7 from the GIF). blend.png composites a
# half-transparent green over red (APNG blend OVER): sRGB (127, 128, 0) -> linear (0.212, 0.216, 0).
for f in anim.gif anim.webp anim.jxl anim.png; do
    check "$f" 'frames: +3, loops 0, ms 100 200 300$' "animation: 3 frames and their durations"
    check "$f" 'frame px: +1\.000 0\.000 0\.000 \| 0\.000 1\.000 0\.000 \| 0\.000 0\.000 1\.000$' "animation: every frame's colour"
done
# APNG (0.5 review): a first frame smaller than the canvas after a default image left out of the
# animation (legal), and a 70 KB XMP chunk before acTL, past the 64 KiB detection reads. A header
# of 4294967295 x 4294967295 (D-81): its pixel count overflowed 64 bits and passed every limit, and
# the first frame, at row 100000, was written far outside a 4-byte canvas (a crash). Frames without
# alpha (RGB) where the canvas is transparent black, outside a smaller first frame or cleared by a
# dispose operation: that black is transparent, not opaque (the review before 1.5).
apngs="$(mktemp -d)"
python3 - "$data/anim.png" "$apngs" <<'PY'
import struct, sys, zlib
def chunk(t, d): return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
def raw(w, h, rgba): return zlib.compress(b''.join(b'\x00' + bytes(rgba) * w for _ in range(h)))
seq = [0]
def frame(w, h, x, y, rgba, dispose=0):
    fc = chunk(b'fcTL', struct.pack('>IIIIIHHBB', seq[0], w, h, x, y, 1, 10, dispose, 0))
    fd = chunk(b'fdAT', struct.pack('>I', seq[0] + 1) + raw(w, h, rgba)); seq[0] += 2
    return fc + fd
png = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', 4, 4, 8, 6, 0, 0, 0)) + chunk(b'acTL', struct.pack('>II', 2, 0))
png += chunk(b'IDAT', raw(4, 4, (0, 0, 255, 255))) + frame(2, 2, 1, 1, (255, 0, 0, 255)) + frame(4, 4, 0, 0, (0, 255, 0, 255))
open(sys.argv[2] + '/subrect.png', 'wb').write(png + chunk(b'IEND', b''))
src = open(sys.argv[1], 'rb').read()
open(sys.argv[2] + '/xmp70k.png', 'wb').write(src[:33] + chunk(b'iTXt', b'XML:com.adobe.xmp\0\0\0\0\0' + b' ' * 70000) + src[33:])
seq[0] = 0
png = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', 0xffffffff, 0xffffffff, 8, 6, 0, 0, 0)) + chunk(b'acTL', struct.pack('>II', 2, 0))
png += chunk(b'IDAT', raw(1, 1, (0, 0, 255, 255))) + frame(1, 1, 0, 100000, (255, 0, 0, 255)) + frame(1, 1, 0, 0, (0, 255, 0, 255))
open(sys.argv[2] + '/overflow.png', 'wb').write(png + chunk(b'IEND', b''))
seq[0] = 0
rgb = chunk(b'IHDR', struct.pack('>IIBBBBB', 4, 4, 8, 2, 0, 0, 0)) + chunk(b'acTL', struct.pack('>II', 2, 0))
png = b'\x89PNG\r\n\x1a\n' + rgb + chunk(b'IDAT', raw(4, 4, (0, 0, 255))) + frame(2, 2, 1, 1, (255, 0, 0))
open(sys.argv[2] + '/rgbsubrect.png', 'wb').write(png + frame(4, 4, 0, 0, (0, 255, 0)) + chunk(b'IEND', b''))
seq[0] = 0
first = chunk(b'fcTL', struct.pack('>IIIIIHHBB', 0, 4, 4, 0, 0, 1, 10, 1, 0)) # APNG_DISPOSE_OP_BACKGROUND
seq[0] = 1
png = b'\x89PNG\r\n\x1a\n' + rgb + first + chunk(b'IDAT', raw(4, 4, (0, 255, 0))) + frame(2, 2, 1, 1, (255, 0, 0))
open(sys.argv[2] + '/rgbdispose.png', 'wb').write(png + chunk(b'IEND', b''))
PY
while read -r name count; do
    if "$exe" --info "$apngs/$name" 2>/dev/null | grep -Eq "^frames: +$count,"; then
        echo "ok   $name: played as an APNG ($count frames)"
    else
        echo "FAIL $name: not played as an APNG"
        failures=$((failures + 1))
    fi
done <<'CASES'
subrect.png 2
xmp70k.png 3
CASES
apng_check() { # file in $apngs, extended regex expected in the --info output, description
    local out
    out="$("$exe" --info "$apngs/$1" 2>/dev/null || true)"
    if grep -Eq "$2" <<<"$out"; then
        echo "ok   $1: $3"
    else
        echo "FAIL $1: $3 (expected /$2/)"
        echo "$out" | sed 's/^/     /'
        failures=$((failures + 1))
    fi
}
apng_check rgbsubrect.png '^frame px: +0\.000 0\.000 0\.000 a=0\.000 \| 0\.000 1\.000 0\.000$' \
    "RGB frames: transparent outside a smaller first frame"
apng_check rgbsubrect.png '^source: +3 ch, 8 bits, alpha$' "RGB frames: the canvas takes an alpha channel"
apng_check rgbdispose.png '^frame px: +0\.000 1\.000 0\.000 \| 0\.000 0\.000 0\.000 a=0\.000$' \
    "RGB frames: a region cleared by its dispose operation is transparent"
code=0
"$exe" --info "$apngs/overflow.png" >"$apngs/overflow.out" 2>/dev/null || code=$?
if [ "$code" = 1 ] && grep -q 'invalid dimensions (4294967295' "$apngs/overflow.out"; then
    echo "ok   overflow.png: an APNG of 4294967295 × 4294967295 is refused"
else
    echo "FAIL overflow.png: exit $code, expected 1 with \"invalid dimensions\""
    failures=$((failures + 1))
fi
rm -rf "$apngs"
# AVIF image sequences (libheif 1.23 track API; CI requires it, local builds against an older
# distribution libheif skip these): the same three frames, Pillow 12.3 at quality 100, which
# is still lossy (blue comes back as 0.99).
if "$exe" --formats 2>/dev/null | grep -Eq '^avifs \| .* \| yes \|'; then
    check anim.avif 'codec: +libheif \(sequence\)' "AVIF sequence read by libheif"
    check anim.avif 'frames: +3, loops 0, ms 100 200 300$' "AVIF sequence: frames and durations"
    check anim.avif 'frame px: +(1\.000|0\.99[0-9]) 0\.00[0-9] 0\.00[0-9] \| 0\.00[0-9] (1\.000|0\.99[0-9]) 0\.00[0-9] \| 0\.00[0-9] 0\.00[0-9] (1\.000|0\.99[0-9])$' "AVIF sequence: every frame's colour"
    check anim-narrow.avif 'frame px: +1\.000 0\.2[12][0-9] 0\.000 \| 0\.000 1\.000 0\.000$' "AVIF sequence in narrow range expanded once"
    same_pixels exact-seq-8.avif exact-seq-8.png "every pixel of every frame as AV1's reference decoder gives it"
else
    echo "skip anim.avif: this build reads no AVIF sequences (libheif older than 1.23)"
fi
# Narrow-range AVIF (nclx full_range_flag 0): libheif hands over full-range RGB, which must
# not be expanded a second time (OpenImageIO 3 passes the flag on as CICP).
# Colour stored premultiplied, (128, 64, 0) at alpha 128 (libheif, lossless): shown once divided.
check premultiplied.avif 'pixel\[0,0\]: +1 0\.21[0-9]* 0 a=0\.50' "AVIF premultiplied alpha divided once"
# The colour of AVIF stills comes from libheif: OpenImageIO reads no ICC profile from them, and
# no nclx box when an ICC profile is there too (both written by libavif).
check p3icc.avif 'colour: +ICC: Display P3' "AVIF ICC profile read"
check p3icc.avif 'pixel\[0,0\]: +1\.22[0-9]* -0\.04[0-9]* -0\.019' "AVIF P3 red -> scRGB (1.225, -0.042, -0.019)"
check pq-icc.avif 'colour: +CICP 9/16/6/1 ' "AVIF with nclx and ICC: CICP first (D-22)"
check narrow.avif 'pixel\[0,0\]: +(1|0\.9[89][0-9]*) 0\.2[12][0-9]* ' "AVIF narrow range expanded once"
# Gain maps (D-183), one file of each kind of metadata, made by tests/gainmap_corpus.py, whose calculation gives
# the brightest component and the first pixel of the other version; tests/gainmap_test.py goes over every pixel.
gain_map() { # file, kind, its largest gain and the two headrooms, the other version's numbers
    check "$1" "gain map: +$2, up to $3 stops, headroom $4 to $5\$" "$2 gain map read"
    check "$1" "alternate: +max $6, pixel\\[0,0\\] $7 a=1," "its other version calculated"
}
gain_map gainmap-adobe.jpg Adobe 2.400 0.000 2.000 '4\.05[0-9]*' '-0\.0038[89][0-9]* 0\.0070[0-9]* 0\.0163[0-9]*'
gain_map gainmap-iso.jpg 'ISO 21496-1' 2.400 0.250 2.000 '4\.05[0-9]*' '-0\.0038[89][0-9]* 0\.0070[0-9]* 0\.0163[0-9]*'
gain_map gainmap-apple.jpg Apple 2.167 0.000 2.167 '3\.55[0-9]*' '0 0 0'
gain_map gainmap-iso.jxl 'ISO 21496-1' 2.400 0.000 2.000 '4\.22[0-9]*' '-0\.0063[56][0-9]* 0\.0030[0-9]* 0\.022[45][0-9]*'
if [ -z "${CI:-}" ] && ! "$exe" --formats 2>/dev/null | grep -Eq '^avifs \| .* \| yes \|'; then
    echo "skip gainmap-*.avif: this build's libheif is older than 1.23"
else
    gain_map gainmap-iso.avif 'ISO 21496-1' 2.400 0.000 2.000 '5\.58[0-9]*' '-0\.092[67][0-9]* -0\.0081[0-9]* 2\.22[0-9]*'
    # The HDR version is the base: the other is for SDR displays.
    gain_map gainmap-hdr-base.avif 'ISO 21496-1' 3.000 2.600 0.000 '68\.98[0-9]*' '-3\.6[23][0-9]* -0\.413[0-9]* 55\.78[0-9]*'
fi
check blend.png 'frames: +3, loops 2, ms 50 60 70$' "APNG loop count"
# GIF loops as browsers play them: no NETSCAPE block once, a count N (repeats) N + 1 times.
check noloop.gif 'frames: +3, loops 1, ' "GIF without a loop count plays once"
check loop2.gif 'frames: +3, loops 3, ' "GIF loop count 2 plays 3 times"
# Frames drawn over the previous ones as browsers draw them (D-173): a transparent pixel
# leaves what is there (since 3.1.14 and 3.2.0.3 OpenImageIO made it a hole, in nearly every GIF an editor
# optimised), a frame disposed of clears its own rectangle only, or brings back what it covered, and the
# transparent colour may be an index past the palette's end (Pillow writes it for a frame of exactly 64 or
# 128 colours), at which OpenImageIO took the file for a still image, or refused it. 4x4 pixels: red, then
# others over it. Our patch of OpenImageIO (docs/PLAN.md section 15), which only CI builds.
gifs="$(mktemp -d)"
python3 - "$gifs" <<'PY'
import struct, sys
RED, GREEN, BLUE, HOLE = range(4)
PALETTE = bytes([255, 0, 0, 0, 255, 0, 0, 0, 255, 255, 255, 255])
def frame(rows, x=0, y=0, dispose=0, transparent=None, palette=b'', bits=2):
    pixels = [p for row in rows for p in row]
    clear, codes = 1 << bits, []
    for i, p in enumerate(pixels):  # LZW that never grows its codes: its table cleared every two pixels
        codes += [clear, p] if i % 2 == 0 else [p]
    value = length = 0
    for code in codes + [clear + 1]:
        value |= code << length
        length += bits + 1
    data = value.to_bytes((length + 7) // 8, 'little')
    control = struct.pack('<BBBBHBB', 0x21, 0xf9, 4, dispose << 2 | (transparent is not None), 10, transparent or 0, 0)
    flags = 0x80 | (len(palette) // 3).bit_length() - 2 if palette else 0
    return control + b',' + struct.pack('<HHHHB', x, y, len(rows[0]), len(rows), flags) + palette + bytes([bits, len(data)]) + data + b'\0'
def gif(name, *frames):
    loop = b'\x21\xff\x0bNETSCAPE2.0\x03\x01\0\0\0'
    head = b'GIF89a' + struct.pack('<HHBBB', 4, 4, 0xf1, 0, 0) + PALETTE + loop
    open(f'{sys.argv[1]}/{name}.gif', 'wb').write(head + b''.join(frames) + b';')
full = lambda c: [[c] * 4] * 4
corner = [[HOLE] * 4, [HOLE] * 4, [HOLE] * 4, [HOLE] * 3 + [BLUE]]
gif('hole', frame(full(RED)), frame(corner, transparent=HOLE), frame([[GREEN]]))
gif('background', frame(full(RED)), frame([[GREEN]], 3, 3, dispose=2), frame([[BLUE]], 2, 2), frame([[GREEN]], dispose=2),
    frame([[BLUE]], 2, 2))
gif('previous', frame(full(RED)), frame(full(GREEN), dispose=3), frame([[BLUE]], 3, 3))
past = [[4] * 4, [4] * 4, [4] * 4, [4] * 3 + [BLUE]]
gif('past-palette', frame(full(RED)), frame(past, transparent=4, palette=PALETTE, bits=3), frame([[GREEN]]))
gif('past-palette-first', frame(past, transparent=4, palette=PALETTE, bits=3), frame([[GREEN]]))
PY
while IFS=';' read -r name frames pixels what; do
    out="$("$exe" --info "$gifs/$name.gif" 2>/dev/null || true)"
    if grep -Eq "^frames: +$frames," <<<"$out" && grep -Eq "^frame px: +$pixels\$" <<<"$out"; then
        echo "ok   $name.gif: $what"
    elif [ -n "${CI:-}" ]; then
        echo "FAIL $name.gif: $what (expected $frames frames, /$pixels/)"
        echo "$out" | sed 's/^/     /'
        failures=$((failures + 1))
    else
        echo "skip $name.gif: $what (our patch of OpenImageIO, which CI builds)"
    fi
done <<'CASES'
hole;3;1\.000 0\.000 0\.000 \| 1\.000 0\.000 0\.000 \| 0\.000 1\.000 0\.000;a transparent pixel leaves the frame before
background;5;1\.000 0\.000 0\.000 \| 1\.000 0\.000 0\.000 \| 1\.000 0\.000 0\.000 \| 0\.000 1\.000 0\.000 \| 0\.000 0\.000 0\.000 a=0\.000;a frame disposed of clears its own rectangle, no more
previous;3;1\.000 0\.000 0\.000 \| 0\.000 1\.000 0\.000 \| 1\.000 0\.000 0\.000;a frame disposed of to what it covered
past-palette;3;1\.000 0\.000 0\.000 \| 1\.000 0\.000 0\.000 \| 0\.000 1\.000 0\.000;a transparent colour past the palette's end
past-palette-first;2;0\.000 0\.000 0\.000 a=0\.000 \| 0\.000 1\.000 0\.000;the same in the first frame
CASES
rm -rf "$gifs"
check blend.png 'frame px: +1\.000 0\.000 0\.000 \| 0\.212 0\.216 0\.000 \| 0\.000 0\.000 1\.000$' "APNG blend over the previous frame"

# The decode worker (D-38): GraphicsMagick in its own process, for the long tail. CI requires
# it; local builds without GraphicsMagick skip these. Test files: tests/longtail_data.py.
# sRGB (255, 128, 0) -> linear (1, 0.2158, 0); gray 128 -> 0.2158; layers.xcf composites a
# blue layer at 50 % over orange: sRGB (127, 63, 128) -> (0.212, 0.0497, 0.2158).
if "$exe" --formats 2>/dev/null | grep -Eq '^pcx \| .* \| GraphicsMagick \| yes \|'; then
    for f in gm.pcx gm.dcx gm.pict gm.miff gm.ras gm.viff gm.mat rgb.tim rgb.pix; do
        check "$f" 'codec: +GraphicsMagick [A-Z]+ \(worker\)' "read by GraphicsMagick in the decode worker"
        check "$f" 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "colour exact"
    done
    check layers.xcf 'pixel\[0,0\]: +0\.212[0-9]* 0\.049[0-9]* 0\.215[89][0-9]* a=1' "GIMP layers composited (50 % blue over orange)"
    check gray16.dcm 'source: +3 ch, 16 bits' "DICOM read at 16 bits"
    check gray16.dcm 'pixel\[0,0\]: +0\.214[0-9]* 0\.214[0-9]* 0\.214[0-9]* a=1' "DICOM 16-bit value 32768"
    check gray.cut 'pixel\[0,0\]: +0\.215[89][0-9]* 0\.215[89][0-9]* 0\.215[89][0-9]* a=1' "CUT gray level (no palette file)"
    check gm.vicar 'pixel\[0,0\]: +0\.309[0-9]* 0\.309[0-9]* 0\.309[0-9]* a=1' "VICAR gray level"
    check bw.mac 'size: +576x720' "MacPaint page size"
    check bw.mac 'pixel\[0,0\]: +0 0 0 a=1' "MacPaint black pixel"
    check gm.otb 'pixel\[0,0\]: +0 0 0 a=1' "OTA bitmap black pixel"
    check gm.wpg 'size: +6x4' "WordPerfect graphic dimensions"
    # A temporary folder whose name the system's code page cannot write, as on Windows under a user's name
    # in another script (D-173): GraphicsMagick's paths are in that code page, and the
    # worker's own folder is in there (MAT and DICOM files are read through a file in it).
    if said="$(python3 - "$exe" "$data" 2>&1 <<'PY'
import os, subprocess, sys, tempfile
with tempfile.TemporaryDirectory() as work:
    place = os.path.join(work, "\u0141ukasz \u6771\u4eac \u0416")
    os.mkdir(place)
    env = dict(os.environ, TMP=place, TEMP=place, TMPDIR=place)
    for name in ("gm.pcx", "gm.mat", "gray16.dcm"):
        run = subprocess.run([sys.argv[1], "--info", os.path.join(sys.argv[2], name)], env=env, capture_output=True, timeout=60)
        if run.returncode != 0 or b"(worker)" not in run.stdout:
            sys.exit(f"{name}: exit {run.returncode} {run.stdout.decode(errors='replace')[-300:]} {run.stderr.decode(errors='replace')[-300:]}")
    if os.listdir(place):
        sys.exit(f"left behind: {len(os.listdir(place))} entries")
PY
)"; then
        echo "ok   decode worker: a temporary folder outside the system's code page"
    else
        echo "FAIL decode worker: a temporary folder outside the system's code page"
        echo "$said" | sed 's/^/     /'
        failures=$((failures + 1))
    fi
else
    echo "skip decode worker: this build has no GraphicsMagick"
fi

# HEIC (D-39): the system's decoder where there is one (ImageIO on macOS; WIC on Windows with
# Microsoft's HEIF and HEVC extensions), else OpenImageIO if its libheif has an HEVC decoder
# (a distribution's), else a note on how to get one. orange.heic: heif-enc 1.17, quality 95,
# 4:2:0, from sRGB (255,128,0) -> linear (1, 0.2158, 0), within 0.02 (lossy).
heic_out="$("$exe" --info "$data/orange.heic" 2>&1 || true)"
heic_available="$("$exe" --formats 2>/dev/null | awk -F' *[|] *' '$1 == "heic" { print $4 }')"
if grep -q 'HEVC' <<<"$heic_out" && [ "$heic_available" = system-missing ]; then
    echo "ok   orange.heic: no HEVC decoder on this system, the note says how to get one"
elif grep -q 'HEVC' <<<"$heic_out" && { [ "$(uname -s | cut -c1-5)" = MINGW ] || [ "$(uname -s | cut -c1-4)" = MSYS ]; }; then
    # WIC lists the HEIF extension, which decodes nothing without the HEVC one.
    echo "skip orange.heic: Windows has the HEIF extension but no HEVC decoder; the note says how to get one"
elif ! awk '/^pixel\[0,0\]:/ { d = ($2 - 1)^2 + ($3 - 0.2158)^2 + $4^2; found = 1 } END { exit !(found && d <= 0.0004) }' <<<"$heic_out"; then
    echo "FAIL orange.heic: expected pixel (1, 0.2158, 0) within 0.02, or the HEVC note"
    echo "$heic_out" | sed 's/^/     /'
    failures=$((failures + 1))
elif [ "$heic_available" = yes ] && ! grep -Eq 'codec: +(ImageIO \(macOS\)|WIC \(Windows\))' <<<"$heic_out"; then
    echo "FAIL orange.heic: the system's decoder is available but did not decode it"
    echo "$heic_out" | sed 's/^/     /'
    failures=$((failures + 1))
else
    echo "ok   orange.heic: decoded by $(sed -n 's/^codec: *//p' <<<"$heic_out"), pixel within 0.02"
    # An iPhone's gain map, its headroom in the maker notes (D-186); within what the decoders' rounding of the image moves.
    if "$exe" --formats 2>/dev/null | grep -Eq '^avifs \| .* \| yes \|'; then
        gain_map gainmap-apple.heic Apple 2.167 0.000 2.167 '4\.[23][0-9]*' '0\.02[2-5][0-9]* 0\.01[0-3][0-9]* 0\.00[2-4][0-9]*'
    fi
fi

# Formats read by OpenImageIO and Qt, test files written by oiiotool, GraphicsMagick and
# Pillow or built by tests/longtail_data.py: sRGB (255, 128, 0) -> linear (1, 0.2158, 0).
for f in orange.bmp orange.tga orange.ico orange.cur orange.sgi orange.dds orange.iff orange.rla orange.pic \
         orange.fits gm.xpm; do
    if "$exe" --formats 2>/dev/null | grep -q " | yes | .* | $f\$"; then # the registry check below reports the others
        check "$f" 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "colour exact"
    fi
done
# A cursor holding a PNG (Pillow 12.3, 8x8 orange): Qt hands the PNG to our plugin, which reads it
# with OpenImageIO, never to Qt's own copy of libpng (D-68, D-71).
if "$exe" --formats 2>/dev/null | grep -q "^ *cur | .* | yes | "; then
    said="$(QT_LOGGING_RULES='qt.gui.imageio.reader.debug=true' "$exe" --info "$data/png.cur" 2>&1 || true)"
    if grep -q 'OiioImagePlugin.* can read the format "png"' <<<"$said" && grep -Eq 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' <<<"$said"; then
        echo "ok   png.cur: the PNG inside read by OpenImageIO (our Qt plugin), colour exact"
    else
        echo "FAIL png.cur: the PNG inside was not read by OiioImagePlugin, or not exactly"
        grep -E 'imageio|pixel|error' <<<"$said" | sed 's/^/     /'
        failures=$((failures + 1))
    fi
fi
# A FITS volume: every slice is read (a one-slice buffer overflowed), the first one shown.
if "$exe" --formats 2>/dev/null | grep -q "^ *fits | .* | yes | "; then
    check volume.fits 'size: +6x4' "FITS volume (5 slices) read whole, one slice shown"
    check rows.fits 'pixel\[0,0\]: +0\.215[89][0-9]* 0\.215[89][0-9]* 0\.215[89][0-9]* a=1' "FITS rows bottom first, none shifted"
fi
# Softimage PIC content under the name of another format: our PIC reader, never OpenImageIO's,
# which crashed on the truncated ones (D-45, 0.4 review).
check pic-named.svg 'codec: +ImageViewer \(Softimage PIC\)' "PIC content named .svg read by our PIC reader"
for f in pic-truncated.svg pic-truncated.dcm; do
    code=0
    "$exe" --info "$data/$f" >/dev/null 2>&1 || code=$?
    if [ "$code" = 1 ]; then
        echo "ok   $f: a truncated PIC under another name fails cleanly"
    else
        echo "FAIL $f: exit $code, expected 1 (OpenImageIO's PIC reader crashes on it)"
        failures=$((failures + 1))
    fi
done
# SVG (D-90): the renderer behind imageviewer_svg.h (resvg) in the decode worker, without a display.
if "$exe" --formats 2>/dev/null | grep -q "^ *svg | .* | yes | "; then
    check orange.svg 'codec: +resvg [0-9.]+ \(worker\)' "SVG drawn by resvg in the decode worker"
    check orange.svg 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "SVG colour sRGB (255, 128, 0)"
    check orange.svgz 'pixel\[0,0\]: +1 0\.215[89][0-9]* 0 a=1' "svgz inflated before the renderer"
    check text.svg 'pixel\[0,0\]: +1 1 1 a=1' "SVG text drawn with the system's fonts"
    if [ -f /etc/fonts/fonts.conf ]; then
        # The system's font configuration, then aliases for monospace and serif (resvg's last resort)
        # that prefer fonts nobody has: fontdb named the generic families after them and drew no text,
        # as on Ubuntu 24.04, whose 65-nonlatin.conf prefers "Miriam Mono" and "Frank Ruehl" (CI run
        # 237). The text still drawn: each generic family is the first installed in fontconfig's order.
        fc="$(mktemp -d)"
        printf '<?xml version="1.0"?>\n<fontconfig><include ignore_missing="yes">/etc/fonts/fonts.conf</include>%s%s</fontconfig>\n' \
            '<alias><family>monospace</family><prefer><family>No Such Font Mono</family></prefer></alias>' \
            '<alias><family>serif</family><prefer><family>No Such Font Serif</family></prefer></alias>' >"$fc/fonts.conf"
        said="$(FONTCONFIG_FILE="$fc/fonts.conf" "$exe" --info "$data/text.svg" 2>/dev/null || true)"
        rm -rf "$fc"
        if grep -Eq 'pixel\[0,0\]: +1 1 1 a=1' <<<"$said"; then
            echo "ok   text.svg: SVG text drawn when fontconfig prefers a font that is not installed"
        else
            echo "FAIL text.svg: no SVG text when fontconfig prefers a font that is not installed"
            echo "$said" | sed 's/^/     /'
            failures=$((failures + 1))
        fi
    fi
    check IV_claude_v5_mix_v1.svg 'size: +1024x1024' "the owner's SVG (17 filters, 13 masks) at its own size"
    # The SVG worker serves requests until its pipe closes (D-94): closed at once, it ends (exit 0);
    # anything but a request it refuses (exit 2). A render past the worker's 30 s ends there: the
    # viewer says why and goes on (D-38).
    code=0
    "$exe" --decode-worker SVG </dev/null >/dev/null 2>&1 || code=$?
    refused=0
    printf 'not a request at all, but long enough to be read as one: 64 bytes.' | "$exe" --decode-worker SVG >/dev/null 2>&1 || refused=$?
    if [ "$code" = 0 ] && [ "$refused" = 2 ]; then
        echo "ok   SVG worker: ends with its pipe, refuses what is not a request"
    else
        echo "FAIL SVG worker: exit $code with no request (expected 0), $refused for a bad one (expected 2)"
        failures=$((failures + 1))
    fi
    # A request without a file is for the document the worker parsed last (D-95): the zoom's
    # details of one SVG. A worker that has parsed none says so.
    if python3 - "$exe" <<'PY'
import struct, subprocess, sys
svg = b'<svg xmlns="http://www.w3.org/2000/svg" width="40" height="30"><rect width="40" height="30" fill="red"/></svg>'
def request(file):
    return b'IVSVGREQ' + struct.pack('<QIIdddIIIIQ', 10**6, 0, 0, 0.0, 0.0, 0.0, 0, 0, 0, 0, len(file)) + file
def answers(*files):
    return subprocess.run([sys.argv[1], '--decode-worker', 'SVG'], input=b''.join(request(f) for f in files),
                          capture_output=True, timeout=60).stdout
held = answers(svg, b'')
fresh = answers(b'')
sys.exit(0 if held.count(b'IVWORKER') == 2 and b'IVSVGNOT' not in held and fresh.startswith(b'IVSVGNOT') else 1)
PY
    then
        echo "ok   SVG worker: a request without a file draws the document it holds, refused when it holds none"
    else
        echo "FAIL SVG worker: the held document (D-95)"
        failures=$((failures + 1))
    fi
    # A part of a document drawn alone, a zoom's detail or a band (D-93, D-95), has the very pixels
    # of the whole there: filtered layers drawn only within reach, large blurs reduced on the whole
    # region's grid. Shapes on whole pixels, whose edges no rounding moves.
    if said="$(python3 - "$exe" 2>&1 <<'PY'
import struct, subprocess, sys
cases = {
    "a large blur": '<filter id="f" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="30"/></filter><rect x="60" y="60" width="80" height="80" fill="red" filter="url(#f)"/>',
    "a large blur, then an offset": '<filter id="f" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="30"/><feOffset dx="5" dy="3"/></filter><rect x="60" y="60" width="80" height="80" fill="red" filter="url(#f)"/>',
    "a blur": '<filter id="f"><feGaussianBlur stdDeviation="6"/></filter><rect x="40" y="40" width="120" height="120" fill="red" filter="url(#f)"/>',
    "a shadow": '<filter id="f"><feDropShadow dx="8" dy="6" stdDeviation="9"/></filter><rect x="50" y="50" width="100" height="80" fill="#3a8" filter="url(#f)"/>',
    "a morphology": '<filter id="f"><feMorphology operator="dilate" radius="4"/></filter><rect x="40" y="50" width="110" height="90" fill="blue" filter="url(#f)"/>',
    "a noise": '<filter id="f" x="0" y="0" width="1" height="1"><feTurbulence baseFrequency="0.03" numOctaves="3"/></filter><rect width="200" height="200" filter="url(#f)"/>',
    "a blurred mask": '<mask id="m"><rect x="50" y="50" width="100" height="100" fill="white" filter="url(#f)"/></mask><filter id="f"><feGaussianBlur stdDeviation="12"/></filter><rect width="200" height="200" fill="purple" mask="url(#m)"/>',
    "a displacement": '<filter id="f" x="0" y="0" width="1" height="1"><feTurbulence baseFrequency="0.04" numOctaves="2" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter><g filter="url(#f)"><rect width="200" height="200" fill="#fff"/>' + "".join(f'<rect x="{x}" width="5" height="200"/>' for x in range(0, 200, 10)) + '</g>',
}
areas = [(0, 0, 600, 600), (137, 91, 211, 173), (250, 223, 260, 190), (450, 7, 150, 591)]
def request(area, file):
    return b'IVSVGREQ' + struct.pack('<QIIdddIIIIQ', 10**8, 0, 0, 3.0, *area, 0, 0, len(file)) + file
for name, body in cases.items():
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">{body}</svg>'.encode()
    out = subprocess.run([sys.argv[1], '--decode-worker', 'SVG'], input=b''.join(request(a, svg if i == 0 else b'') for i, a in enumerate(areas)),
                         capture_output=True, timeout=120).stdout
    images, at = [], 0
    for l, t, w, h in areas:
        if out[at:at + 8] != b'IVWORKER':
            sys.exit(f"{name}: not drawn")
        words = struct.unpack('<12I', out[at + 8:at + 56])
        at += 56 + words[6]
        images.append(out[at:at + w * h * 4])
        at += w * h * 4
    for (l, t, w, h), part in zip(areas[1:], images[1:]):
        for y in range(h):
            if part[y * w * 4:(y + 1) * w * 4] != images[0][((t + y) * 600 + l) * 4:((t + y) * 600 + l + w) * 4]:
                sys.exit(f"{name}: the area at {l},{t} differs from the whole on its row {y}")
PY
)"; then
        echo "ok   SVG: a part drawn alone has the whole's pixels (large blurs, shadows, morphology, noise, masks, displacement)"
    else
        echo "FAIL SVG: a part drawn alone differs from the whole: $said"
        failures=$((failures + 1))
    fi
    slow="$(mktemp -d)/slow.svg"
    # 48 different noises of 24 octaves over 64 million pixels: past 30 s on any runner (over ten minutes
    # on one thread; resvg 0.51.0 draws a noise some seven times faster than 0.50.0).
    {
        printf '<svg xmlns="http://www.w3.org/2000/svg" width="8000" height="8000">'
        for noise in {1..48}; do
            printf '<filter id="n%d" x="0" y="0" width="1" height="1"><feTurbulence baseFrequency="0.9" numOctaves="24" seed="%d"/></filter><rect width="8000" height="8000" filter="url(#n%d)" opacity="0.5"/>' "$noise" "$noise" "$noise"
        done
        printf '</svg>\n'
    } >"$slow"
    started=$(date +%s)
    said="$("$exe" --info "$slow" 2>/dev/null || true)"
    took=$(($(date +%s) - started))
    rm -rf "$(dirname "$slow")"
    if grep -q 'took longer than 30 s and was stopped' <<<"$said" && [ "$took" -lt 45 ]; then
        echo "ok   SVG worker: a render past 30 s stopped (${took} s), the viewer says why"
    else
        echo "FAIL SVG worker: a render past 30 s ($took s): $said"
        failures=$((failures + 1))
    fi
    # A filter region 25 times its canvas: a blur is drawn only within its reach of the canvas
    # (D-93); it took 2 GiB and 30 s before (D-90).
    region="$(mktemp -d)/region.svg"
    printf '<svg xmlns="http://www.w3.org/2000/svg" width="3000" height="3000"><filter id="b" filterUnits="userSpaceOnUse" x="-6000" y="-6000" width="15000" height="15000"><feGaussianBlur stdDeviation="2"/></filter><rect width="3000" height="3000" fill="#f80" filter="url(#b)"/></svg>\n' >"$region"
    started=$(date +%s)
    said="$("$exe" --info "$region" 2>/dev/null || true)"
    took=$(($(date +%s) - started))
    rm -rf "$(dirname "$region")"
    if grep -Eq 'size: +3000x3000' <<<"$said" && [ "$took" -lt 20 ]; then
        echo "ok   SVG worker: a filter region 25 times its canvas drawn within reach of the canvas (${took} s)"
    else
        echo "FAIL SVG worker: a filter region 25 times its canvas ($took s): $said"
        failures=$((failures + 1))
    fi
    # With feTile, whose result depends on its whole region, resvg allocates it whole: 25 times a
    # 6000 px canvas, 3.6 GB a layer, past the worker's memory limit (a quarter of the machine's
    # memory at least, D-94) on the runners, or past its 30 s; the viewer says why (D-90 (10)).
    bomb="$(mktemp -d)/region.svg"
    printf '<svg xmlns="http://www.w3.org/2000/svg" width="6000" height="6000"><filter id="b" filterUnits="userSpaceOnUse" x="-12000" y="-12000" width="30000" height="30000"><feGaussianBlur stdDeviation="2"/><feTile/></filter><rect width="6000" height="6000" fill="#f80" filter="url(#b)"/></svg>\n' >"$bomb"
    started=$(date +%s)
    said="$("$exe" --info "$bomb" 2>/dev/null || true)"
    took=$(($(date +%s) - started))
    rm -rf "$(dirname "$bomb")"
    if grep -Eq 'Not enough memory to decode the image|took longer than 30 s and was stopped' <<<"$said" && [ "$took" -lt 45 ]; then
        echo "ok   SVG worker: a filter region 25 times its canvas, needed whole, stopped (${took} s): $(grep -Eo 'Not enough memory|took longer' <<<"$said")"
    else
        echo "FAIL SVG worker: a filter region needed whole not stopped ($took s): $said"
        failures=$((failures + 1))
    fi
    # What starting a worker costs on this machine (its libraries load): a record, not a check.
    # Milliseconds from Perl, which every runner has (macOS's date knows no %N).
    now_ms() { perl -MTime::HiRes=time -e 'printf "%d\n", time * 1000'; }
    started=$(now_ms)
    for _ in 1 2 3 4 5 6 7 8 9 10; do "$exe" --decode-worker SVG </dev/null >/dev/null 2>&1 || true; done
    echo "info SVG worker: a start costs $((($(now_ms) - started) / 10)) ms here"
elif [ -n "${CI:-}" ]; then
    echo "FAIL svg: no SVG renderer in this build"
    failures=$((failures + 1))
else
    echo "skip svg: no SVG renderer in this build (scripts/build-svg.sh)"
fi
check orange.hdr 'pixel\[0,0\]: +1 0\.5 0 a=1' "Radiance HDR read as linear values"
check gray.zfile 'pixel\[0,0\]: +0\.50[12][0-9]* 0\.50[12][0-9]* 0\.50[12][0-9]* a=1' "zfile depth value"

# The registry (D-38): every format that names a test file is in this build and decodes it
# (HEIC, which depends on the system, above). CI builds with every decoder
# (IMAGEVIEWER_REQUIRE_ALL_DECODERS), so a missing one fails there; a local build with fewer
# libraries (no libheif 1.23, no GraphicsMagick, Qt without some plugins) skips it.
while IFS='|' read -r id name decoder available caps extensions test; do
    id="$(echo "$id" | xargs)"; decoder="$(echo "$decoder" | xargs)"; available="$(echo "$available" | xargs)"; test="$(echo "$test" | xargs)"
    [ -z "$test" ] || [ "$id" = heic ] && continue
    if [ "$available" != yes ] && [ -z "${CI:-}" ]; then
        echo "skip $id: not in this build ($test)"
    elif [ "$available" != yes ]; then
        echo "FAIL $id: has a test file ($test) but is not available in this build"
        failures=$((failures + 1))
    elif "$exe" --info "$data/$test" >/dev/null 2>&1; then
        echo "ok   $id: $test decodes"
    else
        echo "FAIL $id: $test does not decode"
        failures=$((failures + 1))
        if [ "$decoder" = GraphicsMagick ] && [ -z "${worker_diagnosed:-}" ]; then
            # Once: why the decode worker refused, from the viewer's log and from the worker itself.
            worker_diagnosed=1
            # (Each command may fail: this script stops at the first unchecked failure.)
            { QT_LOGGING_RULES='imageviewer.*=true' "$exe" --info "$data/$test" 2>&1 >/dev/null || true; } | sed 's/^/     log: /'
            said="$(mktemp)"
            code=0
            "$exe" --decode-worker "$(echo "$id" | tr a-z A-Z)" 1000000 <"$data/$test" >/dev/null 2>"$said" || code=$?
            echo "     worker run directly: exit code $code"
            sed 's/^/     worker: /' "$said"
            # The same with GraphicsMagick's own event log (configuration, coders, exceptions).
            code=0
            MAGICK_DEBUG=configure,coder,exception "$exe" --decode-worker "$(echo "$id" | tr a-z A-Z)" 1000000 \
                <"$data/$test" >/dev/null 2>"$said" || code=$?
            echo "     worker with MAGICK_DEBUG: exit code $code"
            grep -v -e '^ *Tried: ' "$said" | head -n 80 | sed 's/^/     gm: /' || true
            rm -f "$said"
        fi
    fi
done < <("$exe" --formats 2>/dev/null)

# Open With (D-53). Linux: the desktop entries of a private XDG tree, so the result is exact:
# the default from mimeapps.list first, a hidden entry, a missing TryExec, another MIME type and a
# removed association left out, the Exec line's escapes, quoting and field codes undone and expanded.
# macOS: Preview is among the applications for a PNG. Elsewhere it runs and lists without failing.
case "$(uname -s)" in
Linux)
    xdg="$(mktemp -d)"
    apps="$xdg/data/applications"
    mkdir -p "$apps/sub" "$xdg/config" "$xdg/dirs"
    # The string escapes (\s, \\) are undone before the quoting: "\\\\" in quotes is one backslash.
    cat >"$apps/alpha.desktop" <<'ENTRY'
[Desktop Entry]
Type=Application
Name=Alpha Viewer
Exec=/usr/bin/alpha --open "a\\\\b \\$1" x\sy %f
MimeType=image/png;
ENTRY
    printf '[Desktop Entry]\nType=Application\nName=Beta\nName[pt]=Beta PT\nExec="/opt/beta app/beta" --title=%%c %%U\nMimeType=image/jpeg;image/png;\n' >"$apps/beta.desktop"
    printf '[Desktop Entry]\nType=Application\nName=Gone\nHidden=true\nExec=gone %%f\nMimeType=image/png;\n' >"$apps/gone.desktop"
    printf '[Desktop Entry]\nType=Application\nName=Missing\nTryExec=/nonexistent/missing\nExec=missing %%f\nMimeType=image/png;\n' >"$apps/missing.desktop"
    printf '[Desktop Entry]\nType=Application\nName=Jpeg Only\nExec=jpeg %%f\nMimeType=image/jpeg;\n' >"$apps/jpeg.desktop"
    printf '[Desktop Entry]\nType=Application\nName=Removed\nExec=/bin/echo\nMimeType=image/png;\n' >"$apps/sub/removed.desktop"
    # A field code inside quotes (forbidden by the specification) would reach a shell unquoted: no command.
    printf '[Desktop Entry]\nType=Application\nName=Shell\nExec=sh -c "echo %%f"\nMimeType=image/png;\n' >"$apps/shell.desktop"
    # Nor inside a word given to a shell ("echo\ %f" is the script "echo <file>"): no command.
    cat >"$apps/shellword.desktop" <<'ENTRY'
[Desktop Entry]
Type=Application
Name=Shell Word
Exec=sh -c echo\\ %f
MimeType=image/png;
ENTRY
    # Nor as the shell's script: the argument of -c (the name is the code) or its first operand
    # (the content is the code). After the script it is data: "$1" of the script.
    printf '[Desktop Entry]\nType=Application\nName=Shell Script\nExec=sh -c %%f\nMimeType=image/png;\n' >"$apps/shellscript.desktop"
    printf '[Desktop Entry]\nType=Application\nName=Shell File\nExec=/bin/sh %%f\nMimeType=image/png;\n' >"$apps/shellfile.desktop"
    cat >"$apps/shelldata.desktop" <<'ENTRY'
[Desktop Entry]
Type=Application
Name=Shell Data
Exec=sh -c "viewer \\"\\$1\\"" sh %f
MimeType=image/png;
ENTRY
    # The shell's options before its script: those that take an argument ("-o errexit"), those
    # that start with '+', and "-" ending them; "--rcfile" runs its argument. A script before the
    # file is a command: the file is its $1.
    printf '[Desktop Entry]\nType=Application\nName=Shell Option\nExec=sh -o errexit %%f\nMimeType=image/png;\n' >"$apps/shelloption.desktop"
    printf '[Desktop Entry]\nType=Application\nName=Shell Option Code\nExec=sh -c -o errexit %%f\nMimeType=image/png;\n' >"$apps/shelloptioncode.desktop"
    printf '[Desktop Entry]\nType=Application\nName=Shell Plus\nExec=sh +e %%f\nMimeType=image/png;\n' >"$apps/shellplus.desktop"
    printf '[Desktop Entry]\nType=Application\nName=Shell Dash\nExec=sh - %%f\nMimeType=image/png;\n' >"$apps/shelldash.desktop"
    printf '[Desktop Entry]\nType=Application\nName=Shell Rcfile\nExec=bash --rcfile %%f\nMimeType=image/png;\n' >"$apps/shellrcfile.desktop"
    printf '[Desktop Entry]\nType=Application\nName=Shell Run\nExec=sh /opt/run.sh %%f\nMimeType=image/png;\n' >"$apps/shellrun.desktop"
    # Every argument holding the file counts, not only the first ("env %u sh %f": the second is the
    # shell's script, D-82); and the program is never the file itself.
    printf '[Desktop Entry]\nType=Application\nName=Shell Second\nExec=env %%u sh %%f\nMimeType=image/png;\n' >"$apps/shellsecond.desktop"
    printf '[Desktop Entry]\nType=Application\nName=Program File\nExec=%%f\nMimeType=image/png;\n' >"$apps/programfile.desktop"
    printf '[Default Applications]\nimage/png=beta.desktop\n[Removed Associations]\nimage/png=sub-removed.desktop\n' >"$xdg/config/mimeapps.list"
    png="$data/alpha8.png"
    url="file://$(cd "$data" && pwd)/alpha8.png"
    file="$(cd "$data" && pwd)/alpha8.png"
    expected="$(printf 'Beta PT\tbeta.desktop\t/opt/beta app/beta|--title=Beta PT|%s\nAlpha Viewer\talpha.desktop\t/usr/bin/alpha|--open|a\\b $1|x|y|%s\nProgram File\tprogramfile.desktop\t\nShell\tshell.desktop\t\nShell Dash\tshelldash.desktop\t\nShell Data\tshelldata.desktop\tsh|-c|viewer "$1"|sh|%s\nShell File\tshellfile.desktop\t\nShell Option\tshelloption.desktop\t\nShell Option Code\tshelloptioncode.desktop\t\nShell Plus\tshellplus.desktop\t\nShell Rcfile\tshellrcfile.desktop\t\nShell Run\tshellrun.desktop\tsh|/opt/run.sh|%s\nShell Script\tshellscript.desktop\t\nShell Second\tshellsecond.desktop\t\nShell Word\tshellword.desktop\t' "$url" "$file" "$file" "$file")"
    listed="$(XDG_DATA_HOME="$xdg/data" XDG_DATA_DIRS="$xdg/dirs" XDG_CONFIG_HOME="$xdg/config" XDG_CONFIG_DIRS="$xdg/dirs" \
              LC_ALL=pt_PT.UTF-8 LANG=pt_PT.UTF-8 "$exe" --open-with "$png" 2>/dev/null || true)"
    # An image named like a shell is not taken for one: "--file=%f" with a file named "sh" stays.
    rm -rf "$apps" "$xdg/config/mimeapps.list" && mkdir -p "$apps"
    printf '[Desktop Entry]\nType=Application\nName=Embedded\nExec=viewer --file=%%f\nMimeType=image/png;\n' >"$apps/embedded.desktop"
    mkdir "$xdg/named" && cp "$png" "$xdg/named/sh"
    named="$(XDG_DATA_HOME="$xdg/data" XDG_DATA_DIRS="$xdg/dirs" XDG_CONFIG_HOME="$xdg/config" XDG_CONFIG_DIRS="$xdg/dirs" \
             "$exe" --open-with "$xdg/named/sh" 2>/dev/null || true)"
    named_expected="$(printf 'Embedded\tembedded.desktop\tviewer|--file=%s' "$xdg/named/sh")"
    rm -rf "$xdg"
    if [ "$listed" = "$expected" ] && [ "$named" = "$named_expected" ]; then
        echo "ok   Open With: desktop entries, default first, Exec escapes, quoting and field codes (never inside quotes, a shell's word, its script or an option's argument, nor the program; a file named sh is no shell)"
    else
        echo "FAIL Open With: got"; printf '%s\n' "$listed" "$named" | sed 's/^/     /'
        echo "     expected"; printf '%s\n' "$expected" "$named_expected" | sed 's/^/     /'
        failures=$((failures + 1))
    fi
    ;;
Darwin)
    if "$exe" --open-with "$data/alpha8.png" 2>/dev/null | grep -q '^Preview	'; then
        echo "ok   Open With: Preview listed for a PNG"
    else
        echo "FAIL Open With: Preview not listed for a PNG"
        failures=$((failures + 1))
    fi
    ;;
*)
    if "$exe" --open-with "$data/alpha8.png" >/dev/null 2>&1; then
        echo "ok   Open With: the applications for a PNG are listed"
    else
        echo "FAIL Open With: --open-with failed"
        failures=$((failures + 1))
    fi
    ;;
esac

if [ "$failures" -ne 0 ]; then
    echo "$failures check(s) failed"
    exit 1
fi
echo "all checks passed"
