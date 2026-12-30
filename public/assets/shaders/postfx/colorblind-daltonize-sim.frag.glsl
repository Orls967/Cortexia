#version 300 es
// CORTEXIA Post-FX Shader: Simulation of colour vision without red, green or blue cones
precision highp float;
in vec2 vUv;
uniform sampler2D uSceneTex;
uniform int uMode; // 0=Off, 1=Protanopia, 2=Deuteranopia, 3=Tritanopia
out vec4 fragColor;
void main() {
    vec4 src = texture(uSceneTex, vUv);
    vec3 rgb = src.rgb;
    mat3 sim = mat3(1.0);
    if (uMode == 1) sim = mat3(0.567,0.433,0.0, 0.558,0.442,0.0, 0.0,0.242,0.758);
    else if (uMode == 2) sim = mat3(0.625,0.375,0.0, 0.70,0.30,0.0, 0.0,0.30,0.70);
    else if (uMode == 3) sim = mat3(0.95,0.05,0.0, 0.0,0.433,0.567, 0.0,0.475,0.525);
    vec3 outCol = (uMode == 0) ? rgb : clamp(rgb * sim, 0.0, 1.0);
    fragColor = vec4(outCol, src.a);
}
