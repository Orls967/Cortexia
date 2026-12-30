#version 300 es
// CORTEXIA Post-FX Shader: Diagonal hatching by brightness, like a printed engraving
precision highp float;
in vec2 vUv;
uniform sampler2D uSceneTex;
uniform sampler2D uDepthTex;
uniform float uIntensity;
uniform vec2 uTexelSize;
uniform float uNear;
uniform float uFar;
out vec4 fragColor;
// Distance from the camera in scene units, and the same scaled to 0..1 over the depth of a studio scene.
float viewDepth(vec2 p) { float z = texture(uDepthTex, p).r * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
float depth01(vec2 p) { return clamp((viewDepth(p) - 4.0) / 12.0, 0.0, 1.0); }
bool empty(vec2 p) { return texture(uDepthTex, p).r > 0.99999; }
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
void main() {
    vec4 base = texture(uSceneTex, vUv);
    vec3 col = base.rgb;
    if (!empty(vUv)) {
        vec2 px = vUv / uTexelSize; float l = luma(base.rgb), ink = 0.0;
        ink = max(ink, (1.0 - smoothstep(0.6, 1.4, abs(mod(px.x + px.y, 8.0) - 4.0))) * step(l, 0.75));
        ink = max(ink, (1.0 - smoothstep(0.6, 1.4, abs(mod(px.x - px.y, 8.0) - 4.0))) * step(l, 0.4));
        col = mix(vec3(0.96, 0.95, 0.9), vec3(0.08, 0.1, 0.16), ink);
    } else col = vec3(0.96, 0.95, 0.9);
    fragColor = vec4(clamp(mix(base.rgb, col, clamp(uIntensity, 0.0, 1.0)), 0.0, 1.0), base.a);
}
