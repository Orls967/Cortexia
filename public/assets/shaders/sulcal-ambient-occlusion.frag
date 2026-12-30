// CORTEXIA — Cortical Gyri/Sulci Ambient Occlusion Shader (Studio A)
// Uniforms: uGyrusColor (vec3), uSulcusColor (vec3), uAoStrength (float)
precision highp float;
#include <clipping_planes_pars_fragment>
uniform vec3 uGyrusColor;
uniform vec3 uSulcusColor;
uniform float uAoStrength;
varying vec3 vNormalView;
varying float vCurvature;
void main() {
  #include <clipping_planes_fragment>
  float curv = clamp(vCurvature * 0.5 + 0.5, 0.0, 1.0);
  vec3 baseCol = mix(uSulcusColor, uGyrusColor, curv);
  float ao = mix(1.0 - uAoStrength, 1.0, curv);
  vec3 L = normalize(vec3(0.4, 0.8, 0.5));
  float diff = 0.45 + 0.55 * max(dot(normalize(vNormalView), L), 0.0);
  gl_FragColor = vec4(baseCol * diff * ao, 1.0);
}
