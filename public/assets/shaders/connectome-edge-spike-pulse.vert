// CORTEXIA WebGL2 / Three.js — Network Edge Spike Propagation Shader (Studio D)
attribute float aEdgeCoord;
attribute float aEdgeWeight;
varying float vCoord;
varying float vWeight;
void main() {
  vCoord = aEdgeCoord;
  vWeight = aEdgeWeight;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
