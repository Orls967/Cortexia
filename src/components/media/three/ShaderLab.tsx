import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { StudioViewport, type CameraPreset } from '../../../studios/common/StudioViewport';
import { loadAssetText } from '../../../data/assets';
import { useLoaded } from '../useLoaded';
import { loadPicture } from './appearance';

type Slider = [uniform: string, label: string, min: number, max: number, value: number];
interface Demo { id: string; name: string; say: string; sliders: Slider[]; colors: Record<string, string>; lut?: boolean; side?: THREE.Side; transparent?: boolean; build: () => THREE.Object3D }
const VIEWS: CameraPreset[] = [{ id: 'front', label: 'Front', position: [0, 1.2, 8.4], target: [0, 0, 0] }, { id: 'top', label: 'Above', position: [0, 8.4, 2], target: [0, 0, 0] }, { id: 'near', label: 'Close', position: [1.6, 0.8, 4.2], target: [0, 0, 0] }];
const mesh = (g: THREE.BufferGeometry) => new THREE.Mesh(g);
const attr = (g: THREE.BufferGeometry, name: string, f: (i: number) => number) => { const n = g.getAttribute('position').count; g.setAttribute(name, new THREE.BufferAttribute(Float32Array.from({ length: n }, (_, i) => f(i)), 1)); return g; };
const curve = (k: number) => new THREE.CatmullRomCurve3([[-3.4, -1 + k * 0.5, 0], [-1.4, 0.8 - k * 0.3, k * 0.4 - 0.6], [1.2, -0.6 + k * 0.4, 0.6 - k * 0.3], [3.4, 0.9 - k * 0.45, 0]].map((p) => new THREE.Vector3(...(p as [number, number, number]))));
const bundle = (n: number, make: (g: THREE.TubeGeometry, k: number) => THREE.BufferGeometry, r = 0.07) => { const g = new THREE.Group(); for (let k = 0; k < n; k++) g.add(mesh(make(new THREE.TubeGeometry(curve(k), 120, r, 10), k))); return g; };
/** Tube coordinates run along the length in u; these shaders read the length from v. */
const swapUv = (g: THREE.BufferGeometry) => { const uv = g.getAttribute('uv'); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i)); return g; };
const folds = (v: THREE.Vector3) => Math.sin(v.x * 7 + 2 * Math.sin(v.y * 5)) * Math.sin(v.y * 6 + 1.5 * Math.sin(v.z * 6)) * 0.7 + Math.sin(v.z * 9 + v.x * 3) * 0.3;
const folded = () => { const g = new THREE.SphereGeometry(2, 160, 110), p = g.getAttribute('position'), v = new THREE.Vector3(), c = new Float32Array(p.count); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); c[i] = folds(v); v.multiplyScalar(2 + 0.13 * c[i]!); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); g.setAttribute('aCurvature', new THREE.BufferAttribute(c, 1)); return g; };

