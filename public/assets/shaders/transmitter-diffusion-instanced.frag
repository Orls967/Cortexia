// CORTEXIA — Soft Glowing Neurotransmitter Particle Fragment (Studio C)
// Uniforms: uTransmitterColor (vec3)
precision highp float;
uniform vec3 uTransmitterColor;
varying vec2 vUv;
varying float vSpreadAlpha;
void main() {
  float r = length(vUv - vec2(0.5)) * 2.0;
  float soft = smoothstep(1.0, 0.15, r);
  vec3 col = mix(uTransmitterColor, vec3(1.0), smoothstep(0.45, 0.0, r) * 0.45);
  gl_FragColor = vec4(col, soft * vSpreadAlpha);
}
