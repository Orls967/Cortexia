// CORTEXIA — Instanced Connectome / SNN Node Cyclic LUT Fragment (Studio D)
// Uniforms: uPhaseLut (sampler2D 256x16 Twilight Cyclic or Viridis)
precision highp float;
uniform sampler2D uPhaseLut;
varying float vState;
varying vec3 vNormalView;
void main() {
  float u = fract(vState);
  vec3 lutCol = texture2D(uPhaseLut, vec2(u, 0.5)).rgb;
  float diff = 0.55 + 0.45 * max(dot(normalize(vNormalView), normalize(vec3(0.4, 0.7, 0.6))), 0.0);
  gl_FragColor = vec4(lutCol * diff, 1.0);
}