const DEMOS: Demo[] = [
  { id: 'membrane-voltage-heatmap', name: 'Voltage on a dendrite', say: 'Colour shows the membrane voltage. A spike travels along the branch.', lut: true, sliders: [['uVMin', 'Lowest voltage (mV)', -100, -50, -80], ['uVMax', 'Highest voltage (mV)', 0, 60, 40]], colors: {}, build: () => bundle(3, (g) => attr(swapUv(g), 'aVoltage', () => -70), 0.13) },
  { id: 'saltatory-ap-wave', name: 'Spike along an axon', say: 'With myelin the spike jumps from node to node. Without myelin it glides.', sliders: [['uMyelinated', 'Myelin', 0, 1, 1], ['uSpeed', 'Speed', 0.05, 1, 0.25], ['uNodeSpacing', 'Distance between nodes', 0.06, 0.3, 0.14]], colors: { uBaseColor: '#475569', uPulseColor: '#fbbf24' }, build: () => { const m = mesh(new THREE.CylinderGeometry(0.42, 0.42, 6.8, 40, 80)); m.rotation.z = Math.PI / 2; return m; } },
  { id: 'synapse-calcium-microdomain', name: 'Calcium near a channel', say: 'Calcium is high only within some tens of nanometres of the open channel.', transparent: true, side: THREE.DoubleSide, sliders: [['uCalciumConc', 'Calcium', 0, 1, 1], ['uDecayRadius', 'Spread', 0.3, 3, 1.3]], colors: { uGlowColor: '#f59e0b' }, build: () => { const m = mesh(new THREE.PlaneGeometry(7, 5)); m.rotation.x = -0.9; return m; } },
  { id: 'receptor-gating-pulse', name: 'Receptor opening', say: 'The receptor lights up as more channels open.', sliders: [['uOpenFraction', 'Open channels', 0, 1, 0.8]], colors: { uBaseColor: '#475569', uIonColor: '#38bdf8' }, build: () => { const g = new THREE.Group(); for (let i = 0; i < 5; i++) { const m = mesh(new THREE.CapsuleGeometry(0.42, 2, 10, 24)), a = (i / 5) * Math.PI * 2; m.position.set(0.95 * Math.cos(a), 0, 0.95 * Math.sin(a)); g.add(m); } return g; } },
  { id: 'transmitter-diffusion-instanced', name: 'Transmitter cloud', say: 'Each dot is one molecule. The cloud fades as it spreads.', transparent: true, sliders: [['uSpread', 'Spread', 0, 1.6, 0.4]], colors: { uTransmitterColor: '#38bdf8' }, build: () => { const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.3, 0.3), undefined, 220), o = new THREE.Object3D(); for (let i = 0; i < 220; i++) { const a = i * 2.4, q = Math.sqrt(i / 220) * 2.6; o.position.set(q * Math.cos(a), q * Math.sin(a) * 0.7, Math.sin(i) * 0.8); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } return m; } },
  { id: 'connectome-edge-spike-pulse', name: 'Spikes on connections', say: 'Packets move along the connections. Strong connections are less transparent.', transparent: true, sliders: [['uPulseSpeed', 'Speed', 0.05, 1.2, 0.35]], colors: { uBaseColor: '#1e40af', uSpikeColor: '#fde047' }, build: () => bundle(6, (g, k) => { const uv = g.getAttribute('uv'); return attr(attr(g, 'aEdgeCoord', (i) => uv.getX(i) * 2), 'aEdgeWeight', () => (k + 1) / 6); }, 0.05) },
  { id: 'connectome-node-oscillator', name: 'Phase of oscillators', say: 'Colour shows the phase of each oscillator. A cyclic colour table has no jump at the end.', lut: true, sliders: [], colors: {}, build: () => { const n = 96, m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 18, 12), undefined, n), o = new THREE.Object3D(); for (let i = 0; i < n; i++) { o.position.set((i % 12) * 0.52 - 2.86, Math.floor(i / 12) * 0.52 - 1.82, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.geometry.setAttribute('aNodeState', new THREE.InstancedBufferAttribute(new Float32Array(n), 1)); return m; } },
  { id: 'tract-fiber-flow', name: 'Signals in fibre bundles', say: 'Bright bands show the direction of travel.', sliders: [['uSpeed', 'Speed', 0.1, 4, 1]], colors: { uTractColor: '#0e7490', uFlowColor: '#a5f3fc' }, build: () => bundle(7, (g) => swapUv(g), 0.09) },
  { id: 'cortex-fresnel-glass', name: 'Glass brain surface', say: 'Rims are bright and faces are clear, so inner parts stay visible.', transparent: true, sliders: [['uOpacity', 'Opacity', 0.05, 0.6, 0.18], ['uRimPower', 'Rim width', 1, 6, 2.6]], colors: { uBaseColor: '#1e3a5f', uRimColor: '#7dd3fc' }, build: () => mesh(folded()) },
  { id: 'sulcal-ambient-occlusion', name: 'Folds of the cortex', say: 'Valleys are darker than ridges, so the folds are easy to read.', sliders: [['uAoStrength', 'Strength', 0, 1, 0.55]], colors: { uGyrusColor: '#f5d0c5', uSulcusColor: '#8b4a5a' }, build: () => mesh(folded()) },
  { id: 'lesion-ablation-dissolve', name: 'Tissue loss', say: 'Parts vanish as the damage grows. This is a teaching picture, not a disease model.', side: THREE.DoubleSide, sliders: [['uLesionProgress', 'Loss', 0, 1, 0.45]], colors: { uLesionColor: '#f43f5e', uBaseColor: '#94a3b8' }, build: () => mesh(folded()) },
  { id: 'clipping-stencil-cap', name: 'Cut face', say: 'Thin lines mark a face that was cut, as in printed drawings.', sliders: [['uHatchFreq', 'Line density', 5, 60, 26]], colors: { uCapColor: '#cbd5e1', uHatchColor: '#0f172a' }, build: () => { const m = mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.5, 60)); m.rotation.x = 1.1; return m; } },
  { id: 'scale-grid-infinite', name: 'Measuring floor', say: 'A floor grid that stays sharp at every distance.', transparent: true, side: THREE.DoubleSide, sliders: [['uCellSize', 'Cell size', 0.1, 2, 0.5], ['uFadeDist', 'Visible distance', 1, 20, 6]], colors: { uGridColor: '#38bdf8' }, build: () => { const m = mesh(new THREE.PlaneGeometry(40, 40)); m.rotation.x = -Math.PI / 2; m.position.y = -1; return m; } },
  { id: 'uces-selection-outline', name: 'Selection rim', say: 'A slightly larger shell behind the object marks the selection.', side: THREE.BackSide, sliders: [['uOutlineWidth', 'Width', 0.01, 0.3, 0.08]], colors: { uOutlineColor: '#fbbf24' }, build: () => mesh(new THREE.IcosahedronGeometry(1.7, 5)) },
  { id: 'streamline-ribbon', name: 'Fibre ribbons', say: 'Flat ribbons that always face you. Colour shows direction: red sideways, green up, blue in depth.', side: THREE.DoubleSide, sliders: [['uRibbonWidth', 'Width', 0.01, 0.2, 0.06]], colors: {}, build: () => { const g = new THREE.Group(); for (let k = 0; k < 9; k++) { const c = curve(k * 0.7), pos: number[] = [], tan: number[] = [], side: number[] = [], idx: number[] = []; for (let i = 0; i <= 120; i++) { const p = c.getPoint(i / 120), t = c.getTangent(i / 120); for (const s of [-1, 1]) { pos.push(p.x, p.y, p.z); tan.push(t.x, t.y, t.z); side.push(s); } if (i) idx.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i); } const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); b.setAttribute('aPosition', new THREE.Float32BufferAttribute(pos, 3)); b.setAttribute('aTangent', new THREE.Float32BufferAttribute(tan, 3)); b.setAttribute('aSide', new THREE.Float32BufferAttribute(side, 1)); b.setIndex(idx); g.add(mesh(b)); } return g; } },
];
const LUTS: [string, string][] = [['luts/lut-twilight-cyclic-phase-256x16', 'Twilight (cyclic)'], ['luts/lut-voltage-mv-256', 'Voltage'], ['shader-maps/lut-voltage-ice-amber-256x16', 'Ice to amber'], ['luts/lut-viridis-256', 'Viridis'], ['luts/lut-cividis-256', 'Cividis'], ['luts/lut-inferno-256x16', 'Inferno'], ['luts/lut-magma-256x16', 'Magma'], ['luts/lut-plasma-256', 'Plasma'], ['luts/lut-diverging-ice-amber-256', 'Ice, neutral, amber']];
const MAPS: [string, string][] = [['noise-perlin-tileable', 'Perlin noise'], ['noise-simplex-tileable', 'Simplex noise'], ['noise-fbm-cloud', 'Cloud noise'], ['noise-worley-cellular', 'Cell pattern'], ['noise-curl-flow-rg', 'Flow field'], ['noise-blue-dither', 'Blue noise'], ['mask-hex-grid-sdf', 'Hexagons'], ['mask-ring-pulse-sdf', 'Rings'], ['mask-hatch-45deg', 'Hatching'], ['mask-radial-gaussian-soft', 'Soft spot'], ['lut-ca-microdomain-glow', 'Calcium glow']];
const RIBBON_FRAG = 'precision highp float;\nin vec3 vDtiColor;\nout vec4 fragColor;\nvoid main() { fragColor = vec4(vDtiColor, 1.0); }';
const inner = (o: THREE.Object3D, f: (m: THREE.Mesh) => void) => o.traverse((c) => { if ((c as THREE.Mesh).isMesh) f(c as THREE.Mesh); });

