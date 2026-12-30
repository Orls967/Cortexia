// CORTEXIA — WCAG High-Contrast Selection Halo Fragment (Studios A-D)
// Uniforms: uOutlineColor (vec3 #38BDF8 or #F59E0B), uPulse (float)
precision highp float;
uniform vec3 uOutlineColor;
uniform float uPulse;
void main() {
  float alpha = clamp(0.75 + 0.20 * sin(uPulse), 0.55, 1.0);
  gl_FragColor = vec4(uOutlineColor, alpha);
}
