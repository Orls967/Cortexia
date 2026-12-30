#version 300 es
// CORTEXIA Post-FX Shader: Soft glow around bright parts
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
    vec3 glow = vec3(0.0); float sum = 0.0;
    for (int i = -6; i <= 6; i++) for (int j = -6; j <= 6; j++) {
        float w = exp(-float(i * i + j * j) / 18.0); vec3 c = texture(uSceneTex, vUv + vec2(i, j) * uTexelSize * 2.0).rgb;
        glow += c * smoothstep(0.45, 0.85, max(c.r, max(c.g, c.b))) * w; sum += w;
    }
    col = base.rgb + 2.2 * glow / sum;
    fragColor = vec4(clamp(mix(base.rgb, col, clamp(uIntensity, 0.0, 1.0)), 0.0, 1.0), base.a);
}
