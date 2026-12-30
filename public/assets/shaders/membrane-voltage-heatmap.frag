// CORTEXIA — Compartmental Voltage-to-Color Shader (Studio B / MODEL-010)
// Uniforms: uLut (sampler2D 256x16 Viridis/Ice-Amber), uVMin (-80.0), uVMax (40.0)
precision highp float;
#include <clipping_planes_pars_fragment>
uniform sampler2D uLut;
uniform float uVMin;
uniform float uVMax;
varying vec3 vNormalView;
varying float vVoltage;
void main() {
  #include <clipping_planes_fragment>
  float t = clamp((vVoltage - uVMin) / max(1e-4, uVMax - uVMin), 0.0, 1.0);
  vec3 lutCol = texture2D(uLut, vec2(t, 0.5)).rgb;
  vec3 L = normalize(vec3(0.4, 0.8, 0.6));
  float diff = 0.55 + 0.45 * max(dot(normalize(vNormalView), L), 0.0);
  float spikeGlow = smoothstep(0.65, 1.0, t) * 0.35;
  gl_FragColor = vec4(lutCol * diff + lutCol * spikeGlow, 1.0);
}
