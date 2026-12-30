// CORTEXIA WebGL2 / Three.js — High-Contrast Accessible Selection Halo (Studios A-D)
uniform float uOutlineWidth;
void main() {
  vec3 extruded = position + normalize(normal) * uOutlineWidth;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(extruded, 1.0);
}
