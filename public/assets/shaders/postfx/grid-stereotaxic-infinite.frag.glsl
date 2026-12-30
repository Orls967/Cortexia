#version 300 es
// CORTEXIA Post-FX Shader: Measuring grid behind the model, anti-aliased
precision highp float;
in vec2 vUv;
uniform sampler2D uSceneTex;
uniform sampler2D uDepthTex;
uniform float uIntensity;
uniform vec2 uScaleMm;
out vec4 fragColor;
float lines(vec2 p) { vec2 g = abs(fract(p - 0.5) - 0.5) / fwidth(p); return 1.0 - min(min(g.x, g.y), 1.0); }
void main() {
    vec4 base = texture(uSceneTex, vUv);
    vec2 coord = (vUv - 0.5) * uScaleMm;
    float line = max(lines(coord) * 0.3, lines(coord / 10.0) * 0.7);
    float behind = texture(uDepthTex, vUv).r > 0.99999 ? 1.0 : 0.0;
    fragColor = vec4(mix(base.rgb, vec3(0.22, 0.74, 0.97), line * behind * uIntensity), base.a);
}
