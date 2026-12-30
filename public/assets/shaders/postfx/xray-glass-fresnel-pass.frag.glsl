#version 300 es
// CORTEXIA Post-FX Shader: X-ray look: rims bright, faces transparent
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
        float d = viewDepth(vUv), gx = viewDepth(vUv + vec2(uTexelSize.x, 0.0)) - viewDepth(vUv - vec2(uTexelSize.x, 0.0)), gy = viewDepth(vUv + vec2(0.0, uTexelSize.y)) - viewDepth(vUv - vec2(0.0, uTexelSize.y));
        float rim = smoothstep(0.0, 0.12, length(vec2(gx, gy))); col = vec3(0.05, 0.09, 0.15) + vec3(0.62, 0.86, 1.0) * (0.12 + 0.88 * rim) * (0.5 + 0.5 * luma(base.rgb));
    }
    fragColor = vec4(clamp(mix(base.rgb, col, clamp(uIntensity, 0.0, 1.0)), 0.0, 1.0), base.a);
}
