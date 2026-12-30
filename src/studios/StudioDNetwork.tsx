import { useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { AssetImage } from '../components/media/AssetImage';
import { loadModel } from '../components/media/three/loadModel';
import { useLoaded } from '../components/media/useLoaded';
import { ProvenanceBadge } from '../components/ui/ProvenanceBadge';
import { loadAssetJson } from '../data/assets';
import { louvain } from '../kernels/analytics/graph';
import { Rng } from '../kernels/core/prng';
import { generateGraph, syntheticConnectome68, type GeneratedGraph } from '../kernels/models/graphs';
import { clearHoverTarget, scheduleHoverTarget, useSelectionStore } from '../stores/selectionStore';
import { ModelPart, Sprite, useShape } from './common/parts';
import { StudioViewport, type CameraPreset } from './common/StudioViewport';

export const NETWORK_PRESETS: CameraPreset[] = [
  { id: 'iso', icon: 'icons/camera-presets/cam-d-iso.svg', label: '3D Orbit', position: [9, 6, 12], target: [0, 0.6, 1] },
  { id: 'top', icon: 'icons/camera-presets/cam-d-top.svg', label: 'Dorsal', position: [0, 18, 1.2], target: [0, 0, 1] },
  { id: 'front', icon: 'icons/camera-presets/cam-d-front.svg', label: 'Coronal', position: [0, 1, 17], target: [0, 0.6, 1] },
];

const COMM_COLORS = ['#38BDF8', '#A855F7', '#10B981', '#F59E0B', '#FB7185', '#22D3EE'];

/** The files of this studio use metres; one millimetre is 0.062 units here. */
const METRE = 62;
interface AreaIndex { parcels: { id: string; label: string; role: string }[]; rsns: { id: string; title: string; color: string; summary: string; parcels: string[] }[] }
type Point = [number, number, number];
const EDGE_STYLES = [['lines', 'Lines'], ['tubes', 'Tubes, strongest 60'], ['dashes', 'Dashes, strongest 60']] as const;

/** Links drawn as solid tubes (fibres) or dashes (activity that goes together). */
function EdgeTubes({ edges, dashed }: { edges: { from: Point; to: Point; w: number }[]; dashed: boolean }) {
  const shape = useShape(`models/studio-d/edge-style-${dashed ? 'functional-dash' : 'empirical-tube'}.glb`);
  const mesh = useMemo(() => {
    if (!shape || !edges.length) return null;
    const list = edges.slice(0, 60), out = new THREE.InstancedMesh(shape, new THREE.MeshStandardMaterial({ color: dashed ? '#34d399' : '#38bdf8', roughness: 0.6 }), list.length);
    const up = new THREE.Vector3(0, 1, 0), top = list[0]!.w, a = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Quaternion(), m = new THREE.Matrix4();
    list.forEach((e, i) => { a.set(...e.from); b.set(...e.to).sub(a); const len = b.length(), k = 0.4 + 0.9 * (e.w / top); a.addScaledVector(b, 0.5); q.setFromUnitVectors(up, b.normalize()); out.setMatrixAt(i, m.compose(a, q, new THREE.Vector3(k, len, k))); });
    out.raycast = () => {};
    return out;
  }, [shape, edges, dashed]);
  return mesh ? <primitive object={mesh} /> : null;
}

/** Signals that leave one node along its links. */
function Sparks({ from, targets }: { from: Point; targets: Point[] }) {
  const group = useRef<THREE.Group | null>(null);
  useFrame(({ clock }) => {
    const t = (clock.getElapsedTime() * 0.55) % 1;
    group.current?.children.forEach((c, i) => { const to = targets[i]; if (to) c.position.set(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, from[2] + (to[2] - from[2]) * t); });
  });
  return <group ref={group}>{targets.map((t) => <group key={t.join()}><Sprite file="particle-sprites/sprite-spike-spark-amber" at={[0, 0, 0]} size={0.5} /></group>)}</group>;
}

interface StudioDNetworkProps {
  mode?: 'connectome68' | 'microcircuit';
  externalGraph?: GeneratedGraph | null;
  nodeActivity?: Float64Array | null;
  height?: number | string;
  /** The links stand for activity that goes together and not for fibres. */
  dashed?: boolean;
}

export function StudioDNetwork({ dashed = false, mode: initialMode = 'connectome68', externalGraph = null, nodeActivity = null, height = 430 }: StudioDNetworkProps) {
  const [mode, setMode] = useState<'connectome68' | 'microcircuit'>(initialMode);
  const [threshold, setThreshold] = useState(0.08);
  const [colorByCommunity, setColorByCommunity] = useState(true);
  const [lesionedNodes, setLesionedNodes] = useState<Set<number>>(() => new Set());
  const [selectedNodeIdx, setSelectedNodeIdx] = useState<number | null>(null);
  const [preset, setPreset] = useState<CameraPreset>(NETWORK_PRESETS[0]!);

  const selectEntity = useSelectionStore((s) => s.selectEntity);

  const graph = useMemo(() => {
    if (externalGraph) {
      if (externalGraph.positions) return externalGraph;
      const pos = new Float64Array(externalGraph.n * 3);
      for (let i = 0; i < externalGraph.n; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / externalGraph.n);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = 3.2;
        pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        pos[i * 3 + 2] = r * Math.cos(phi) * 0.85;
      }
      return {
        ...externalGraph,
        positions: pos,
        labels: externalGraph.labels ?? Array.from({ length: externalGraph.n }, (_, i) => `Node ${i + 1}`),
      };
    }
    if (mode === 'connectome68') return syntheticConnectome68(42, 0.25);
    const g = generateGraph(5, 64, 42);
    const pos = new Float64Array(g.n * 3);
    const rng = new Rng(101);
    for (let i = 0; i < g.n; i++) {
      const layer = [0.5, 1.5, -0.5][i % 3]!; // height of layers 4, 2/3 and 5
      const ang = (i / g.n) * Math.PI * 10;
      const rad = 0.7 + 1.5 * rng.next();
      pos[i * 3] = Math.cos(ang) * rad;
      pos[i * 3 + 1] = Math.sin(ang) * rad;
      pos[i * 3 + 2] = layer + (rng.next() - 0.5) * 0.5;
    }
    return {
      ...g,
      positions: pos,
      labels: Array.from({ length: g.n }, (_, i) => (i < Math.round(0.8 * g.n) ? `Exc E-${i}` : `Inh PV-${i}`)),
    };
  }, [mode, externalGraph]);

  const communities = useMemo(() => louvain(graph.weights, graph.n, 1).communities, [graph]);

  const scale = graph.n === 68 && (graph.positions?.[0] ?? 0) < -10 ? 0.062 : 1;
  const atlas = scale !== 1 && mode === 'connectome68';
  const points = useMemo(() => Array.from({ length: graph.n }, (_, i): Point => [graph.positions![i * 3]! * scale, graph.positions![i * 3 + 2]! * scale, -graph.positions![i * 3 + 1]! * scale]), [graph, scale]);
  const { data: areas } = useLoaded('dk68-areas', () => loadAssetJson<AreaIndex>('search-indexes/dk68-rsn-mapping-index.json'));
  const [surface, setSurface] = useState(false);
  const { data: patches } = useLoaded(surface && atlas && areas ? 'dk68-surface' : null, () => Promise.all(areas!.parcels.map((p) => loadModel(`models/studio-d/dk68/${p.id}.glb`).then((o) => { let g: THREE.BufferGeometry | null = null; o.traverse((c) => { if ((c as THREE.Mesh).isMesh) g = (c as THREE.Mesh).geometry; }); return g!; }))));
  const [networkId, setNetworkId] = useState('');
  const network = atlas ? areas?.rsns.find((r) => r.id === networkId) ?? null : null;
  const members = useMemo(() => (network && areas ? new Set(network.parcels.map((id) => areas.parcels.findIndex((p) => p.id === id))) : null), [network, areas]);
  const [chosenStyle, setEdgeStyle] = useState<(typeof EDGE_STYLES)[number][0] | null>(null);
  const edgeStyle = chosenStyle ?? (dashed ? 'dashes' : 'lines');
  const [firing, setFiring] = useState(false);
  const pyramid = useShape(mode === 'microcircuit' ? 'models/studio-d/instanced-node-excitatory.glb' : null);
  const inhibitory = useShape(mode === 'microcircuit' ? 'models/studio-d/instanced-node-inhibitory.glb' : null);
  const crown = useShape('models/studio-d/instanced-node-hub-crown.glb');
  const cross = useShape(lesionedNodes.size ? 'models/studio-d/instanced-node-lesion-marker.glb' : null);
  const nameOf = (i: number) => (atlas && areas ? `${areas.parcels[i]!.label}, ${i < 34 ? 'left' : 'right'}` : graph.labels?.[i] ?? `Node ${i + 1}`);

  const nodeStrengths = useMemo(() => {
    const str = new Float64Array(graph.n);
    let maxS = 1e-6;
    for (let i = 0; i < graph.n; i++) {
      let s = 0;
      for (let j = 0; j < graph.n; j++) s += graph.weights[i * graph.n + j]!;
      str[i] = s;
      if (s > maxS) maxS = s;
    }
    for (let i = 0; i < graph.n; i++) str[i] = str[i]! / maxS;
    return str;
  }, [graph]);

  const hubs = useMemo(() => Array.from(nodeStrengths, (v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]).slice(0, 5).map(([, i]) => i), [nodeStrengths]);

  const edges = useMemo(() => {
    const list: { i: number; j: number; from: Point; to: Point; w: number }[] = [];
    const n = graph.n;
    const top = graph.weights.reduce((a, b) => Math.max(a, b), 1e-9);
    for (let i = 0; i < n; i++) {
      if (lesionedNodes.has(i)) continue;
      for (let j = i + 1; j < n; j++) {
        if (lesionedNodes.has(j)) continue;
        const w = Math.max(graph.weights[i * n + j]!, graph.weights[j * n + i]!);
        if (w <= 0 || w / top < threshold) continue;
        if (members && !(members.has(i) && members.has(j))) continue;
        list.push({ i, j, from: points[i]!, to: points[j]!, w });
      }
    }
    list.sort((a, b) => b.w - a.w);
    return list.slice(0, 260);
  }, [graph, points, threshold, lesionedNodes, members]);

  const { linePositions, lineColors } = useMemo(() => {
    const arr = new Float32Array(edges.length * 6);
    const cols = new Float32Array(edges.length * 6);
    const maxW = edges.length > 0 ? Math.max(0.001, edges[0]!.w) : 1;
    const cWeak = new THREE.Color('#1e3a5f');
    const cStrong = new THREE.Color('#38BDF8');
    const tmp = new THREE.Color();
    edges.forEach((e, k) => {
      arr[k * 6] = e.from[0]; arr[k * 6 + 1] = e.from[1]; arr[k * 6 + 2] = e.from[2];
      arr[k * 6 + 3] = e.to[0]; arr[k * 6 + 4] = e.to[1]; arr[k * 6 + 5] = e.to[2];
      const t = Math.min(1, Math.max(0, e.w / maxW));
      if (selectedNodeIdx !== null && (e.i === selectedNodeIdx || e.j === selectedNodeIdx)) tmp.set('#fbbf24');
      else tmp.copy(cWeak).lerp(cStrong, (0.25 + 0.75 * t) * (selectedNodeIdx === null ? 1 : 0.45));
      cols[k * 6] = tmp.r; cols[k * 6 + 1] = tmp.g; cols[k * 6 + 2] = tmp.b;
      cols[k * 6 + 3] = tmp.r; cols[k * 6 + 4] = tmp.g; cols[k * 6 + 5] = tmp.b;
    });
    return { linePositions: arr, lineColors: cols };
  }, [edges, selectedNodeIdx]);

  const colorOf = (i: number) => {
    const act = nodeActivity && i < nodeActivity.length ? nodeActivity[i]! : null;
    if (lesionedNodes.has(i)) return '#334155';
    if (act !== null) return new THREE.Color().setHSL(0.58 - 0.45 * Math.max(0, Math.min(1, 0.5 + 0.5 * act)), 0.9, 0.55).getStyle();
    if (members) return members.has(i) ? network!.color : '#475569';
    return colorByCommunity ? COMM_COLORS[(communities[i] ?? 0) % COMM_COLORS.length]! : mode === 'microcircuit' && i >= Math.round(0.8 * graph.n) ? '#A855F7' : '#38BDF8';
  };
  const pick = (i: number) => { clearHoverTarget(); setSelectedNodeIdx(i); setFiring(false); selectEntity(targetEntityId, { scale: mode === 'connectome68' ? 'L8' : 'L5' }); };
  const selectedAt = selectedNodeIdx !== null ? points[selectedNodeIdx] : undefined;
  const partners = selectedNodeIdx === null ? [] : edges.filter((e) => e.i === selectedNodeIdx || e.j === selectedNodeIdx).map((e) => (e.i === selectedNodeIdx ? e.j : e.i));
  const targetEntityId = mode === 'connectome68' ? 'MODEL-028' : 'CIRC-003';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <StudioViewport
        title="Studio D — Neural Network & Connectome"
        studioTag={mode === 'connectome68' ? 'STUDIO D · L8 CONNECTOME' : 'STUDIO D · L5 MICROCIRCUIT'}
        presets={NETWORK_PRESETS}
        activePreset={preset}
        onSelectPreset={setPreset}
        onTour={() => { if (!externalGraph) setMode('connectome68'); setLesionedNodes(new Set()); }}
        disclosure={
          mode === 'connectome68'
            ? 'SYNTHETIC_TOPOLOGY: 68 Desikan-Killiany areas at schematic positions. Near areas are linked more strongly by rule; nothing here was measured in a person.'
            : 'SYNTHETIC_SIMULATION: 64 cells of a cortical microcircuit, 80 % excitatory (pyramids) and 20 % inhibitory (spheres).'
        }
        height={height}
        fallback2D={
          <div className="cx-card">
            <AssetImage path={`atlas-2d/network-2d/${mode === 'microcircuit' ? 'microcircuit-ei-laminar-2d' : atlas ? 'connectome-68-glassbrain-2d' : 'graph-topologies-4way-2d'}.svg`} alt={mode === 'microcircuit' ? 'Excitatory and inhibitory cells in the layers of the cortex' : atlas ? 'Network of 68 areas seen from above' : 'Four kinds of network'} className="cx-plate" />
            <strong>Network Nodes ({graph.n}) — Provenance: {graph.provenance}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 8 }}>
              {(graph.labels ?? []).slice(0, 32).map((lbl, idx) => (
                <button key={lbl} type="button" className="cx-entity-chip" onClick={() => { setSelectedNodeIdx(idx); selectEntity(targetEntityId); }}>
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        }
      >
        {atlas && <ModelPart path="models/studio-d/network-connectome-brain-hull.glb" scale={METRE} />}
        {mode === 'microcircuit' && <ModelPart path="models/studio-d/network-microcircuit-ei-props.glb" only="CIRC-001" />}
        {mode === 'connectome68' && !atlas && <ModelPart path="models/studio-d/network-synthetic-shell-props.glb" />}
        {network && <ModelPart path={`models/studio-d/rsn-networks/${network.id}.glb`} scale={METRE} skip="context" />}
        {!network && patches?.map((g, i) => (
          <mesh key={i} geometry={g} scale={METRE} onClick={(e) => { e.stopPropagation(); pick(i); }}
            onPointerOver={(e) => { e.stopPropagation(); scheduleHoverTarget({ entityId: targetEntityId, x: e.nativeEvent.clientX, y: e.nativeEvent.clientY, labelOverride: nameOf(i), definitionOverride: `${areas!.parcels[i]!.role}.` }); }} onPointerOut={clearHoverTarget}>
            <meshStandardMaterial color={colorOf(i)} transparent opacity={selectedNodeIdx === i ? 0.95 : 0.6} side={THREE.DoubleSide} roughness={0.7} />
          </mesh>
        ))}

        {/* Network Edges */}
        {edgeStyle !== 'lines' && <EdgeTubes edges={edges} dashed={edgeStyle === 'dashes'} />}
        {edges.length > 0 && edgeStyle === 'lines' && (
          <lineSegments>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
              <bufferAttribute attach="attributes-color" args={[lineColors, 3]} />
            </bufferGeometry>
            <lineBasicMaterial vertexColors transparent opacity={0.55} />
          </lineSegments>
        )}

        {/* Nodes */}
        {Array.from({ length: graph.n }, (_, i) => {
          const [x, y, z] = points[i]!;
          const isLesioned = lesionedNodes.has(i);
          const isInh = mode === 'microcircuit' && i >= Math.round(0.8 * graph.n);
          const isSel = selectedNodeIdx === i;
          const color = colorOf(i);
          const shape = mode === 'microcircuit' ? (isInh ? inhibitory : pyramid) : null;

          return (
            <mesh
              key={i}
              position={[x, y, z]}
              {...(shape ? { geometry: shape, scale: isSel ? 1.15 : 0.8 } : {})}
              onPointerOver={(e) => {
                e.stopPropagation();
                scheduleHoverTarget({
                  entityId: targetEntityId,
                  x: e.nativeEvent.clientX,
                  y: e.nativeEvent.clientY,
                  labelOverride: nameOf(i),
definitionOverride: `${atlas && areas ? areas.parcels[i]!.role : mode === 'connectome68' ? 'Node of an invented network' : isInh ? 'Inhibitory cell' : 'Excitatory cell'}. Group ${(communities[i] ?? 0) + 1}${isLesioned ? ', removed' : ''}.`,
                });
              }}
              onPointerOut={clearHoverTarget}
              onClick={(e) => {
                e.stopPropagation();
                pick(i);
              }}
            >
              {!shape && <sphereGeometry args={[isSel ? 0.27 : 0.13 + 0.11 * (nodeStrengths[i] ?? 0.5), 14, 12]} />}
              <meshStandardMaterial
                color={color}
                emissive={isSel ? '#F59E0B' : '#000000'}
                emissiveIntensity={isSel ? 0.8 : 0}
                transparent={isLesioned}
                opacity={isLesioned ? 0.25 : 0.95}
              />
            </mesh>
          );
        })}
        {crown && mode === 'connectome68' && !members && hubs.filter((i) => !lesionedNodes.has(i)).map((i) => <mesh key={i} geometry={crown} position={[points[i]![0], points[i]![1] + 0.26, points[i]![2]]} scale={0.6} raycast={() => null}><meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.4} /></mesh>)}
        {[...lesionedNodes].map((i) => points[i] && <group key={i} position={points[i]}>{cross && <mesh geometry={cross} rotation={[0, 0, Math.PI / 4]} raycast={() => null}><meshStandardMaterial color="#f43f5e" emissive="#f43f5e" emissiveIntensity={0.5} /></mesh>}<Sprite file="sprites/sprite-lesion-reticle" at={[0, 0, 0]} size={1} /></group>)}
        {selectedAt && <><Sprite file="sprites/sprite-node-selection-ring" at={selectedAt} size={0.95} />{firing && <><Sprite file="particle-sprites/sprite-node-halo-ring" at={selectedAt} size={1.5} /><Sprite file="particle-sprites/sprite-photon-473nm" at={[selectedAt[0], selectedAt[1] + 0.9, selectedAt[2]]} size={0.7} bob={-0.8} /><Sparks from={selectedAt} targets={partners.slice(0, 14).map((i) => points[i]!)} /></>}</>}
      </StudioViewport>

      {/* Controls & Provenance Bar */}
      <div className="cx-card" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          <ProvenanceBadge status={graph.provenance} />
          <button type="button" className={`cx-btn${mode === 'connectome68' ? ' cx-btn-primary' : ''}`} onClick={() => { setMode('connectome68'); setLesionedNodes(new Set()); }}>
            68-Region Connectome (L8)
          </button>
          <button type="button" className={`cx-btn${mode === 'microcircuit' ? ' cx-btn-primary' : ''}`} onClick={() => { setMode('microcircuit'); setLesionedNodes(new Set()); }}>
            E/I Microcircuit (L5)
          </button>
          <button type="button" className={`cx-btn${colorByCommunity ? ' cx-btn-primary' : ''}`} onClick={() => setColorByCommunity((c) => !c)}>
            Community Coloring
          </button>
          {atlas && <button type="button" aria-pressed={surface} className={`cx-btn${surface ? ' cx-btn-primary' : ''}`} onClick={() => setSurface((v) => !v)}>Show areas</button>}
          {atlas && areas && (
            <select className="cx-select" aria-label="Highlight a network" value={networkId} onChange={(e) => setNetworkId(e.target.value)}>
              <option value="">All areas</option>
              {areas.rsns.map((r) => <option key={r.id} value={r.id}>{r.title}</option>)}
            </select>
          )}
          <select className="cx-select" aria-label="Style of the links" value={edgeStyle} onChange={(e) => setEdgeStyle(e.target.value as (typeof EDGE_STYLES)[number][0])}>
            {EDGE_STYLES.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <label style={{ fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            Edge Threshold:
            <input type="range" min={0} max={0.9} step={0.05} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
            <span className="tabular">{threshold.toFixed(2)}</span>
          </label>
          {selectedNodeIdx !== null && selectedNodeIdx < graph.n && (
            <button type="button" aria-pressed={firing} className={`cx-btn${firing ? ' cx-btn-primary' : ''}`} onClick={() => setFiring((v) => !v)}>{firing ? 'Stop the signal' : 'Send a signal'}</button>
          )}
          {selectedNodeIdx !== null && selectedNodeIdx < graph.n && (
            <button
              type="button"
              className="cx-btn cx-btn-danger"
              onClick={() =>
                setLesionedNodes((prev) => {
                  const next = new Set(prev);
                  if (next.has(selectedNodeIdx)) next.delete(selectedNodeIdx);
                  else next.add(selectedNodeIdx);
                  return next;
                })
              }
            >
              {`${lesionedNodes.has(selectedNodeIdx) ? 'Restore' : 'Remove'} ${nameOf(selectedNodeIdx)}`}
            </button>
          )}
        </div>
        {(network || selectedNodeIdx !== null) && (
          <p className="cx-note" aria-live="polite" style={{ flexBasis: '100%', margin: 0 }}>
            {network && <><strong>{network.title}.</strong> {network.summary} </>}
            {selectedNodeIdx !== null && selectedNodeIdx < graph.n && <><strong>{nameOf(selectedNodeIdx)}.</strong> {atlas && areas ? `${areas.parcels[selectedNodeIdx]!.role}. ` : ''}{partners.length} links shown{partners.length ? `, strongest to ${partners.slice(0, 3).map(nameOf).join('; ')}` : ''}.</>}
          </p>
        )}
      </div>
    </div>
  );
}
