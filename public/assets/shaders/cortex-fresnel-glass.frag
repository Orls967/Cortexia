// CORTEXIA — Translucent Outer Cortex Fresnel Rim Shader (Studio A)
// Uniforms: uBaseColor (vec3), uRimColor (vec3), uOpacity (float 0.12-0.25), uRimPower (float 2.6)
precision highp float;
#include <clipping_planes_pars_fragment>
uniform vec3 uBaseColor;
uniform vec3 uRimColor;
uniform float uOpacity;
uniform float uRimPower;
varying vec3 vNormalView;
varying vec3 vViewPos;
void main() {
  #include <clipping_planes_fragment>
  vec3 N = normalize(vNormalView);
  vec3 V = normalize(vViewPos);
  float ndv = abs(dot(N, V));
  float fresnel = pow(clamp(1.0 - ndv, 0.0, 1.0), uRimPower);
  vec3 col = mix(uBaseColor, uRimColor, fresnel * 0.85);
  float alpha = clamp(uOpacity + fresnel * 0.45, 0.08, 0.85);
  gl_FragColor = vec4(col, alpha);
}
