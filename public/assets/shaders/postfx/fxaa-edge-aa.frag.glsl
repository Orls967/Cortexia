#version 300 es
// CORTEXIA Post-FX Shader: Fast smoothing of jagged edges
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
    float n = luma(texture(uSceneTex, vUv + vec2(0.0, uTexelSize.y)).rgb), s = luma(texture(uSceneTex, vUv - vec2(0.0, uTexelSize.y)).rgb);
    float e = luma(texture(uSceneTex, vUv + vec2(uTexelSize.x, 0.0)).rgb), w = luma(texture(uSceneTex, vUv - vec2(uTexelSize.x, 0.0)).rgb), m = luma(base.rgb);
    float hi = max(m, max(max(n, s), max(e, w))), lo = min(m, min(min(n, s), min(e, w)));
    if (hi - lo > max(0.03, hi * 0.08)) {
        vec2 dir = normalize(vec2(-(n - s), e - w) + 1e-5) * uTexelSize;
        col = 0.25 * (texture(uSceneTex, vUv + dir * 0.5).rgb + texture(uSceneTex, vUv - dir * 0.5).rgb + texture(uSceneTex, vUv + dir * 1.5).rgb + texture(uSceneTex, vUv - dir * 1.5).rgb);
    }
    fragColor = vec4(clamp(mix(base.rgb, col, clamp(uIntensity, 0.0, 1.0)), 0.0, 1.0), base.a);
}
