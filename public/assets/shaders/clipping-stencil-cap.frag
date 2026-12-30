// CORTEXIA — Stencil-Buffered Cross-Section Anatomical Hatching Cap (Studio A)
// Uniforms: uCapColor (vec3), uHatchColor (vec3), uHatchFreq (float)
precision highp float;
uniform vec3 uCapColor;
uniform vec3 uHatchColor;
uniform float uHatchFreq;
varying vec3 vWorldPos;
void main() {
  float diag = sin((vWorldPos.x + vWorldPos.y + vWorldPos.z) * uHatchFreq);
  float hatch = smoothstep(0.86, 0.96, diag) * 0.22;
  vec3 col = mix(uCapColor, uHatchColor, hatch);
  gl_FragColor = vec4(col, 1.0);
}
