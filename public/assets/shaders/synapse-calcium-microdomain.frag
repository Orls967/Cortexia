// CORTEXIA — Presynaptic Ca2+ Microdomain Radial Diffusion Shader (Studio C)
// Uniforms: uCalciumConc (float 0..1), uCenter (vec3), uDecayRadius (float), uGlowColor (vec3)
precision highp float;
uniform float uCalciumConc;
uniform vec3 uCenter;
uniform float uDecayRadius;
uniform vec3 uGlowColor;
varying vec3 vWorldPos;
void main() {
  float d = length(vWorldPos - uCenter);
  float atten = exp(-pow(d / max(0.05, uDecayRadius), 2.0));
  float alpha = clamp(atten * uCalciumConc * 0.85, 0.0, 0.85);
  gl_FragColor = vec4(uGlowColor * (0.8 + 0.6 * atten), alpha);
}
