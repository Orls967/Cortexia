// Posters of the 34 registered 3D scenes, projected from the 3D files. They show while a scene loads and on the page of the scene.
// Usage: node scripts/assets/gen-posters.mjs
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, ROOT } from './kernels.mjs';
import { FRONT, project } from './plates.mjs';
import { readGlb } from './raster.mjs';
import { DARK as T, esc, r, text, wrap } from './svg.mjs';

const SIDE = (p) => [p[2], -p[1], -p[0]], TOP = (p) => [p[0], p[2], p[1]], TILT = (p) => { const a = 0.5, b = 0.42, x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a); return [x, -(p[1] * Math.cos(b) - z * Math.sin(b)), p[1] * Math.sin(b) + z * Math.cos(b)]; }, BACKSIDE = (p) => { const a = 0.35, x = p[2] * Math.cos(a) + p[0] * Math.sin(a), z = -p[0] * Math.cos(a) + p[2] * Math.sin(a); return [x, -p[1], z]; };
const A = 'studio-a/', B = 'studio-b/', Cc = 'studio-c/', D = 'studio-d/';
const MAP = {
  'ASSET-BRAIN-WHOLE': [`${A}brain-whole-pial-wm-lod1`, SIDE], 'ASSET-HEMISPHERES-3D': [`${A}hemispheres-lr-lod1`, TOP], 'ASSET-LOBES-CORTEX-3D': [`${A}cerebral-lobes-6-lod1`, SIDE], 'ASSET-CORTICAL-GYRI-3D': [`${A}cortical-gyri-sulci-14-lod1`, SIDE], 'ASSET-HIPPOCAMPUS-3D': [`${A}hippocampus-subfields-lod1`, SIDE],
  'ASSET-AMYGDALA-3D': [`${A}amygdala-complex-lod1`, FRONT], 'ASSET-LIMBIC-SYSTEM-3D': [`${A}limbic-ring-lod1`, BACKSIDE], 'ASSET-BASAL-GANGLIA-3D': [`${A}basal-ganglia-nuclei-lod1`, BACKSIDE], 'ASSET-THALAMUS-HYPO-3D': [`${A}diencephalon-thalamus-hypo-lod1`, BACKSIDE], 'ASSET-CEREBELLUM-3D': [`${A}cerebellum-folia-nuclei-lod1`, TILT],
  'ASSET-BRAINSTEM-3D': [`${A}brainstem-nuclei-lod1`, BACKSIDE], 'ASSET-VENTRICLES-3D': [`${A}ventricular-meninges-lod1`, BACKSIDE], 'ASSET-SPINAL-CORD-3D': [`${A}spinal-cord-tracts-lod1`, TILT], 'ASSET-CRANIAL-NERVES-3D': [`${A}cranial-nerves-sensory-lod1`, BACKSIDE], 'ASSET-PNS-OVERVIEW': [`${A}pns-autonomic-overview-lod1`, FRONT],
  'ASSET-WHITE-MATTER-TRACTS': [`${A}white-matter-tracts-lod1`, SIDE], 'ASSET-CORTICAL-COLUMN-3D': [`${A}cortical-column-L1-L6-lod1`, TILT], 'ASSET-NEURON-PYRAMIDAL-3D': [`${B}neuron-pyramidal-pack-lod1`, FRONT], 'ASSET-NEURON-INTERNEURON-3D': [`${B}neuron-interneuron-pack-lod1`, FRONT], 'ASSET-NEURON-CEREBELLAR-3D': [`${B}neuron-cerebellar-pack-lod1`, FRONT],
  'ASSET-NEURON-SUBCORTICAL-3D': [`${B}neuron-subcortical-pack-lod1`, FRONT], 'ASSET-GLIA-MICROENV-3D': [`${B}glia-microenv-pack-lod1`, FRONT], 'ASSET-AIS-NODE-RANVIER-3D': [`${B}subcellular-ais-node-ranvier-lod1`, FRONT], 'ASSET-DENDRITIC-SPINE-3D': [`${B}subcellular-dendritic-spine-lod1`, FRONT], 'ASSET-AXONAL-TRANSPORT-3D': [`${B}subcellular-axonal-transport-lod1`, FRONT],
  'ASSET-CHEMICAL-SYNAPSE-3D': [`${Cc}synapse-chemical-tripartite-lod1`, FRONT], 'ASSET-ELECTRICAL-GAP-3D': [`${Cc}synapse-electrical-connexon-lod1`, TILT], 'ASSET-ION-CHANNELS-GATING-3D': [`${Cc}molecular-ion-channels-pack-lod1`, FRONT], 'ASSET-RECEPTORS-NMDAR-AMPAR-3D': [`${Cc}molecular-receptors-pack-lod1`, FRONT], 'ASSET-INTRACELLULAR-CASCADE-3D': [`${Cc}molecular-signaling-cascade-lod1`, FRONT],
  'ASSET-NET-MICROCIRCUIT-EI': [`${D}network-microcircuit-ei-props`, TILT], 'ASSET-NET-HIPP-TRISYNAPTIC': [`${D}network-hippocampus-trisynaptic`, FRONT], 'ASSET-NET-CONNECTOME-68': [`${D}network-connectome-brain-hull`, TOP], 'ASSET-NET-SYNTHETIC-BENCHMARK': [`${D}network-synthetic-shell-props`, TILT],
};
/** Rows of small models become a grid of separate drawings. */
const GRID = new Set(['ASSET-NEURON-PYRAMIDAL-3D', 'ASSET-NEURON-INTERNEURON-3D', 'ASSET-NEURON-CEREBELLAR-3D', 'ASSET-NEURON-SUBCORTICAL-3D', 'ASSET-GLIA-MICROENV-3D', 'ASSET-ION-CHANNELS-GATING-3D', 'ASSET-RECEPTORS-NMDAR-AMPAR-3D']);
const LIE = (p) => [p[1], p[0], p[2]], load = (f) => readGlb(readFileSync(join(ASSETS, 'models', `${f}.glb`))), hull = () => [{ ...load(`${A}brain-whole-pial-wm-lod1`).sort((a, b) => size(b) - size(a))[0], opacity: 0.3, color: '#64748b' }];
const ext = (p, c) => { let a = Infinity, b = -Infinity; for (let i = c; i < p.tris.length; i += 3) { a = Math.min(a, p.tris[i]); b = Math.max(b, p.tris[i]); } return [a, b]; }, size = (p) => [0, 1, 2].reduce((s, c) => { const [a, b] = ext(p, c); return s * (b - a); }, 1);
MAP['ASSET-AIS-NODE-RANVIER-3D'][1] = LIE; MAP['ASSET-SPINAL-CORD-3D'][1] = LIE; MAP['ASSET-NET-MICROCIRCUIT-EI'][1] = FRONT;
const regions = (side) => readdirSync(join(ASSETS, 'models/studio-d/dk68')).filter((f) => f.startsWith(side)).flatMap((f) => load(`${D}dk68/${f.slice(0, -4)}`)).map((p) => ({ ...p, opacity: 1 }));
const EXTRA = {
  'ASSET-BRAIN-WHOLE': () => [...hull(), ...regions('lh')],
  'ASSET-CORTICAL-GYRI-3D': (P) => [...hull(), ...P], 'ASSET-AMYGDALA-3D': (P) => [...hull(), ...P], 'ASSET-HIPPOCAMPUS-3D': (P) => P,
  'ASSET-NET-CONNECTOME-68': (P) => [...P.map((p) => ({ ...p, opacity: 0.3 })), ...regions('')],
};
/** Ring network with a few long links, as in the scene of the Watts-Strogatz graph. */
const ring = () => { const n = 28, P = Array.from({ length: n }, (_, i) => [320 + 165 * Math.cos((i / n) * 2 * Math.PI), 172 + 145 * Math.sin((i / n) * 2 * Math.PI)]), L = (a, b, c, o) => `<path d="M${P[a % n].map(r).join(' ')}L${P[b % n].map(r).join(' ')}" stroke="${c}" stroke-width="1.6" stroke-opacity="${o}"/>`; return P.map((_, i) => L(i, i + 1, '#38bdf8', 0.7) + L(i, i + 2, '#38bdf8', 0.4)).join('') + [[1, 12], [4, 19], [7, 24], [10, 26], [15, 27], [3, 14]].map(([a, b]) => L(a, b, '#f59e0b', 0.9)).join('') + P.map(([x, y], i) => `<circle cx="${r(x)}" cy="${r(y)}" r="${[1, 12, 19, 26].includes(i) ? 9 : 6}" fill="${[1, 12, 19, 26].includes(i) ? '#f59e0b' : '#38bdf8'}"/>`).join(''); };
const reg = JSON.parse(readFileSync(join(ROOT, 'public/data/reg/assets.json'), 'utf8')), list = Array.isArray(reg) ? reg : Object.values(reg)[0], W = 640, H = 400;
const report = [];
for (const a of list) {
  const [file, f] = MAP[a.id], src = join(ASSETS, 'models', `${file}.glb`); if (!existsSync(src)) throw new Error(src);
  let parts = readGlb(readFileSync(src)); parts = EXTRA[a.id]?.(parts) ?? parts; const title = wrap(a.name, 14, W - 40, false, true); let art = '';
  if (a.id === 'ASSET-NET-SYNTHETIC-BENCHMARK') art = ring();
  else if (GRID.has(a.id)) {
    const items = parts.filter((p) => { const [x0, x1] = ext(p, 0), [y0, y1] = ext(p, 1); return !(parts.length > 6 && (x1 - x0) / (y1 - y0) > 12); }).map((p) => ({ e: ext(p, 0), l: [p] })).sort((q, z) => q.e[0] - z.e[0]).reduce((o, q) => { const z = o.at(-1); if (z && q.e[0] < z.e[1]) { z.e[1] = Math.max(z.e[1], q.e[1]); z.l.push(...q.l); } else o.push(q); return o; }, []);
    const n = items.length, cols = n <= 4 ? n : Math.ceil(n / 2), rows = Math.ceil(n / cols), cw = (W - 40) / cols, ch = (H - 84) / rows;
    items.forEach((q, i) => { const t = project(q.l, f, 100, { grid: 40 }), w = Math.min(cw - 14, (ch - 12) / (t.h / 100)), p = project(q.l, f, w, { grid: Math.round(Math.max(150, w * 1.6)) }); art += p.svg(20 + (i % cols) * cw + (cw - w) / 2, 16 + Math.floor(i / cols) * ch + (ch - p.h) / 2); }); report.push(`${a.id} ${n} items`);
  } else { const t = project(parts, f, 100, { grid: 60 }), w = Math.min(W - 40, (H - 84) / (t.h / 100)), p = project(parts, f, w, { grid: Math.round(Math.min(520, w * 1.15)) }); art = p.svg((W - w) / 2, 16 + (H - 84 - p.h) / 2); }
  writeFileSync(join(ASSETS, `previews/assets-3d/${a.id.toLowerCase()}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(`${a.name}, drawn from the 3D scene`)}"><rect width="${W}" height="${H}" rx="12" fill="${T.bg}"/>${art}${title.map((l, i) => text(W / 2, H - 14 - (title.length - 1 - i) * 19, l, { size: 14, weight: 600, anchor: 'middle' })).join('')}</svg>\n`);
}
console.log(report.join('\n'));
