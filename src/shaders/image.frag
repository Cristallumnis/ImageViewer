#version 440

// Output stage of the colour pipeline (docs/PLAN.md §6.2). Image textures hold
// linear scRGB (BT.709 primaries, 1.0 = SDR reference white), premultiplied.
// Overlay textures hold sRGB-encoded UI pixels, premultiplied.
// color::applyOutputStage() (src/color.cpp) is the CPU reference of the image path.
// Overlay quads draw without blending: they work out the image underneath again (same texture,
// same coordinates) and lay every overlay up to their own over it as SDR does (D-49).

layout(location = 0) in vec2 v_texcoord;
layout(location = 0) out vec4 fragColor;

layout(std140, binding = 0) uniform Params {
    mat4 clipCorrection;
    vec4 adjust; // x: exposure multiplier, y: output units per working unit, z: output peak,
                 // w: output units per SDR white, the interface's brightness whatever the image's scale (y)
    vec4 tone;   // x: nits per output unit, y: content peak (output units; <= peak: clip, no tone mapping),
                 // z: PQ(content peak in nits), w: PQ(output peak) / PQ(content peak)
    vec4 background; // rgb: what translucent image pixels composite over (linear, output units)
    vec4 checker;    // xy: checkerboard cells across the texture; z: 1 = on (image layer only)
    vec4 checkerColour; // rgb: colour of every other cell (linear, output units)
    ivec4 modes; // x: 0 SDR sRGB, 1 linear scRGB/EDR, 2 PQ BT.2020; y: unused; z: clip warning;
                 // w: 1 = framebuffer rows count from the bottom (OpenGL)
    vec4 outside;   // rgb: the window background where there is no image (linear, output units)
    vec4 imageRect; // the image on screen, device pixels: x, y, width, height (width 0: none)
    vec4 uvMap;     // xy: texture coordinates at imageRect's top-left; zw: their change per pixel along x
    vec4 uvMapY;    // xy: their change per pixel along y; z: target height in pixels
    vec4 layers[11]; // overlay rectangles, device pixels (width 0: absent), in drawing order
    vec4 detailRect; // the zoom's detail in the image's texture coordinates: x, y, width, height (width 0: none)
    // The color picker (D-115), device pixels: its loupe (width 0: none), which shows loupeCentre.z
    // squares a side, one texel each, the texel at loupeCentre.xy (texture coordinates of its centre;
    // < 0: no image) in the middle and loupeStep's xy (zw) from one square to the next along x (y);
    // the swatch of that texel; the swatch of pickedColour (linear, premultiplied, working units;
    // alpha < 0: nothing picked). Checks of loupeCentre.w pixels where there is no image.
    vec4 loupeRect;
    vec4 loupeStep;
    vec4 loupeCentre;
    vec4 currentRect;
    vec4 pickedRect;
    vec4 pickedColour;
    // The magnifier (D-125), device pixels: lens.xy its centre, lens.z its radius, lens.w how many
    // times larger than the view it shows the image (0: none); lensRing.x the width of the ring at its
    // edge, lensRing.y its grey (sRGB-encoded) and lensRing.z its opacity, lensRing.w the width of the
    // line outside the ring (edgeOf()); lensTexture.xy the image texture's size in texels, lensTexture.zw
    // the zoom's detail's (D-126).
    vec4 lens;
    vec4 lensRing;
    vec4 lensTexture;
    // The grid lines (D-132): grid.x the parts the image's width and height are each cut into (< 2: none),
    // grid.y a line's width and grid.z a dash's length, device pixels.
    vec4 grid;
    // A second image, from the texture `secondTex` (the A/B comparison, D-140). compare.x: 0 none, 1 each
    // image within its clip, 2 their colour difference within the image's clip; compare.y the second's
    // output units per working unit (its own scale: PQ content is absolute); compare.z 1: the second drawn
    // without interpolation; compare.w 1: the color picker's loupe reads the second. secondRect: the second
    // on screen, device pixels; secondUvMap and secondUvMapY.xy its texture coordinates there, as uvMap and
    // uvMapY give the image's; secondUvMapY.zw its checkerboard's cells across its texture (0: none).
    // firstClip and secondClip: where each shows, device pixels (width 0: nowhere). secondSize.xy its
    // texture's size in texels, secondSize.zw the image's. firstToSecond.xy + u * firstToSecond.zw + v *
    // firstToSecondY.xy: the second's texture coordinates at the image's (u, v); firstToSecondY.z 1: both on
    // one grid, texel for texel. divider.x the divider's centre (device pixels, < 0: none), divider.y its
    // width, divider.z its round handle's radius (0: none), divider.w the handle's centre's y; dividerLook.x
    // its grey (sRGB-encoded), dividerLook.y its opacity, dividerLook.z the width of the line beside it (edgeOf());
    // dividerSpan.x the top of its line, dividerSpan.y its bottom (device pixels; rows as within()'s).
    vec4 compare;
    vec4 secondRect;
    vec4 secondUvMap;
    vec4 secondUvMapY;
    vec4 firstClip;
    vec4 secondClip;
    vec4 secondSize;
    vec4 firstToSecond;
    vec4 firstToSecondY;
    vec4 divider;
    vec4 dividerLook;
    vec4 dividerSpan;
    // The quality checks (O7, D-169). checks.x 1: False Color; checks.y the Gamut Warning's gamut (0: off,
    // 1 sRGB, 2 Display P3, 3 BT.2020); checks.z the stripes' period, device pixels. checksSize.xy the image
    // texture's size in texels, checksSize.zw the second's.
    vec4 checks;
    vec4 checksSize;
    vec4 clipColour; // rgb: what the clip warning paints the altered pixels with, times the peak (linear, D-175)
    // The gain maps (D-183). An image that has one lies in its texture in two versions: layer 0 as the file
    // stores it, layer 1 with its map applied in full; an image without, in layer 0 alone. gainMix.x: how much
    // of layer 1 the display shows (0: layer 0 alone, layer 1 is then not read), gainMix.y the layer measured
    // (the quality checks, the difference): the HDR version's; gainMix.zw the second image's. gainMap[0] to [2],
    // rows: linear scRGB to the primaries the gain is applied in, and in w the offset of layer 0 in that row's
    // channel; [3] to [5] back, and the offset of layer 1; [6] to [11] the second's.
    vec4 gainMix;
    vec4 gainMap[12];
};

