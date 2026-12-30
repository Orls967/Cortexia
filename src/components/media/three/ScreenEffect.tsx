import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { loadAssetText } from '../../../data/assets';
import { loadPicture } from './appearance';

/** Screen effects in assets/shaders/postfx. The number selects a variant of the shader. */
export const EFFECTS: [id: string, name: string, file: string, mode?: number][] = [
  ['glow', 'Glow', 'bloom-neural-glow'], ['ssao', 'Darker folds', 'ssao-sulcal-occlusion'], ['outline', 'Outline', 'outline-hover-selection'], ['xray', 'X-ray', 'xray-glass-fresnel-pass'], ['hatch', 'Engraving', 'clipping-cap-hatch'], ['fog', 'Fog', 'depth-fog-stereotaxic'], ['cue', 'Warm near, cool far', 'chromatic-depth-cue'], ['slab', 'Thin slab', 'slice-plane-trilinear'],
  ['micro', 'Microscope focus', 'vignette-microscope-dof'], ['lut', 'False colours', 'false-color-lut-remap'], ['density', 'Density map', 'heatmap-kernel-density'], ['grid', 'Measuring grid', 'grid-stereotaxic-infinite'], ['fxaa', 'Smooth edges', 'fxaa-edge-aa'], ['protan', 'Seen without red cones', 'colorblind-daltonize-sim', 1], ['deutan', 'Seen without green cones', 'colorblind-daltonize-sim', 2], ['tritan', 'Seen without blue cones', 'colorblind-daltonize-sim', 3],
];
const body = (source: string) => source.replace(/^#version 300 es\s*/, '');

const DEPTH = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
interface Pass { mesh: THREE.Mesh; quad: THREE.Scene; camera: THREE.Camera }
interface Targets { w: number; h: number; depth: THREE.WebGLRenderTarget; color: THREE.FramebufferTexture }
function drawEffect(gl: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, m: THREE.RawShaderMaterial, pass: Pass, targets: Targets) {
  const u = m.uniforms;
  // One plain material for all parts, so transparent ones leave a depth as well.
  scene.overrideMaterial = DEPTH; gl.setRenderTarget(targets.depth); gl.render(scene, camera); scene.overrideMaterial = null;
  gl.setRenderTarget(null); gl.render(scene, camera);
  gl.copyFramebufferToTexture(targets.color);
  u.uSceneTex!.value = targets.color; u.uDepthTex!.value = targets.depth.depthTexture;
  (u.uTexelSize!.value as THREE.Vector2).set(1 / targets.w, 1 / targets.h);
  (u.uScaleMm!.value as THREE.Vector2).set((40 * targets.w) / targets.h, 40);
  u.uNear!.value = camera.near; u.uFar!.value = camera.far;
  pass.mesh.material = m;
  gl.render(pass.quad, pass.camera);
}

/** Draws the scene, then runs one full-screen shader over the finished picture and its depth. */
export function ScreenEffect({ id }: { id: string }) {
  const { gl, scene, camera, size } = useThree();
  const [material, setMaterial] = useState<{ id: string; m: THREE.RawShaderMaterial } | null>(null);
  const pass = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3));
    const mesh = new THREE.Mesh(geometry); mesh.frustumCulled = false;
    const quad = new THREE.Scene(); quad.add(mesh);
    return { mesh, quad, camera: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), geometry };
  }, []);
  const targets = useMemo(() => {
    const ratio = gl.getPixelRatio(), w = Math.max(1, Math.floor(size.width * ratio)), h = Math.max(1, Math.floor(size.height * ratio));
    const depth = new THREE.WebGLRenderTarget(w, h, { depthTexture: new THREE.DepthTexture(w, h) });
    return { w, h, depth, color: new THREE.FramebufferTexture(w, h) };
  }, [gl, size]);
  useEffect(() => () => { targets.depth.depthTexture?.dispose(); targets.depth.dispose(); targets.color.dispose(); }, [targets]);
  useEffect(() => () => pass.geometry.dispose(), [pass]);
  useEffect(() => {
    const [, , file, mode] = EFFECTS.find((e) => e[0] === id) ?? EFFECTS[0]!;
    let live = true, made: THREE.RawShaderMaterial | null = null, lut: THREE.Texture | null = null;
    Promise.all([loadAssetText('shaders/postfx/fullscreen-quad.vert.glsl'), loadAssetText(`shaders/postfx/${file}.frag.glsl`), file.includes('lut') ? loadPicture('luts/lut-inferno-256x16', false) : null]).then(([vert, frag, table]) => {
      lut = table;
      if (!live) { lut?.dispose(); return; }
      made = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: body(vert), fragmentShader: body(frag), depthTest: false, depthWrite: false, toneMapped: false, uniforms: { uSceneTex: { value: null }, uDepthTex: { value: null }, uIntensity: { value: 1 }, uTexelSize: { value: new THREE.Vector2() }, uNear: { value: 0.1 }, uFar: { value: 100 }, uLut: { value: table }, uMode: { value: mode ?? 0 }, uScaleMm: { value: new THREE.Vector2(40, 40) } } });
      setMaterial({ id, m: made });
    }).catch(() => {});
    return () => { live = false; made?.dispose(); lut?.dispose(); };
  }, [id]);

  // A positive priority takes over drawing from React Three Fiber.
  useFrame(() => {
    if (material?.id !== id) { gl.render(scene, camera); return; }
    drawEffect(gl, scene, camera as THREE.PerspectiveCamera, material.m, pass, targets);
  }, 1);
  return null;
}
