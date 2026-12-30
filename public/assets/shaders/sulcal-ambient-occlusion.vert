// CORTEXIA WebGL2 / Three.js ShaderMaterial — Cortical Sulcal Curvature AO (Studio A)
#include <clipping_planes_pars_vertex>
varying vec3 vNormalView;
varying vec3 vViewPos;
varying vec3 vWorldPos;
varying vec2 vUv;
attribute float aCurvature;
varying float vCurvature;
void main() {
  vUv = uv;
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPosition.xyz;
  vec4 mvPosition = viewMatrix * worldPosition;
  vViewPos = -mvPosition.xyz;
  vNormalView = normalize(normalMatrix * normal);
  vCurvature = aCurvature;
  gl_Position = projectionMatrix * mvPosition;
  #include <clipping_planes_vertex>
}