layout(binding = 1) uniform sampler2DArray tex; // the image
layout(binding = 2) uniform sampler2D overlay0;
layout(binding = 3) uniform sampler2D overlay1;
layout(binding = 4) uniform sampler2D overlay2;
layout(binding = 5) uniform sampler2D overlay3;
layout(binding = 6) uniform sampler2D overlay4;
layout(binding = 7) uniform sampler2D overlay5;
layout(binding = 8) uniform sampler2D overlay6;
layout(binding = 9) uniform sampler2D overlay7;
layout(binding = 10) uniform sampler2D overlay8;
layout(binding = 11) uniform sampler2D overlay9;
layout(binding = 12) uniform sampler2D overlay10;
layout(binding = 13) uniform sampler2D detail; // the zoom's detail: part of the image drawn again at the scale shown
layout(binding = 14) uniform sampler2DArray secondTex; // a second image (the A/B comparison, D-140)

const int MODE_SDR = 0;
const int MODE_SCRGB = 1;
const int MODE_PQ = 2;

const float PQ_M1 = 2610.0 / 16384.0;
const float PQ_M2 = 2523.0 / 4096.0 * 128.0;
const float PQ_C1 = 3424.0 / 4096.0;
const float PQ_C2 = 2413.0 / 4096.0 * 32.0;
const float PQ_C3 = 2392.0 / 4096.0 * 32.0;

// The sRGB curve on both sides of [0, 1] (HDR content and negative scRGB under a panel).
vec3 srgbEncodeExtended(vec3 x)
{
    vec3 a = abs(x);
    return sign(x) * mix(1.055 * pow(a, vec3(1.0 / 2.4)) - 0.055, 12.92 * a, vec3(lessThanEqual(a, vec3(0.0031308))));
}

vec3 srgbDecodeExtended(vec3 x)
{
    vec3 a = abs(x);
    return sign(x) * mix(pow((a + 0.055) / 1.055, vec3(2.4)), a / 12.92, vec3(lessThanEqual(a, vec3(0.04045))));
}

vec3 pqEncode(vec3 nits)
{
    vec3 y = pow(clamp(nits / 10000.0, 0.0, 1.0), vec3(PQ_M1));
    return pow((PQ_C1 + PQ_C2 * y) / (1.0 + PQ_C3 * y), vec3(PQ_M2));
}

float pqDecode(float e)
{
    float p = pow(clamp(e, 0.0, 1.0), 1.0 / PQ_M2);
    return 10000.0 * pow(max(p - PQ_C1, 0.0) / (PQ_C2 - PQ_C3 * p), 1.0 / PQ_M1);
}

// Linear BT.709 -> linear BT.2020 (ITU-R BT.2087), column-major, and back.
const mat3 BT709_TO_BT2020 = mat3(0.6274039, 0.0690973, 0.0163914,
                                  0.3292830, 0.9195404, 0.0880133,
                                  0.0433131, 0.0113623, 0.8955953);
const mat3 BT2020_TO_BT709 = mat3(1.6604910, -0.1245505, -0.0181507,
                                  -0.5876411, 1.1328999, -0.1005789,
                                  -0.0728499, -0.0083494, 1.1187296);

// The two versions of a texel of an image with a gain map (premultiplied, linear scRGB) as shown with `weight` of
// the second: between them along the gain's own curve; `at` the image's place in gainMap[]. GainMapMix::mix(), in
// lockstep.
vec4 adapted(vec4 base, vec4 alternate, float weight, int at)
{
    if (weight >= 1.0)
        return alternate;
    if (weight <= 0.0 || base.a <= 0.0)
        return base;
    const float BLACK = 0.00001;
    vec3 b = vec3(dot(gainMap[at].xyz, base.rgb), dot(gainMap[at + 1].xyz, base.rgb), dot(gainMap[at + 2].xyz, base.rgb));
    vec3 a = vec3(dot(gainMap[at].xyz, alternate.rgb), dot(gainMap[at + 1].xyz, alternate.rgb),
                  dot(gainMap[at + 2].xyz, alternate.rgb));
    vec3 offset = vec3(gainMap[at + 3].w, gainMap[at + 4].w, gainMap[at + 5].w);
    vec3 from = max(b / base.a + vec3(gainMap[at].w, gainMap[at + 1].w, gainMap[at + 2].w), vec3(BLACK));
    vec3 to = max(a / base.a + offset, vec3(BLACK));
    vec3 m = (from * pow(to / from, vec3(weight)) - offset) * base.a;
    return vec4(dot(gainMap[at + 3].xyz, m), dot(gainMap[at + 4].xyz, m), dot(gainMap[at + 5].xyz, m), base.a);
}

