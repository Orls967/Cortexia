// CORTEXIA WebGL2 / Three.js — Instanced Neurotransmitter Diffusion Particles (Studio C)
varying vec2 vUv;
varying float vSpreadAlpha;
uniform float uSpread;
void main() {
  vUv = uv;
  vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  vSpreadAlpha = clamp(1.0 - 0.35 * uSpread, 0.45, 1.0);
  gl_Position = projectionMatrix * mvPos;
}