function animate(built: { object: THREE.Object3D; material: THREE.ShaderMaterial }, t: number, camera: THREE.Camera, lut: THREE.Texture | null, values: Record<string, number>) {
    const u = built.material.uniforms;
    for (const [k, v] of Object.entries(values)) if (u[k]) u[k].value = v;
    u.uTime!.value = t; u.uPulse!.value = t * 3; u.uLut!.value = lut; u.uPhaseLut!.value = lut;
    built.object.updateMatrixWorld();
    (u.uModelViewMatrix!.value as THREE.Matrix4).multiplyMatrices(camera.matrixWorldInverse, built.object.matrixWorld); (u.uProjectionMatrix!.value as THREE.Matrix4).copy(camera.projectionMatrix);
    inner(built.object, (m) => {
      const v = m.geometry.getAttribute('aVoltage'), s = m.geometry.getAttribute('aNodeState');
      if (v) { const uv = m.geometry.getAttribute('uv'), at = (t * 0.35) % 1.4; for (let i = 0; i < v.count; i++) v.setX(i, -70 + 105 * Math.exp(-(((uv.getY(i) - at) / 0.09) ** 2))); v.needsUpdate = true; }
      if (s) { for (let i = 0; i < s.count; i++) s.setX(i, (t * 0.2 + ((i % 12) + Math.floor(i / 12)) * 0.05) % 1); s.needsUpdate = true; }
    });
  }