// An image at texture coordinates `uv` as the display shows it: filtered (where every pixel reads it, for its
// mipmaps' derivatives), and the full-size level's texel.
vec4 shownAt(sampler2DArray image, vec2 uv, float weight, int at)
{
    vec4 base = texture(image, vec3(uv, 0.0));
    return weight > 0.0 ? adapted(base, texture(image, vec3(uv, 1.0)), weight, at) : base;
}

vec4 shownTexel(sampler2DArray image, vec2 uv, float weight, int at)
{
    vec4 base = textureLod(image, vec3(uv, 0.0), 0.0);
    return weight > 0.0 ? adapted(base, textureLod(image, vec3(uv, 1.0), 0.0), weight, at) : base;
}

// A texel of an image (premultiplied) shown over `under`: linear, output units, before the encoding;
// `scale` the image's output units per working unit (the second image has its own, D-140).
vec3 shadeAt(vec4 texel, vec3 under, float scale)
{
    float alpha = texel.a;
    vec3 rgb = alpha > 0.0 ? texel.rgb / alpha : vec3(0.0);
    rgb *= adjust.x * scale;

    float peak = adjust.z;
    bool altered;
    if (tone.y > peak) {
        // ITU-R BT.2390 EETF (zero black levels) on max(R,G,B), hue preserved by scaling all components.
        float m = max(rgb.r, max(rgb.g, rgb.b));
        float e1 = pqEncode(vec3(m * tone.x)).x / tone.z;
        float knee = max(1.5 * tone.w - 0.5, 0.0);
        altered = e1 > knee;
        if (altered) {
            float t = min((e1 - knee) / (1.0 - knee), 1.0);
            float t2 = t * t;
            float t3 = t2 * t;
            float e2 = (2.0 * t3 - 3.0 * t2 + 1.0) * knee + (t3 - 2.0 * t2 + t) * (1.0 - knee)
                     + (-2.0 * t3 + 3.0 * t2) * tone.w;
            rgb *= pqDecode(e2 * tone.z) / (m * tone.x);
        }
    }
    // The peak limits the display: in BT.2020 for scRGB/EDR and PQ, whose gamuts are wider
    // than BT.709, so that wide-gamut colours below the peak are not cut (color.cpp).
    bool wide = modes.x == MODE_SCRGB || modes.x == MODE_PQ;
    if (wide)
        rgb = BT709_TO_BT2020 * rgb;
    if (tone.y <= peak)
        altered = any(greaterThan(rgb, vec3(peak)));
    rgb = min(rgb, vec3(peak));
    if (wide)
        rgb = BT2020_TO_BT709 * rgb;
    if (modes.z != 0 && altered)
        rgb = clipColour.rgb * peak;

    // Composite in linear light, so alpha means the same in every output encoding (F6).
    return rgb * alpha + under * (1.0 - alpha);
}

// A texel of the image (premultiplied) shown over `under`: linear, output units, before the encoding.
vec3 shade(vec4 texel, vec3 under)
{
    return shadeAt(texel, under, adjust.y);
}

// The quality checks (O7, D-169): FalseColor::paint() is the CPU reference. Both measure the content, before
// exposure and tone mapping, and draw at the interface's brightness, as their legend. Compiled a second time
// with QUALITY_CHECKS (CMakeLists.txt), for the frames that show one: the others keep a shader without them.
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

// A texel's luminance (premultiplied, working units).
float luminanceOf(vec4 texel)
{
    return texel.a > 0.0 ? dot(texel.rgb, LUMA) / texel.a : 0.0;
}

#ifdef QUALITY_CHECKS
const float CHECK_TOLERANCE = 1.005; // FalseColor::kTolerance
const mat3 BT709_TO_P3 = mat3(0.8224620, 0.0331942, 0.0170826,
                              0.1775380, 0.9668058, 0.0723974,
                              0.0, 0.0, 0.9105199);

// The brightest luminance under the device pixel centred at `uv` of `image`, `size` texels large, which covers
// `span` of them along each axis: at a reduced view a highlight of one pixel keeps its zone instead of thinning
// into its surroundings. Every texel whose centre lies in the pixel, each in one pixel only, down to a view of
// 4:1; below it the same on the mipmap that brings the pixel back within 4 by 4. -1 in a view not reduced:
// what the pixel shows is its texel.
float brightestAt(sampler2DArray image, float layer, vec2 uv, vec2 size, vec2 span)
{
    float reduced = max(span.x, span.y);
    if (reduced < 1.001)
        return -1.0;
    float level = reduced > 4.001 ? ceil(log2(reduced / 4.0)) : 0.0;
    vec2 levelSize = max(floor(size / exp2(level)), vec2(1.0));
    vec2 covered = span * levelSize / size;
    vec2 first = ceil(uv * levelSize - 0.5 * covered - 0.5);
    vec2 end = uv * levelSize + 0.5 * covered - 0.5;
    float brightest = -1.0;
    for (int j = 0; j < 4; ++j) {
        for (int i = 0; i < 4; ++i) {
            vec2 t = first + vec2(float(i), float(j));
            if (all(lessThan(t, end)) && all(greaterThanEqual(t, vec2(0.0))) && all(lessThan(t, levelSize)))
                brightest = max(brightest, max(luminanceOf(textureLod(image, vec3((t + 0.5) / levelSize, layer), level)), 0.0));
        }
    }
    return brightest;
}

