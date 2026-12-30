// CORTEXIA — Traveling Spike Packet Along 3D Network Edge (Studio D)
// Uniforms: uTime (float), uPulseSpeed (float), uBaseColor (vec3), uSpikeColor (vec3)
precision highp float;
uniform float uTime;
uniform float uPulseSpeed;
uniform vec3 uBaseColor;
uniform vec3 uSpikeColor;
varying float vCoord;
varying float vWeight;
void main() {
  float p = fract(vCoord - uTime * uPulseSpeed);
  float packet = exp(-pow((p - 0.5) / 0.08, 2.0));
  vec3 col = mix(uBaseColor, uSpikeColor, packet * 0.85);
  float alpha = clamp(0.18 + 0.52 * vWeight + 0.30 * packet, 0.12, 0.95);
  gl_FragColor = vec4(col, alpha);
}
