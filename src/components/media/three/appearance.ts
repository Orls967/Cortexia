// Surface styles, tissue materials, light environments and ground pictures for the model viewer. Every file loads only when it is chosen.
import * as THREE from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { assetUrl } from '../../../data/assets';

interface Style { id: string; name: string; group: 'Render style' | 'Tissue'; matcap?: string; maps?: Partial<Record<'map' | 'normalMap' | 'roughnessMap' | 'bumpMap' | 'aoMap', string>> }
const cap = (file: string, name: string): Style => ({ id: file, name, group: 'Render style', matcap: file });
const bio = (id: string, name: string): Style => ({ id, name, group: 'Tissue', maps: { map: `pbr-bio/bio-${id}-albedo`, normalMap: `pbr-bio/bio-${id}-normal`, roughnessMap: `pbr-bio/bio-${id}-roughness` } });
const set = (id: string, name: string, maps: Style['maps']): Style => ({ id, name, group: 'Tissue', maps: maps! });

export const STYLES: Style[] = [
  cap('matcaps/matcap-golgi-silver', 'Golgi silver stain'), cap('matcaps/matcap-nissl-violet', 'Nissl violet stain'), cap('matcaps/matcap-electron-microscopy-sem', 'Electron microscope'), cap('matcaps/matcap-fluorescence-gfp', 'Green fluorescence'), cap('matcaps/matcap-fluorescence-rfp', 'Red fluorescence'), cap('matcaps/matcap-xray-radiograph', 'X-ray'),
  cap('matcaps/matcap-cortex-clay', 'Clay'), cap('matcaps/matcap-glass-cyan', 'Blue glass'), cap('matcaps/matcap-myelin-pearl', 'Pearl'), cap('matcaps/matcap-synapse-amber', 'Amber'), cap('matcaps/matcap-heatmap-ceramic', 'Ceramic'), cap('matcaps/matcap-wire-rim-ice', 'Ice rim'), cap('pbr/matcap-scientific-glass', 'Dark glass'), cap('pbr/matcap-subsurface-tissue', 'Soft tissue'),
  bio('cortical-sulci', 'Cortex'), bio('white-matter-anisotropy', 'White matter'), bio('myelin-lamellae', 'Myelin'), bio('nissl-cytoplasm', 'Cytoplasm with Nissl bodies'), bio('astrocyte-gfap', 'Astrocyte filaments'), bio('capillary-endothelium', 'Vessel wall'), bio('lipid-bilayer', 'Membrane'), bio('psd-electron-dense', 'Postsynaptic density'),
  set('gyri', 'Folds, own colours', { normalMap: 'pbr/cortex-gyri-normal', roughnessMap: 'pbr/cortex-gyri-roughness', aoMap: 'pbr/cortex-gyri-ao' }), set('folia', 'Cerebellar folia, own colours', { normalMap: 'pbr/cerebellum-folia-normal', bumpMap: 'pbr/cerebellum-folia-bump', aoMap: 'pbr/cerebellum-folia-ao' }),
  set('phospholipid', 'Phospholipid membrane', { map: 'pbr/membrane-phospholipid-albedo', normalMap: 'pbr/membrane-phospholipid-normal', roughnessMap: 'pbr/membrane-phospholipid-roughness' }), set('lamellar', 'Myelin layers, own colours', { normalMap: 'pbr/myelin-lamellar-normal', roughnessMap: 'pbr/myelin-lamellar-roughness' }),
  set('fibres', 'Fibre direction, own colours', { normalMap: 'pbr/white-matter-fiber-normal', roughnessMap: 'pbr/white-matter-anisotropy-roughness' }), set('soma', 'Cell membrane, own colours', { normalMap: 'pbr/soma-membrane-normal' }), set('subcortical', 'Deep tissue, own colours', { normalMap: 'pbr/subcortical-tissue-normal' }), set('csf', 'Fluid surface, own colours', { normalMap: 'pbr/ventricle-csf-normal' }),
  set('microtubule', 'Microtubules, own colours', { bumpMap: 'pbr/dendrite-microtubule-bump' }), set('microvessels', 'Small vessels', { map: 'pbr/cortex-microvasculature-albedo' }), set('psd95', 'PSD-95 pattern', { map: 'pbr/psd95-electron-dense-albedo' }),
  set('endfeet', 'Endfeet relief, own colours', { bumpMap: 'micro-detail/bump-astrocyte-endfeet' }), set('fold-relief', 'Fold relief, own colours', { bumpMap: 'micro-detail/bump-gyral-folding' }), set('heads', 'Lipid heads, own colours', { bumpMap: 'micro-detail/bump-lipid-bilayer-heads' }), set('lamellae', 'Lamella relief, own colours', { bumpMap: 'micro-detail/bump-myelin-lamellae' }), set('lattice', 'Scaffold relief, own colours', { bumpMap: 'micro-detail/bump-psd-scaffold-lattice' }), set('endothelium', 'Vessel relief, own colours', { bumpMap: 'micro-detail/bump-vascular-endothelium' }),
];
export const LIGHTS: [file: string, name: string][] = [
  ['env-maps/env-bright-microscopy-lab.png', 'Bright lab'], ['env-maps/env-clinical-mri-neutral.png', 'Neutral'], ['env-maps/env-surgical-overhead-softbox.png', 'Overhead lamp'], ['env-maps/env-print-studio-white.png', 'White studio'], ['env-maps/env-warm-anatomical-atlas.png', 'Warm atlas'], ['env-maps/env-high-contrast-rim-a11y.png', 'High contrast edges'], ['env-maps/env-dark-observatory-rim.png', 'Dark with rim light'],
  ['env-maps/env-confocal-fluorescence-dark.png', 'Confocal microscope'], ['env-maps/env-electron-microscope-sem.png', 'Electron microscope'], ['env-maps/env-cryo-em-monochrome.png', 'Cryo-EM grey'], ['env-maps/env-synaptic-bioluminescence.png', 'Glowing synapse'], ['env-maps/env-connectome-cosmos.png', 'Star field'], ['hdri/cortexia-clinical-bright.hdr', 'Clinical, high range'], ['hdri/studio-scientific-dark.hdr', 'Dark studio, high range'], ['hdri/studio-biophysics-rim.hdr', 'Rim light, high range'],
];
export const GROUNDS: [file: string, name: string][] = [
  ['pbr/cap-mni-cross-section-grid', 'Grid'], ['micro-detail/decal-stereotaxic-mm-ruler', 'Fine grid'], ['micro-detail/decal-compass-ras-rose', 'Compass'], ['micro-detail/decal-electrode-grid-ecog', 'Electrode grid'], ['micro-detail/decal-ion-pore-rings', 'Rings'], ['micro-detail/decal-synaptic-vesicle-coat', 'Coat pattern'], ['micro-detail/decal-scale-bar-10um', 'Scale bar picture'],
];