// The two images' at this pixel, worked out once (main()): every quad shows the view at its own pixel.
float firstBrightest = -1.0;
float secondBrightest = -1.0;

void findBrightest(vec2 p)
{
    if (checks.x < 0.5)
        return;
    vec2 d = p - imageRect.xy;
    firstBrightest = brightestAt(tex, gainMix.y, uvMap.xy + d.x * uvMap.zw + d.y * uvMapY.xy, checksSize.xy,
                                 (abs(uvMap.zw) + abs(uvMapY.xy)) * checksSize.xy);
    if (compare.x < 0.5)
        return;
    d = p - secondRect.xy;
    secondBrightest = brightestAt(secondTex, gainMix.w, secondUvMap.xy + d.x * secondUvMap.zw + d.y * secondUvMapY.xy,
                                  checksSize.zw, (abs(secondUvMap.zw) + abs(secondUvMapY.xy)) * checksSize.zw);
}

// Whether a colour (straight, linear BT.709) lies outside the Gamut Warning's gamut: FalseColor::outsideGamut().
bool outsideGamut(vec3 rgb)
{
    vec3 c = checks.y > 2.5 ? BT709_TO_BT2020 * rgb : checks.y > 1.5 ? BT709_TO_P3 * rgb : rgb;
    float largest = max(max(c.r, c.g), max(c.b, 0.0));
    return min(c.r, min(c.g, c.b)) < -(0.001 * largest + 0.000001);
}

// The colour of a luminance's zone, sRGB-encoded: FalseColor::zoneOf() and zoneColour().
vec3 zoneColour(float luminance)
{
    float nits = luminance * 203.0;
    if (nits > 4000.0 * CHECK_TOLERANCE)
        return vec3(215.0, 25.0, 28.0) / 255.0;
    if (nits > 1000.0 * CHECK_TOLERANCE)
        return vec3(255.0, 138.0, 0.0) / 255.0;
    if (nits > 203.0 * CHECK_TOLERANCE)
        return vec3(255.0, 214.0, 10.0) / 255.0;
    return srgbEncodeExtended(vec3(clamp(luminance, 0.0, 1.0)));
}

// As shadeAt() for the view of an image at the device pixel `p`, with the checks that are on, of `measured`, what
// the image holds there; `brightest` the luminance False Color shows (brightestAt()).
vec3 viewed(vec4 texel, vec4 measured, float brightest, vec3 under, float scale, vec2 p)
{
    bool striped = checks.y > 0.5 && outsideGamut(measured.a > 0.0 ? measured.rgb / measured.a : vec3(0.0))
                   && mod(p.x - p.y, checks.z) < 0.375 * checks.z;
    if (checks.x < 0.5 && !striped)
        return shadeAt(texel, under, scale);
    vec3 colour = vec3(0.0, 213.0, 255.0) / 255.0;
    if (!striped) {
        colour = zoneColour(brightest);
        if (brightest * scale > adjust.z * CHECK_TOLERANCE && mod(p.x + p.y, checks.z) < 0.5 * checks.z)
            colour *= 0.45;
    }
    return srgbDecodeExtended(colour) * adjust.w * texel.a + under * (1.0 - texel.a);
}
#else
vec3 viewed(vec4 texel, vec4 measured, float brightest, vec3 under, float scale, vec2 p)
{
    return shadeAt(texel, under, scale);
}
#endif

// What the image shows at texture coordinates `uv`, at the device pixel `p`: linear, output units, before
// the encoding.
vec3 displayed(vec2 uv, vec2 p)
{
    // The image; where the zoom's detail covers it, the detail (D-93). Both are read on every
    // pixel, so the image's mipmaps get well-defined derivatives.
    vec4 texel = shownAt(tex, uv, gainMix.x, 0);
    vec2 duv = (uv - detailRect.xy) / max(detailRect.zw, vec2(1e-9));
    vec4 fine = texture(detail, duv);
    bool finer = detailRect.z > 0.0 && all(greaterThanEqual(duv, vec2(0.0))) && all(lessThanEqual(duv, vec2(1.0)));
    if (finer)
        texel = fine;
    vec4 measured = texel;
    float brightest = 0.0;
#ifdef QUALITY_CHECKS
    vec4 content = texture(tex, vec3(uv, gainMix.y));
    if (!finer)
        measured = content;
    brightest = finer || firstBrightest < 0.0 ? luminanceOf(measured) : firstBrightest; // the detail is at the scale shown
#endif
    // The checkerboard only chooses what lies underneath; color::applyOutputStage()
    // composites over the plain background, which is what the harness checks.
    vec3 under = background.rgb;
    if (checker.z > 0.5) {
        vec2 cell = floor(uv * checker.xy); // float maths: legacy GLSL targets lack integer '&'
        if (mod(cell.x + cell.y, 2.0) >= 1.0)
            under = checkerColour.rgb;
    }
    return viewed(texel, measured, brightest, under, adjust.y, p);
}

bool within(vec2 p, vec4 r)
{
    // Pixel centres on the top or left edge are in, on the bottom or right edge out, as the
    // rasteriser decides for the image quad.
    return r.z > 0.0 && p.x >= r.x && p.x < r.x + r.z && p.y >= r.y && p.y < r.y + r.w;
}

