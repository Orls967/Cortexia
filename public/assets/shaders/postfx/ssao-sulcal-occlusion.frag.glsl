#version 300 es
// CORTEXIA Post-FX Shader: Darker folds and gaps, from the depth picture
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
        float d = viewDepth(vUv), occ = 0.0;
        for (int i = 0; i < 24; i++) { float a = float(i) * 2.399963, q = sqrt((float(i) + 0.5) / 24.0) * 18.0; float dz = d - viewDepth(vUv + vec2(cos(a), sin(a)) * q * uTexelSize); occ += smoothstep(0.02, 0.18, dz) * (1.0 - smoothstep(0.5, 1.4, dz)); }
        col = base.rgb * (1.0 - 1.3 * occ / 24.0);
    }
    fragColor = vec4(clamp(mix(base.rgb, col, clamp(uIntensity, 0.0, 1.0)), 0.0, 1.0), base.a);
}
