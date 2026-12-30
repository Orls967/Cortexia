#version 300 es
// CORTEXIA Post-FX Shader: Anti-Aliased Infinite MNI152 Millimeter Reference Floor Grid
precision highp float;
in vec2 vUv;
uniform vec2 uScaleMm;
out vec4 fragColor;
void main() {
    vec2 coord = vUv * uScaleMm;
    vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);
    vec3 col = mix(vec3(0.039, 0.055, 0.090), vec3(0.22, 0.74, 0.97), line * 0.45);
    fragColor = vec4(col, 1.0);
}