// The color picker's checks: what shows where there is no image, and under translucent colours.
vec3 pickerChecks(vec2 p)
{
    vec2 cell = floor(p / loupeCentre.w);
    return mod(cell.x + cell.y, 2.0) >= 1.0 ? checkerColour.rgb : background.rgb;
}

// One texel at its centre, unfiltered and from the full-size level (textureLod: these pixels are
// not the image's own neighbours), over the checks; the checks alone outside the image. The second
// image's while the loupe reads it (D-140).
vec3 pickerTexel(vec2 uv, vec3 under)
{
    bool second = compare.w > 0.5;
    vec4 texel = second ? shownTexel(secondTex, uv, gainMix.z, 6) : shownTexel(tex, uv, gainMix.x, 0);
    bool inside = all(greaterThanEqual(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0)));
    return inside ? shadeAt(texel, under, second ? compare.y : adjust.y) : under;
}

// The color picker's loupe and swatches at `p`; alpha 0 outside them.
vec4 picker(vec2 p)
{
    if (loupeRect.z <= 0.0)
        return vec4(0.0);
    vec3 under = pickerChecks(p);
    if (within(p, loupeRect)) {
        vec2 square = floor((p - loupeRect.xy) / (loupeRect.zw / loupeCentre.z)) - floor(loupeCentre.z / 2.0);
        return vec4(pickerTexel(loupeCentre.xy + square.x * loupeStep.xy + square.y * loupeStep.zw, under), 1.0);
    }
    if (within(p, currentRect))
        return vec4(pickerTexel(loupeCentre.xy, under), 1.0);
    if (within(p, pickedRect))
        return vec4(pickedColour.a < 0.0 ? under : shade(pickedColour, under), 1.0);
    return vec4(0.0);
}

vec3 overUi(vec3 under, vec4 ui, bool present);

// The cut of `parts` along an axis of `length` pixels from `start` nearest the pixel centre `x`: 1 when
// its line, `width` whole pixels about the cut, covers x; the cuts at the edges have none.
float onCut(float x, float start, float length, float parts, float width)
{
    float k = clamp(floor((x - start) / length * parts + 0.5), 1.0, parts - 1.0);
    float first = floor(start + k * length / parts - 0.5 * width + 0.5); // the line's first pixel column (row)
    return x >= first && x < first + width ? 1.0 : 0.0;
}

// The grid lines (D-132) over the image at `p` (a pixel centre), which lies at `rect` (the second image
// at its own, D-140): dashes of grid.z pixels, white and black in turn from the image's top (a column) or
// left edge (a row), as the interface draws them (white at SDR white); a column where both cross.
vec3 gridded(vec2 p, vec3 rgb, vec4 rect)
{
    if (grid.x < 2.0 || !within(p, rect))
        return rgb;
    float along;
    if (onCut(p.x, rect.x, rect.z, grid.x, grid.y) > 0.5)
        along = p.y - rect.y;
    else if (onCut(p.y, rect.y, rect.w, grid.x, grid.y) > 0.5)
        along = p.x - rect.x;
    else
        return rgb;
    float white = mod(floor(along / grid.z), 2.0) < 1.0 ? 1.0 : 0.0;
    return overUi(rgb, vec4(vec3(white), 1.0), true);
}

// Coverage of the band from radius a to b at the distance r, its edges antialiased over a pixel.
float band(float r, float a, float b)
{
    return clamp(r - a + 0.5, 0.0, 1.0) * clamp(b - r + 0.5, 0.0, 1.0);
}

// What the second image shows at its texture coordinates `uv` (the A/B comparison, D-140), as displayed()
// for the image: without interpolation, its texel's centre from the full-size level.
vec3 secondDisplayed(vec2 uv, vec2 p)
{
    vec2 size = max(secondSize.xy, vec2(1.0));
    vec4 texel = shownAt(secondTex, uv, gainMix.z, 6); // on every pixel, so its mipmaps get well-defined derivatives
    vec2 centre = (floor(uv * size) + 0.5) / size;
    if (compare.z > 0.5)
        texel = shownTexel(secondTex, centre, gainMix.z, 6);
    vec3 under = background.rgb;
    if (secondUvMapY.z > 0.0) {
        vec2 cell = floor(uv * secondUvMapY.zw);
        if (mod(cell.x + cell.y, 2.0) >= 1.0)
            under = checkerColour.rgb;
    }
    vec4 measured = texel;
    float brightest = 0.0;
#ifdef QUALITY_CHECKS
    measured = texture(secondTex, vec3(uv, gainMix.w));
    if (compare.z > 0.5)
        measured = textureLod(secondTex, vec3(centre, gainMix.w), 0.0);
    brightest = secondBrightest < 0.0 ? luminanceOf(measured) : secondBrightest;
#endif
    return viewed(texel, measured, brightest, under, compare.y, p);
}

// ICtCp (ITU-R BT.2100) of linear BT.709 `rgb` in working units (1.0 = 203 cd/m², ITU-R BT.2408), with T
// and P as ITU-R BT.2124 scales them (T = Ct / 2): Comparison::deltaEItp()'s terms, in lockstep.
vec3 itp(vec3 rgb)
{
    vec3 nits = max(BT709_TO_BT2020 * rgb, vec3(0.0)) * 203.0;
    vec3 lms = vec3(dot(vec3(1688.0, 2146.0, 262.0), nits), dot(vec3(683.0, 2951.0, 462.0), nits),
                    dot(vec3(99.0, 309.0, 3688.0), nits)) / 4096.0;
    vec3 e = pqEncode(lms);
    return vec3(0.5 * e.x + 0.5 * e.y, 0.5 * (6610.0 * e.x - 13613.0 * e.y + 7003.0 * e.z) / 4096.0,
                (17933.0 * e.x - 17390.0 * e.y - 543.0 * e.z) / 4096.0);
}