const loader = new THREE.TextureLoader();
export async function loadPicture(file: string, color: boolean): Promise<THREE.Texture> {
  const t = await loader.loadAsync(assetUrl(`textures/${file}.png`));
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
export async function loadEnvironment(file: string): Promise<THREE.Texture> {
  const url = assetUrl(`textures/${file}`);
  const t = file.endsWith('.hdr') ? await new HDRLoader().loadAsync(url) : await loader.loadAsync(url);
  if (!file.endsWith('.hdr')) t.colorSpace = THREE.SRGBColorSpace;
  t.mapping = THREE.EquirectangularReflectionMapping;
  return t;
}

/** Box projection: each vertex takes the two axes its normal faces least. `size` is the length of one tile. */
function addBoxUv(g: THREE.BufferGeometry, size: number) {
  if (g.getAttribute('uv')) return;
  if (!g.getAttribute('normal')) g.computeVertexNormals();
  const p = g.getAttribute('position'), n = g.getAttribute('normal'), uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const x = Math.abs(n.getX(i)), y = Math.abs(n.getY(i)), z = Math.abs(n.getZ(i));
    const [a, b] = x >= y && x >= z ? [p.getZ(i), p.getY(i)] : y >= z ? [p.getX(i), p.getZ(i)] : [p.getX(i), p.getY(i)];
    uv[2 * i] = a / size; uv[2 * i + 1] = b / size;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

/** Swaps the materials of an object. Returns a function that puts the original ones back and frees the new ones. */
export async function applyStyle(object: THREE.Object3D, id: string): Promise<() => void> {
  const style = STYLES.find((s) => s.id === id);
  if (!style) return () => {};
  const textures: Record<string, THREE.Texture> = {};
  if (style.matcap) textures.matcap = await loadPicture(style.matcap, true);
  else await Promise.all(Object.entries(style.maps ?? {}).map(async ([slot, file]) => { textures[slot] = await loadPicture(file, slot === 'map'); }));
  const before: [THREE.Mesh, THREE.Material | THREE.Material[]][] = [], made = new Map<THREE.Material, THREE.Material>();
  const radius = new THREE.Box3().setFromObject(object).getBoundingSphere(new THREE.Sphere()).radius || 1;
  object.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh || Array.isArray(mesh.material)) return;
    const old = mesh.material as THREE.MeshStandardMaterial;
    before.push([mesh, old]);
    if (!style.matcap) addBoxUv(mesh.geometry, (radius / 3 / mesh.getWorldScale(new THREE.Vector3()).x));
    let next = made.get(old);
    if (!next) {
      const shared = { transparent: old.transparent, opacity: old.opacity, side: old.side, depthWrite: old.depthWrite };
      next = style.matcap ? new THREE.MeshMatcapMaterial({ ...shared, matcap: textures.matcap! }) : new THREE.MeshStandardMaterial({ ...shared, color: textures.map ? '#ffffff' : old.color, roughness: textures.roughnessMap ? 1 : 0.55, bumpScale: 3, ...textures });
      made.set(old, next);
    }
    mesh.material = next;
  });
  return () => {
    for (const [mesh, material] of before) mesh.material = material;
    for (const m of made.values()) m.dispose();
    for (const t of Object.values(textures)) t.dispose();
  };
}