function Stage({ demo, code, lut, values }: { demo: Demo; code: { vert: string; frag: string }; lut: THREE.Texture | null; values: Record<string, number> }) {
  const built = useMemo(() => {
    // These shaders write screen colours directly, so colours and tables stay unconverted.
    const uniforms: Record<string, THREE.IUniform> = { uTime: { value: 0 }, uPulse: { value: 0 }, uCenter: { value: new THREE.Vector3() }, uLut: { value: null }, uPhaseLut: { value: null }, uModelViewMatrix: { value: new THREE.Matrix4() }, uProjectionMatrix: { value: new THREE.Matrix4() } };
    for (const [k, c] of Object.entries(demo.colors)) uniforms[k] = { value: new THREE.Color().setStyle(c, THREE.LinearSRGBColorSpace) };
    for (const [k, , , , v] of demo.sliders) uniforms[k] = { value: v };
    const o = { uniforms, side: demo.side ?? THREE.FrontSide, transparent: demo.transparent ?? false, depthWrite: !demo.transparent }, ribbon = demo.id === 'streamline-ribbon';
    const material = ribbon ? new THREE.RawShaderMaterial({ ...o, glslVersion: THREE.GLSL3, vertexShader: code.vert.replace(/^#version 300 es\s*/, ''), fragmentShader: RIBBON_FRAG }) : new THREE.ShaderMaterial({ ...o, vertexShader: code.vert, fragmentShader: code.frag });
    const object = demo.build(); inner(object, (m) => { m.material = material; m.frustumCulled = false; });
    return { object, material };
  }, [demo, code]);
  useEffect(() => () => { built.material.dispose(); inner(built.object, (m) => m.geometry.dispose()); }, [built]);
  useFrame(({ clock, camera }) => animate(built, clock.getElapsedTime(), camera, lut, values));
  return (
    <>
      <primitive object={built.object} dispose={null} />
      {demo.id === 'uces-selection-outline' && <mesh><icosahedronGeometry args={[1.7, 5]} /><meshStandardMaterial color="#2563eb" roughness={0.5} /></mesh>}
    </>
  );
}

function PatternBall({ file }: { file: string }) {
  const { data } = useLoaded(`map-${file}`, () => loadPicture(`shader-maps/${file}`, true));
  if (!data) return null;
  return <mesh key={file}><sphereGeometry args={[2, 160, 110]} /><meshStandardMaterial map={data} displacementMap={data} displacementScale={0.3} roughness={0.7} /></mesh>;
}

/** Runs the shader files of this site on simple shapes, with their inputs as sliders. */
export function ShaderLab() {
  const [id, setId] = useState(DEMOS[0]!.id);
  const [view, setView] = useState(VIEWS[0]!);
  const [set, setSet] = useState<Record<string, number>>({});
  const [lutFile, setLut] = useState('');
  const [map, setMap] = useState(MAPS[0]![0]);
  const demo = DEMOS.find((d) => d.id === id);
  const vertFile = id === 'streamline-ribbon' ? 'shaders/postfx/streamline-ribbon-vert.vert.glsl' : `shaders/${id}.vert`, fragFile = id === 'streamline-ribbon' ? null : `shaders/${id}.frag`;
  const { data: code, error } = useLoaded(demo ? `shader-${id}` : null, () => Promise.all([loadAssetText(vertFile), fragFile ? loadAssetText(fragFile) : RIBBON_FRAG]).then(([vert, frag]) => ({ vert, frag })));
  const table = lutFile || (id === 'connectome-node-oscillator' ? LUTS[0]![0] : LUTS[1]![0]);
  const { data: lut } = useLoaded(demo?.lut ? `lut-${table}` : null, () => loadPicture(table, false));
  const values = Object.fromEntries((demo?.sliders ?? []).map(([k, , , , v]) => [k, set[`${id}.${k}`] ?? v]));
  return (
    <div className="cx-atlas">
      <div className="cx-studio-selects">
        <label>Shader
          <select className="cx-select" value={id} onChange={(e) => setId(e.target.value)}>
            {DEMOS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            <option value="maps">Noise and pattern pictures</option>
          </select>
        </label>
        {demo?.lut && <label>Colour table<select className="cx-select" value={table} onChange={(e) => setLut(e.target.value)}>{LUTS.map(([f, n]) => <option key={f} value={f}>{n}</option>)}</select></label>}
        {!demo && <label>Pattern<select className="cx-select" value={map} onChange={(e) => setMap(e.target.value)}>{MAPS.map(([f, n]) => <option key={f} value={f}>{n}</option>)}</select></label>}
        {demo?.sliders.map(([k, label, min, max]) => <label key={k}>{label}<input type="range" min={min} max={max} step={k === 'uMyelinated' ? 1 : (max - min) / 100} value={values[k]} onChange={(e) => setSet((s) => ({ ...s, [`${id}.${k}`]: Number(e.target.value) }))} /></label>)}
      </div>
      <p className="cx-note">{demo?.say ?? 'Shaders read these pictures as random values or masks. Here the brightness also raises the surface.'}</p>
      {error && <div className="cx-banner cx-banner-rose" role="alert">The shader could not be loaded: {error}</div>}
      <StudioViewport title="Shader viewer" studioTag="MODEL" presets={VIEWS} activePreset={view} onSelectPreset={setView} height={360} disclosure="Simple shapes that show what each shader does. They are not anatomical models.">
        {demo && code && <Stage key={id} demo={demo} code={code} lut={lut ?? null} values={values} />}
        {!demo && <PatternBall file={map} />}
      </StudioViewport>
      {demo && code && <details className="cx-appearance"><summary>Source code</summary><pre className="cx-code" tabIndex={0} role="region" aria-label="Shader source">{`${code.vert}\n\n${code.frag}`}</pre></details>}
    </div>
  );
}