// The colour of a difference's band, sRGB-encoded: Comparison::bandColour(Comparison::band()), in lockstep.
vec3 bandColour(float deltaE)
{
    if (deltaE < 1.0)
        return vec3(58.0) / 255.0;
    if (deltaE < 2.0)
        return vec3(48.0, 96.0, 192.0) / 255.0;
    if (deltaE < 4.0)
        return vec3(31.0, 158.0, 137.0) / 255.0;
    if (deltaE < 8.0)
        return vec3(110.0, 206.0, 88.0) / 255.0;
    if (deltaE < 16.0)
        return vec3(253.0, 231.0, 37.0) / 255.0;
    return vec3(232.0, 56.0, 46.0) / 255.0; // and anything that is not a number
}

// The colour difference at `p` (D-140): the image's texel there, at its centre and from the full-size
// level, against the second at the same place (at its texel's centre when both lie on one grid, else
// interpolated: resampled to the image's grid), as ΔE_ITP (ITU-R BT.2124) on the content, the larger of
// the two over black (premultiplied) and over SDR white (plus 1 - alpha; the owner, D-163), before exposure
// and the output stage: Comparison::difference(), in lockstep; shown in its band's colour as the interface's
// colours are, at SDR white: black where the two hold the same values. The background where the second has
// none.
vec3 differenceAt(vec2 p)
{
    vec2 d = p - imageRect.xy;
    vec2 uv = uvMap.xy + d.x * uvMap.zw + d.y * uvMapY.xy;
    vec2 size = max(secondSize.zw, vec2(1.0));
    vec2 centre = (floor(uv * size) + 0.5) / size;
    vec2 uvB = firstToSecond.xy + centre.x * firstToSecond.zw + centre.y * firstToSecondY.xy;
    vec2 sizeB = max(secondSize.xy, vec2(1.0));
    if (firstToSecondY.z > 0.5)
        uvB = (floor(uvB * sizeB) + 0.5) / sizeB;
    vec4 a = textureLod(tex, vec3(centre, gainMix.y), 0.0); // the HDR version of an image with a gain map (D-183)
    vec4 b = textureLod(secondTex, vec3(uvB, gainMix.w), 0.0);
    if (!(all(greaterThanEqual(uvB, vec2(0.0))) && all(lessThan(uvB, vec2(1.0)))))
        return outside.rgb;
    vec3 colour = vec3(0.0);
    if (any(notEqual(a, b))) {
        float deltaE = length(itp(a.rgb) - itp(b.rgb));
        if (a.a != 1.0 || b.a != 1.0) {
            float overWhite = length(itp(a.rgb + (1.0 - a.a)) - itp(b.rgb + (1.0 - b.a)));
            deltaE = deltaE < overWhite ? overWhite : deltaE; // std::max()'s order
        }
        colour = bandColour(720.0 * deltaE);
    }
    return overUi(vec3(0.0), vec4(colour, 1.0), true);
}

// What sets a line in the interface's grey apart from any image, premultiplied at `alpha`: the other end
// of the greys, black beside the dark theme's light grey, white beside the light theme's dark one (D-164).
vec4 edgeOf(float grey, float alpha)
{
    return vec4(vec3(grey < 0.5 ? alpha : 0.0), alpha);
}

// The divider between the two images (D-140) over `rgb` at `p` (a pixel centre): a line in the interface's
// grey with an edge on either side (edgeOf()), and its round handle, the same grey, outlined, with two
// arrows in the edge's colour.
vec3 divided(vec2 p, vec3 rgb)
{
    if (divider.x < 0.0)
        return rgb;
    float dx = abs(p.x - divider.x), halfWidth = 0.5 * divider.y;
    if (dx < halfWidth + dividerLook.z && p.y >= dividerSpan.x && p.y < dividerSpan.y)
        rgb = overUi(rgb, dx < halfWidth ? vec4(vec3(dividerLook.x), 1.0) * dividerLook.y : edgeOf(dividerLook.x, 0.6), true);
    if (divider.z <= 0.0)
        return rgb;
    vec2 q = p - divider.xw;
    float r = length(q), radius = divider.z;
    if (r > radius + dividerLook.z + 1.0)
        return rgb;
    rgb = overUi(rgb, edgeOf(dividerLook.x, 0.6 * band(r, radius, radius + dividerLook.z)), true);
    float disc = clamp(radius - r + 0.5, 0.0, 1.0) * dividerLook.y;
    rgb = overUi(rgb, vec4(vec3(dividerLook.x * disc), disc), true);
    // An arrow to each side: a right-angled triangle from 0.2 to 0.6 of the radius out, as tall as long.
    float along = abs(q.x) - 0.2 * radius, reach = 0.4 * radius;
    float inside = min(along, (reach - along - abs(q.y)) * 0.70710678);
    float arrow = clamp(inside + 0.5, 0.0, 1.0);
    return overUi(rgb, edgeOf(dividerLook.x, 0.75 * arrow), true);
}

