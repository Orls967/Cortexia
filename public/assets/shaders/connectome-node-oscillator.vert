// CORTEXIA WebGL2 / Three.js — Instanced Network Node Phase/Voltage Shader (Studio D)
attribute float aNodeState;
varying float vState;
varying vec3 vNormalView;
void main() {
  vState = aNodeState;
  vNormalView = normalize(normalMatrix * mat3(instanceMatrix) * normal);
  vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPos;
}
