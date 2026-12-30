import * as THREE from 'three';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { PLYLoader } from 'three/examples/jsm/loaders/PLYLoader.js';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { assetUrl, extOf, loadAssetJson, loadAssetText } from '../../../data/assets';

// The mesh decoder is served from this site (assets/draco), so the viewer never calls a third-party CDN.
let gltf: GLTFLoader | null = null;
function gltfLoader(): GLTFLoader {
  if (!gltf) {
    const draco = new DRACOLoader();
    draco.setDecoderPath(assetUrl('draco/'));
    gltf = new GLTFLoader().setDRACOLoader(draco);
  }
  return gltf;
}

const plain = (geometry: THREE.BufferGeometry) => {
  if (!geometry.getAttribute('normal')) geometry.computeVertexNormals();
  const colored = Boolean(geometry.getAttribute('color'));
  return new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: colored ? '#ffffff' : '#7dd3fc', vertexColors: colored, roughness: 0.6, side: THREE.DoubleSide }));
};

export interface SwcNode { id: number; type: number; x: number; y: number; z: number; r: number; parent: number }
export const SWC_TYPES: Record<number, { name: string; color: string }> = {
  1: { name: 'Soma', color: '#f59e0b' }, 2: { name: 'Axon', color: '#06b6d4' }, 3: { name: 'Basal dendrite', color: '#a855f7' }, 4: { name: 'Apical dendrite', color: '#f43f5e' }, 5: { name: 'Glial process', color: '#34d399' },
};

export function parseSwc(text: string): SwcNode[] {
  return text.split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => {
    const [id, type, x, y, z, r, parent] = l.trim().split(/\s+/).map(Number);
    return { id: id!, type: type!, x: x!, y: y!, z: z!, r: r!, parent: parent! };
  });
}

function swcGroup(nodes: SwcNode[]): THREE.Group {
  const group = new THREE.Group();
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const up = new THREE.Vector3(0, 1, 0);
  const materials = new Map<number, THREE.MeshStandardMaterial>();
  const material = (type: number) => {
    let m = materials.get(type);
    if (!m) { m = new THREE.MeshStandardMaterial({ color: SWC_TYPES[type]?.color ?? '#7dd3fc', roughness: 0.6 }); materials.set(type, m); }
    return m;
  };
  for (const n of nodes) {
    const p = byId.get(n.parent);
    if (!p || n.type === 1) {
      const soma = new THREE.Mesh(new THREE.SphereGeometry(n.r, 20, 14), material(n.type));
      soma.position.set(n.x, n.y, n.z);
      group.add(soma);
      if (!p) continue;
    }
    const a = new THREE.Vector3(p.x, p.y, p.z), b = new THREE.Vector3(n.x, n.y, n.z), d = b.clone().sub(a), len = d.length();
    if (len < 1e-6) continue;
    // Thin processes are drawn at least 0.6 µm wide so that fine branches stay visible.
    const startR = p.type === 1 ? n.r : p.r;
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(Math.max(0.6, n.r), Math.max(0.6, startR), len, 7, 1, false), material(n.type));
    seg.position.copy(a).addScaledVector(d, 0.5);
    seg.quaternion.setFromUnitVectors(up, d.normalize());
    group.add(seg);
  }
  return group;
}

interface StreamlineFile { streamlines: { pointsMniMm: [number, number, number][] }[] }

/** Tract points are MNI millimetres (x right, y anterior, z superior); segments are coloured by direction as in DTI maps. */
function streamlineGroup(file: StreamlineFile): THREE.Group {
  const group = new THREE.Group();
  for (const { pointsMniMm: pts } of file.streamlines) {
    const pos: number[] = [], col: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i]!, q = pts[Math.min(pts.length - 1, i + 1)]!, o = pts[Math.max(0, i - 1)]!;
      const d = [q[0] - o[0], q[1] - o[1], q[2] - o[2]], len = Math.hypot(d[0]!, d[1]!, d[2]!) || 1;
      pos.push(p[0], p[2], -p[1]);
      col.push(Math.abs(d[0]!) / len, Math.abs(d[1]!) / len, Math.abs(d[2]!) / len);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    group.add(new THREE.Line(g, new THREE.LineBasicMaterial({ vertexColors: true })));
  }
  return group;
}

export async function loadModel(path: string): Promise<THREE.Object3D> {
  const url = assetUrl(path);
  if (path.endsWith('.streamlines.json')) {
    const group = streamlineGroup(await loadAssetJson<StreamlineFile>(path));
    group.userData.unitMetres = 1e-3;
    return group;
  }
  switch (extOf(path)) {
    case 'glb': {
      const { scene, asset } = await gltfLoader().loadAsync(url);
      scene.userData.unitMetres = unitMetres((asset as { extras?: { unit?: unknown } }).extras?.unit);
      return scene;
    }
    case 'stl': return plain(await new STLLoader().loadAsync(url));
    case 'ply': return plain(await new PLYLoader().loadAsync(url));
    case 'swc': {
      const group = swcGroup(parseSwc(await loadAssetText(path)));
      group.userData.unitMetres = 1e-6;
      return group;
    }
    case 'obj': {
      const loader = new OBJLoader();
      try {
        const materials = await new MTLLoader().loadAsync(url.replace(/\.obj$/, '.mtl'));
        materials.preload();
        loader.setMaterials(materials);
      } catch { /* the mesh is still useful without its material file */ }
      return loader.loadAsync(url);
    }
    default: throw new Error(`No 3D loader for ${path}`);
  }
}

const PREFIX: Record<string, number> = { m: 1, mm: 1e-3, µm: 1e-6, nm: 1e-9, angstrom: 1e-10 };

/** Real length of one model unit, read from the note the library's generators store in each file ("metre", "1 = 100 µm"). */
function unitMetres(note: unknown): number | undefined {
  if (note === 'metre') return 1;
  const m = typeof note === 'string' ? /^1 = ([\d.]+) (µm|nm|mm|m|angstrom)\b/.exec(note) : null;
  return m ? Number(m[1]) * PREFIX[m[2]!]! : undefined;
}

/** Centres an object and scales it to a fixed radius so that every model fits the same camera views. */
export function fitObject(object: THREE.Object3D, radius = 3): THREE.Group {
  const holder = new THREE.Group();
  const box = new THREE.Box3().setFromObject(object);
  if (!box.isEmpty()) {
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const k = radius / (sphere.radius || 1);
    holder.scale.setScalar(k);
    holder.position.copy(sphere.center).multiplyScalar(-k);
    const unit = object.userData.unitMetres as number | undefined;
    if (unit) holder.userData.metresPerUnit = unit / k;
  }
  holder.add(object);
  return holder;
}

export function disposeObject(object: THREE.Object3D): void {
  object.traverse((o) => {
    const m = o as THREE.Mesh;
    m.geometry?.dispose();
    for (const mat of Array.isArray(m.material) ? m.material : m.material ? [m.material] : []) mat.dispose();
  });
}
