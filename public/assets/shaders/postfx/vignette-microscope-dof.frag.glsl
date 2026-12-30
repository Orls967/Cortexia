#version 300 es
// CORTEXIA Post-FX Shader: Microscope view: sharp in one plane, dark at the rim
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
    float blur = empty(vUv) ? 0.0 : clamp(abs(viewDepth(vUv) - 8.2) * 1.6 - 0.4, 0.0, 5.0); vec3 sum = vec3(0.0);
    for (int i = 0; i < 24; i++) { float a = float(i) * 2.399963, q = sqrt((float(i) + 0.5) / 24.0) * blur; sum += texture(uSceneTex, vUv + vec2(cos(a), sin(a)) * q * uTexelSize).rgb; }
    vec2 c = (vUv - 0.5) * vec2(uTexelSize.y / uTexelSize.x, 1.0); col = sum / 24.0 * (1.0 - smoothstep(0.42, 0.5, length(c)));
    fragColor = vec4(clamp(mix(base.rgb, col, clamp(uIntensity, 0.0, 1.0)), 0.0, 1.0), base.a);
}
