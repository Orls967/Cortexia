#version 300 es
// CORTEXIA Post-FX / Viz Shader: Camera-Facing DTI White-Matter Ribbon Expansion Vertex Shader
precision highp float;
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aTangent;
layout(location = 2) in float aSide;
uniform mat4 uModelViewMatrix;
uniform mat4 uProjectionMatrix;
uniform float uRibbonWidth;
out vec3 vDtiColor;
void main() {
    vec4 mvPos = uModelViewMatrix * vec4(aPosition, 1.0);
    vec3 mvTan = normalize(mat3(uModelViewMatrix) * aTangent);
    vec3 normal = normalize(cross(mvTan, vec3(0.0, 0.0, 1.0)));
    mvPos.xyz += normal * (aSide * uRibbonWidth);
    vDtiColor = abs(normalize(aTangent));
    gl_Position = uProjectionMatrix * mvPos;
}
