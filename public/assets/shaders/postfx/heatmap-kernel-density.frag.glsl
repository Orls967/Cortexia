#version 300 es
// CORTEXIA Post-FX Shader: Density of visible parts, smoothed with a Gaussian kernel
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
vec3 heat(float t) { return clamp(vec3(1.6 * t - 0.2, 1.8 * t - 0.8, 0.45 + 0.9 * t * (1.0 - t) - 0.45 * t), 0.0, 1.0); }
void main() {
    vec4 base = texture(uSceneTex, vUv);
    vec3 col = base.rgb;
    float sum = 0.0, all = 0.0;
    for (int i = -7; i <= 7; i++) for (int j = -7; j <= 7; j++) {
        float w = exp(-float(i * i + j * j) / 24.0); vec2 p = vUv + vec2(i, j) * uTexelSize * 4.0;
        sum += w * (empty(p) ? 0.0 : 1.0); all += w;
    }
    float t = sum / all; if (t > 0.02) col = heat(t);
    fragColor = vec4(clamp(mix(base.rgb, col, clamp(uIntensity, 0.0, 1.0)), 0.0, 1.0), base.a);
}
