// CORTEXIA — Saltatory AP Wave Along Myelinated Axon (Studio B)
// Uniforms: uTime (float), uSpeed (float), uMyelinated (float 0/1), uNodeSpacing (float), uBaseColor (vec3), uPulseColor (vec3)
precision highp float;
uniform float uTime;
uniform float uSpeed;
uniform float uMyelinated;
uniform float uNodeSpacing;
uniform vec3 uBaseColor;
uniform vec3 uPulseColor;
varying vec2 vUv;
varying vec3 vNormalView;
void main() {
  float pos = fract(uTime * uSpeed);
  float coord = vUv.y;
  float wavePos = mix(pos, floor(pos / max(0.05, uNodeSpacing)) * uNodeSpacing, uMyelinated);
  float dist = abs(coord - wavePos);
  float pulse = exp(-pow(dist / mix(0.06, 0.03, uMyelinated), 2.0));
  vec3 L = normalize(vec3(0.3, 0.7, 0.6));
  float shade = 0.5 + 0.5 * max(dot(normalize(vNormalView), L), 0.0);
  vec3 col = mix(uBaseColor * shade, uPulseColor * 1.35, pulse);
  gl_FragColor = vec4(col, 1.0);
}
