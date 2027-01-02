#version 440

layout(location = 0) in vec2 position; // device pixels, origin top-left
layout(location = 1) in vec2 texcoord;

layout(location = 0) out vec2 v_texcoord;

// Must match image.frag and Renderer::Uniforms, member for member: one block in both stages (an
// OpenGL program links the two stages' blocks of one name only when they are declared alike).
layout(std140, binding = 0) uniform Params {
    mat4 clipCorrection; // pixels -> clip space, includes QRhi::clipSpaceCorrMatrix()
    vec4 adjust;         // x: exposure multiplier, y: output scale, z: output peak, w: the interface's scale
    vec4 tone;           // tone mapping parameters, see image.frag
    vec4 background;     // see image.frag
    vec4 checker;        // see image.frag
    vec4 checkerColour;  // see image.frag
    ivec4 modes;         // see image.frag
    vec4 outside;        // see image.frag
    vec4 imageRect;
    vec4 uvMap;
    vec4 uvMapY;
    vec4 layers[11];
    vec4 detailRect;
    vec4 loupeRect;      // the color picker: see image.frag
    vec4 loupeStep;
    vec4 loupeCentre;
    vec4 currentRect;
    vec4 pickedRect;
    vec4 pickedColour;
    vec4 lens;           // the magnifier: see image.frag
    vec4 lensRing;
    vec4 lensTexture;
    vec4 grid;           // the grid lines: see image.frag
    vec4 compare;        // a second image (the A/B comparison): see image.frag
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
    vec4 checks;         // the quality checks: see image.frag
    vec4 checksSize;
    vec4 clipColour;     // the altered pixels': see image.frag
    vec4 gainMix;        // the gain maps: see image.frag
    vec4 gainMap[12];
};

out gl_PerVertex { vec4 gl_Position; };

void main()
{
    v_texcoord = texcoord;
    gl_Position = clipCorrection * vec4(position, 0.0, 1.0);
}