// The two images at `p` (the A/B comparison, D-140): the second where it lies within its clip, else the
// image where it lies within its own, else the window's background; or, for the difference, their colour
// difference within the image's clip; the grid lines over each image, the divider over both.
vec3 compared(vec2 p)
{
    // Both textures are read on every pixel (their mipmaps' derivatives); the clips choose.
    vec2 d = p - imageRect.xy;
    vec3 first = displayed(uvMap.xy + d.x * uvMap.zw + d.y * uvMapY.xy, p);
    vec2 e = p - secondRect.xy;
    vec3 other = secondDisplayed(secondUvMap.xy + e.x * secondUvMap.zw + e.y * secondUvMapY.xy, p);
    vec3 rgb = outside.rgb;
    if (compare.x > 1.5) {
        if (within(p, firstClip) && within(p, imageRect))
            rgb = gridded(p, differenceAt(p), imageRect);
    } else if (within(p, secondClip) && within(p, secondRect)) {
        rgb = gridded(p, other, secondRect);
    } else if (within(p, firstClip) && within(p, imageRect)) {
        rgb = gridded(p, first, imageRect);
    }
    return divided(p, rgb);
}

// The image, or the window's background beyond it, as the view shows it at `p` (device pixels), the
// grid lines over the image; the two images while they are compared (D-140).
vec3 viewAt(vec2 p)
{
    if (compare.x > 0.5)
        return compared(p);
    vec2 d = p - imageRect.xy;
    vec3 rgb = displayed(uvMap.xy + d.x * uvMap.zw + d.y * uvMapY.xy, p);
    return within(p, imageRect) ? gridded(p, rgb, imageRect) : outside.rgb;
}

// What the magnifier shows at the device pixel `p`, where it enlarges the point `q` of the view: each
// texel a square (its centre, from the full-size level: these pixels are not the view's neighbours), or
// the zoom's detail where it covers that point (D-126), through the image's output stage.
vec3 lensView(vec2 q, vec2 p)
{
    vec2 dq = q - imageRect.xy;
    vec2 uv = uvMap.xy + dq.x * uvMap.zw + dq.y * uvMapY.xy;
    vec2 size = max(lensTexture.xy, vec2(1.0));
    vec2 texel = (floor(uv * size) + 0.5) / size;
    vec3 under = background.rgb;
    if (checker.z > 0.5) {
        vec2 cell = floor(texel * checker.xy);
        if (mod(cell.x + cell.y, 2.0) >= 1.0)
            under = checkerColour.rgb;
    }
    vec2 duv = (uv - detailRect.xy) / max(detailRect.zw, vec2(1e-9));
    bool fine = detailRect.z > 0.0 && all(greaterThanEqual(duv, vec2(0.0))) && all(lessThanEqual(duv, vec2(1.0)));
    vec2 detailSize = max(lensTexture.zw, vec2(1.0));
    vec2 detailTexel = (floor(duv * detailSize) + 0.5) / detailSize;
    vec4 seen = fine ? textureLod(detail, detailTexel, 0.0) : shownTexel(tex, texel, gainMix.x, 0);
    vec4 measured = seen;
#ifdef QUALITY_CHECKS
    if (!fine)
        measured = textureLod(tex, vec3(texel, gainMix.y), 0.0);
#endif
    return within(q, imageRect) ? viewed(seen, measured, luminanceOf(measured), under, adjust.y, p) : outside.rgb;
}

// The same while two images are compared (D-140): the image whose clip holds the lens's centre, as the view
// shows it there (beyond its rectangle, the window's background; never the other image, hidden there), the
// second's texels squares as the image's; or their difference, already one colour per texel of the image.
vec3 lensCompared(vec2 q, vec2 p)
{
    if (compare.x > 1.5)
        return within(q, imageRect) ? differenceAt(q) : outside.rgb;
    if (!within(lens.xy, secondClip))
        return within(lens.xy, firstClip) ? lensView(q, p) : outside.rgb;
    vec2 e = q - secondRect.xy;
    vec2 uv = secondUvMap.xy + e.x * secondUvMap.zw + e.y * secondUvMapY.xy;
    vec2 size = max(secondSize.xy, vec2(1.0));
    vec2 texel = (floor(uv * size) + 0.5) / size;
    vec3 under = background.rgb;
    if (secondUvMapY.z > 0.0) {
        vec2 cell = floor(texel * secondUvMapY.zw);
        if (mod(cell.x + cell.y, 2.0) >= 1.0)
            under = checkerColour.rgb;
    }
    vec4 seen = shownTexel(secondTex, texel, gainMix.z, 6);
    vec4 measured = seen;
#ifdef QUALITY_CHECKS
    measured = textureLod(secondTex, vec3(texel, gainMix.w), 0.0);
#endif
    return within(q, secondRect) ? viewed(seen, measured, luminanceOf(measured), under, compare.y, p) : outside.rgb;
}

