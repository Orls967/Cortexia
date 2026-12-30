// CORTEXIA — Infinite Anti-Aliased Metric Reference Grid (mm / um / nm)
// Uniforms: uCellSize (float), uGridColor (vec3), uFadeDist (float)
precision highp float;
uniform float uCellSize;
uniform vec3 uGridColor;
uniform float uFadeDist;
varying vec3 vWorldPos;
void main() {
  vec2 coord = vWorldPos.xz / max(1e-4, uCellSize);
  vec2 grid = abs(fract(coord - 0.5) - 0.5) / max(vec2(1e-4), fwidth(coord));
  float line = 1.0 - min(min(grid.x, grid.y), 1.0);
  float fade = exp(-length(vWorldPos.xz) / max(1.0, uFadeDist));
  float alpha = line * fade * 0.42;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(uGridColor, alpha);
}
