// CORTEXIA — AMPA / NMDA / GABA_A Opening Emissive Shader (Studio C)
// Uniforms: uOpenFraction (float 0..1), uBaseColor (vec3), uIonColor (vec3), uTime (float)
precision highp float;
uniform float uOpenFraction;
uniform vec3 uBaseColor;
uniform vec3 uIonColor;
uniform float uTime;
varying vec3 vNormalView;
varying vec3 vViewPos;
void main() {
  vec3 N = normalize(vNormalView);
  vec3 V = normalize(vViewPos);
  float rim = pow(clamp(1.0 - abs(dot(N, V)), 0.0, 1.0), 2.2);
  float shimmer = 0.75 + 0.25 * sin(uTime * 6.0);
  vec3 col = mix(uBaseColor, uIonColor, clamp(uOpenFraction * (0.55 + 0.45 * rim) * shimmer, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
}