// The magnifier (D-125) at `p` over `rgb`, what the view shows there: within the lens, the point of
// the view it enlarges, each texel a square (its centre, from the full-size level: these pixels are
// not the view's neighbours), or the zoom's detail where it covers that point (an SVG drawn again at
// the scale shown, finer than its texture), each of its texels a square likewise (D-126), through the
// image's output stage; at its edge a ring in the interface's grey with a line outside it in the edge's
// colour (edgeOf()), seen over any image.
vec3 lensed(vec2 p, vec3 rgb)
{
    if (lens.w <= 0.0)
        return rgb;
    vec2 d = p - lens.xy;
    float r = length(d);
    if (r > lens.z + lensRing.w + 1.0)
        return rgb;
    vec2 q = lens.xy + d / lens.w;
    vec3 inner = compare.x > 0.5 ? lensCompared(q, p) : lensView(q, p);
    rgb = mix(rgb, inner, clamp(lens.z - r + 0.5, 0.0, 1.0));
    rgb = overUi(rgb, edgeOf(lensRing.y, 0.6 * band(r, lens.z, lens.z + lensRing.w)), true);
    float ring = band(r, lens.z - lensRing.x, lens.z) * lensRing.z;
    return overUi(rgb, vec4(vec3(lensRing.y * ring), ring), true);
}

vec3 encodeOutput(vec3 rgb)
{
    if (modes.x == MODE_SCRGB)
        return rgb; // negative components keep colours outside BT.709
    if (modes.x == MODE_PQ)
        return pqEncode(max(BT709_TO_BT2020 * rgb, vec3(0.0)));
    return srgbEncodeExtended(clamp(rgb, 0.0, 1.0));
}

// A UI pixel over `under` as SDR shows it (D-49): blended in sRGB-encoded values relative to
// SDR white (adjust.w: the interface's, never the image's own scale), whatever the output; brighter
// content underneath follows the same curve.
vec3 overUi(vec3 under, vec4 ui, bool present)
{
    if (!present)
        return under;
    vec3 encoded = ui.rgb + srgbEncodeExtended(under / adjust.w) * (1.0 - ui.a);
    return srgbDecodeExtended(encoded) * adjust.w;
}

void main()
{
    vec2 p = vec2(gl_FragCoord.x, modes.w != 0 ? uvMapY.z - gl_FragCoord.y : gl_FragCoord.y);
#ifdef QUALITY_CHECKS
    findBrightest(p);
#endif
    if (v_texcoord.x > -0.5) { // the image quad: coordinates in [0, 1]
        fragColor = vec4(encodeOutput(gridded(p, displayed(v_texcoord, p), imageRect)), 1.0);
        return;
    }
    // Overlay quad number `layer` (its texture coordinates carry -1 - layer); after the eleven layers,
    // the magnifier's quad (D-125), drawn over the image and under every layer, and, while two images are
    // compared, the window's quad that draws them in place of the image quad (D-140).
    int layer = int(-v_texcoord.x + 0.5) - 1;
    // Every texture is read on every pixel of the quad (the same branch for all of them, so the
    // image's mipmaps get well-defined derivatives); the rectangles choose what counts.
    vec3 rgb = lensed(p, viewAt(p));
    if (layer >= 11) {
        fragColor = vec4(encodeOutput(rgb), 1.0);
        return;
    }
    vec4 ui0 = texture(overlay0, (p - layers[0].xy) / max(layers[0].zw, vec2(1.0)));
    vec4 ui1 = texture(overlay1, (p - layers[1].xy) / max(layers[1].zw, vec2(1.0)));
    vec4 ui2 = texture(overlay2, (p - layers[2].xy) / max(layers[2].zw, vec2(1.0)));
    vec4 ui3 = texture(overlay3, (p - layers[3].xy) / max(layers[3].zw, vec2(1.0)));
    vec4 ui4 = texture(overlay4, (p - layers[4].xy) / max(layers[4].zw, vec2(1.0)));
    vec4 ui5 = texture(overlay5, (p - layers[5].xy) / max(layers[5].zw, vec2(1.0)));
    vec4 ui6 = texture(overlay6, (p - layers[6].xy) / max(layers[6].zw, vec2(1.0)));
    vec4 ui7 = texture(overlay7, (p - layers[7].xy) / max(layers[7].zw, vec2(1.0)));
    vec4 ui8 = texture(overlay8, (p - layers[8].xy) / max(layers[8].zw, vec2(1.0)));
    vec4 ui9 = texture(overlay9, (p - layers[9].xy) / max(layers[9].zw, vec2(1.0)));
    vec4 ui10 = texture(overlay10, (p - layers[10].xy) / max(layers[10].zw, vec2(1.0)));
    rgb = overUi(rgb, ui0, layer >= 0 && within(p, layers[0]));
    rgb = overUi(rgb, ui1, layer >= 1 && within(p, layers[1]));
    // The color picker's panel (layer 2) shows the image's colours in its holes.
    vec4 picked = picker(p);
    if (layer >= 2 && picked.a > 0.5 && within(p, layers[2]))
        rgb = picked.rgb;
    rgb = overUi(rgb, ui2, layer >= 2 && within(p, layers[2]));
    rgb = overUi(rgb, ui3, layer >= 3 && within(p, layers[3]));
    rgb = overUi(rgb, ui4, layer >= 4 && within(p, layers[4]));
    rgb = overUi(rgb, ui5, layer >= 5 && within(p, layers[5]));
    rgb = overUi(rgb, ui6, layer >= 6 && within(p, layers[6]));
    rgb = overUi(rgb, ui7, layer >= 7 && within(p, layers[7]));
    rgb = overUi(rgb, ui8, layer >= 8 && within(p, layers[8]));
    rgb = overUi(rgb, ui9, layer >= 9 && within(p, layers[9]));
    rgb = overUi(rgb, ui10, layer >= 10 && within(p, layers[10]));
    fragColor = vec4(encodeOutput(rgb), 1.0);
}
