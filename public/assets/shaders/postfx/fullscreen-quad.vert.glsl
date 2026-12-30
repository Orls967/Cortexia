#version 300 es
// CORTEXIA Post-FX Shader: Minimal Fullscreen Post-Processing Triangle Vertex Shader
precision highp float;
out vec2 vUv;
void main() {
    vec2 pos = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    vUv = pos;
    gl_Position = vec4(pos * 2.0 - 1.0, 0.0, 1.0);
}
