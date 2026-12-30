// CORTEXIA — Virtual Lesion / Ablation Dissolve Indicator (Studio D)
// Uniforms: uLesionProgress (float 0..1), uLesionColor (vec3 #F43F5E), uBaseColor (vec3)
precision highp float;
uniform float uLesionProgress;
uniform vec3 uLesionColor;
uniform vec3 uBaseColor;
varying vec3 vWorldPos;
float hash31(vec3 p) {
  return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453);
}
void main() {
  float n = hash31(floor(vWorldPos * 18.0));
  if (n < uLesionProgress * 0.78) discard;
  float edge = smoothstep(uLesionProgress * 0.78, uLesionProgress * 0.78 + 0.14, n);
  vec3 col = mix(uLesionColor * 1.3, uBaseColor, edge);
  gl_FragColor = vec4(col, 0.9);
}
