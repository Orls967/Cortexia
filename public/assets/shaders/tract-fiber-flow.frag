// CORTEXIA — Directional White-Matter Tract Impulse Glow (Studio A)
// Uniforms: uTime (float), uSpeed (float), uTractColor (vec3), uFlowColor (vec3)
precision highp float;
#include <clipping_planes_pars_fragment>
uniform float uTime;
uniform float uSpeed;
uniform vec3 uTractColor;
uniform vec3 uFlowColor;
varying vec2 vUv;
varying vec3 vNormalView;
void main() {
  #include <clipping_planes_fragment>
  float pulse = pow(0.5 + 0.5 * sin((vUv.y * 12.0 - uTime * uSpeed) * 6.28318), 6.0);
  float diff = 0.5 + 0.5 * max(dot(normalize(vNormalView), normalize(vec3(0.3, 0.8, 0.5))), 0.0);
  vec3 col = mix(uTractColor * diff, uFlowColor * 1.25, pulse * 0.75);
  gl_FragColor = vec4(col, 0.92);
}
