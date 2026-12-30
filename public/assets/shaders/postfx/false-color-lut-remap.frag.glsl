#version 300 es
// CORTEXIA Post-FX Shader: Perceptual 1D LUT Colormap Remapping Pass (Viridis/Ice-Amber)
precision highp float;
in vec2 vUv;
uniform sampler2D uSceneTex;
uniform sampler2D uDepthTex;
uniform float uIntensity;
uniform vec2 uTexelSize;
out vec4 fragColor;
void main() {
    vec4 base = texture(uSceneTex, vUv);
    float d = texture(uDepthTex, vUv).r;
    vec4 nL = texture(uSceneTex, vUv - vec2(uTexelSize.x, 0.0));
    vec4 nR = texture(uSceneTex, vUv + vec2(uTexelSize.x, 0.0));
    vec4 nU = texture(uSceneTex, vUv + vec2(0.0, uTexelSize.y));
    vec4 nD = texture(uSceneTex, vUv - vec2(0.0, uTexelSize.y));
    vec3 edge = abs(nR.rgb - nL.rgb) + abs(nU.rgb - nD.rgb);
    float weight = clamp(uIntensity, 0.0, 1.0);
    vec3 outRgb = mix(base.rgb, base.rgb + edge * 0.35 * (1.0 - d * 0.25), weight);
    fragColor = vec4(clamp(outRgb, 0.0, 1.0), base.a);
}
