// Grows the SWC morphologies: 30 registry cells, 12 variants and 12 reduced cable trees. Sizes follow textbook ranges; the shapes are generated, not traced.
// Usage: node scripts/assets/gen-morphologies.mjs    (then run gen-3d-cells.mjs, gen-cell-cards.mjs and gen-datasets.mjs)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, ROOT } from './kernels.mjs';
import { random } from './random.mjs';

const raw = JSON.parse(readFileSync(join(ROOT, 'registries/cellular-entities/cellular-entities.json'), 'utf8')), CELLS = Array.isArray(raw) ? raw : raw.items;
const SOMA = 1, AXON = 2, BASAL = 3, APICAL = 4, GLIA = 5, R32 = 2 ** (-2 / 3);
const unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); }, add = (a, b, k = 1) => a.map((x, i) => x + k * b[i]);

class Tree {
  constructor(seed, soma, somaAt = [0, 0, 0]) { this.q = random(seed); this.rows = [[1, SOMA, ...somaAt, soma, -1]]; }
  at(id) { return this.rows[id - 1].slice(2, 5); }
  node(type, p, r, parent) { this.rows.push([this.rows.length + 1, type, ...p, Math.max(0.12, r), parent]); return this.rows.length; }
  rand() { return unit([this.q.n(), this.q.n(), this.q.n()]); }
  /** A wavy path of `n` steps. Returns the ids. `pull` bends it, `flat` squeezes the direction axes. */
  path(from, type, dir, len, n, r0, r1, { wob = 0.15, pull = [0, 0, 0], flat = [1, 1, 1] } = {}) {
    let d = unit(dir.map((v, i) => v * flat[i])), id = from, p = this.at(from); const ids = [];
    if (from === 1) p = add(p, d, this.rows[0][5] * 0.8);
    for (let i = 1; i <= n; i++) { d = unit(add(add(d, this.rand(), wob), pull).map((v, k) => v * flat[k])); p = add(p, d, len / n); id = this.node(type, p, r0 + ((r1 - r0) * i) / n, id); ids.push(id); }
    ids.dir = d; return ids;
  }
  /** Binary branching. `levels` lists the length of every branch order. Daughter radii follow the 3/2 rule. */
  arbor(from, type, dir, levels, r, o = {}) {
    const { angle = 0.5, steps = 3 } = o, ids = this.path(from, type, dir, levels[0] * (o.exact ? 1 : 0.85 + 0.3 * this.q.u()), steps, r, r * 0.92, o), end = ids[ids.length - 1]; if (levels.length < 2) return;
    let side = this.rand().map((v, i) => v * (o.flat?.[i] ?? 1)); const along = side.reduce((a, v, i) => a + v * ids.dir[i], 0); side = unit(add(side, ids.dir, -along));
    for (const s of [1, -1]) this.arbor(end, type, add(ids.dir, side, s * Math.tan(angle * (0.75 + 0.5 * this.q.u()))), levels.slice(1), r * R32, o);
  }
  /** `n` stems spread over a cone (or the whole sphere) around `axis`. */
  stems(n, type, levels, r, { axis = [0, 1, 0], cone = Math.PI, from = 1, ...o } = {}) {
    const a = unit(axis), u = unit(Math.abs(a[1]) < 0.9 ? [a[2], 0, -a[0]] : [1, 0, 0]), w = [a[1] * u[2] - a[2] * u[1], a[2] * u[0] - a[0] * u[2], a[0] * u[1] - a[1] * u[0]];
    for (let i = 0; i < n; i++) { const c = 1 - ((i + 0.5) / n) * (1 - Math.cos(cone)), s = Math.sqrt(1 - c * c), t = i * 2.39996 + 0.3 * this.q.u(); this.arbor(from, type, a.map((v, k) => v * c + s * (Math.cos(t) * u[k] + Math.sin(t) * w[k])), levels, r, o); }
  }
  axon(dir, len, { collaterals = 3, colLen = 90, r = 0.6, n = 10, side, ...o } = {}) {
    const ids = this.path(1, AXON, dir, len, n, r * 1.3, r, { wob: 0.08, ...o }); for (let i = 0; i < collaterals; i++) { const at = ids[Math.floor(n * 0.3) + Math.floor((i * n * 0.65) / collaterals)], t = i * 2.4; this.arbor(at, AXON, side ?? [Math.cos(t), 0.1, Math.sin(t)], [colLen * 0.5, colLen * 0.5], r * 0.6, { wob: 0.2, steps: 2, angle: 0.5 }); } return ids;
  }
}
/** Pyramidal cell: basal skirt, apical trunk with oblique branches, tuft, axon towards the white matter. */
function pyramid(seed, { soma, trunk, obl, oblLen, tuft, tuftN = 2, basal, basalN = 5, r = 1.8, axon = 220, split = 1, wide = 0.6, steps = 2 }) {
  const t = new Tree(seed, soma), ids = t.path(1, APICAL, [0, 1, 0], trunk, Math.max(5, Math.round(trunk / 60)), r, r * 0.7, { wob: 0.06 });
  for (let i = 0; i < obl; i++) { const a = i * 2.4 + 0.5; t.arbor(ids[Math.floor(((i + 0.6) / obl) * (ids.length - 1))], APICAL, [Math.cos(a), 0.5, Math.sin(a)], [oblLen * 0.4, oblLen * 0.6], r * 0.35, { wob: 0.16, steps }); }
  if (tuft) for (let i = 0; i < tuftN * split; i++) { const a = (i / (tuftN * split)) * 6.283 + 0.4; t.arbor(ids[split > 1 && i % 2 ? ids.length - 3 : ids.length - 1], APICAL, [Math.cos(a) * wide, 1, Math.sin(a) * wide], tuft, r * 0.42, { wob: 0.14, angle: 0.42, steps }); }
  t.stems(basalN, BASAL, basal, r * 0.55, { axis: [0, -1, 0], cone: 1.75, wob: 0.16, angle: 0.5, steps }); t.axon([0.05, -1, 0], axon, { collaterals: 3, colLen: 110 }); return t;
}
const FLATZ = [1, 1, 0.12], FLATY = [1, 0.12, 1];
/** Purkinje cell: one stem that opens into a flat fan. */
const purkinje = (seed, levels, steps) => { const t = new Tree(seed, 13); const ids = t.path(1, APICAL, [0, 1, 0], 32, 2, 3.4, 3, { wob: 0.02 }), e = ids[1]; for (const s of [-1, 1]) t.arbor(e, APICAL, [s * 0.85, 0.6, 0], levels, 2.3, { flat: FLATZ, wob: 0.1, pull: [0, 0.1, 0], angle: 0.48, steps }); t.axon([0, -1, 0], 260, { collaterals: 2, colLen: 60, r: 0.8 }); return t; };
const microglia = (seed, n, levels, r, soma) => { const t = new Tree(seed, soma); t.stems(n, GLIA, levels, r, { wob: 0.24, angle: 0.6, steps: 2 }); return t; };
const basket = (seed, o = {}) => { const t = new Tree(seed, 7.5); t.stems(7, BASAL, [45, 95], 0.9, { wob: 0.12, angle: 0.35 }); const ids = t.path(1, AXON, [0.2, 1, 0], 60, 3, 0.7, 0.6, { wob: 0.1 }); t.stems(6, AXON, [60, 55, 45], 0.45, { from: ids[2], wob: 0.25, angle: 0.7, steps: 2, ...o }); return t; };
/** Chandelier cell: the axon ends in short vertical rows of synapses. */
const chandelier = (seed, n) => { const t = new Tree(seed, 7); t.stems(3, BASAL, [40, 70, 60], 0.8, { axis: [0, 1, 0], cone: 0.7, wob: 0.12 }); t.stems(3, BASAL, [40, 70], 0.8, { axis: [0, -1, 0], cone: 0.7, wob: 0.12 }); const a = t.path(1, AXON, [0, -1, 0.2], 25, 1, 0.6, 0.5)[0]; for (let i = 0; i < n; i++) { const th = (i / n) * 6.283, b = t.path(a, AXON, [Math.cos(th), 0.35 * Math.sin(i * 2.1), Math.sin(th)], 60 + 70 * t.q.u(), 3, 0.35, 0.3, { wob: 0.22 }); t.path(b[2], AXON, [0, -1, 0], 28, 3, 0.55, 0.5, { wob: 0.03 }); } return t; };
/** Martinotti cell: the axon climbs to layer 1 and spreads there. */
const martinotti = (seed, up, levels) => { const t = new Tree(seed, 7.5); t.stems(6, BASAL, [45, 85], 0.8, { axis: [0, -1, 0], cone: 2.1, wob: 0.13 }); const ids = t.path(1, AXON, [0.1, 1, 0], up, 8, 0.6, 0.5, { wob: 0.07 }); t.stems(5, AXON, levels, 0.4, { from: ids[7], axis: [0, 1, 0], cone: 1.5, wob: 0.18, flat: [1, 0.35, 1], steps: 2 }); return t; };
const motor = (seed, levels, soma = 25, n = 8) => { const t = new Tree(seed, soma); t.stems(n, BASAL, levels, 4, { wob: 0.1, angle: 0.4 }); t.axon([0, -1, 0.1], 700, { collaterals: 1, colLen: 110, r: 3, n: 12 }); return t; };
const ganglion = (seed, r1, levels, two) => { const t = new Tree(seed, 9); for (let i = 0; i < 6; i++) { const a = i * 1.047; t.arbor(1, BASAL, [Math.cos(a), 0.35, Math.sin(a)], levels, 0.9, { flat: FLATY, wob: 0.12, angle: 0.4, steps: 2 }); } if (two) { const s = t.node(SOMA, [r1, 0, 0], 6, -1); for (let i = 0; i < 4; i++) { const a = i * 1.57; t.arbor(s, BASAL, [Math.cos(a), 0.35, Math.sin(a)], [8, 10], 0.5, { flat: FLATY, wob: 0.1, steps: 2 }); } } t.path(1, AXON, [0.7, -1, 0], 40, 2, 0.6, 0.5, { wob: 0.02 }); const last = t.rows.length; t.path(last, AXON, [1, 0, 0], 320, 8, 0.5, 0.5, { wob: 0.03 }); return t; };

const BASE = {
  'pyramidal-l23': () => pyramid(11, { soma: 8.5, trunk: 170, obl: 5, oblLen: 110, tuft: [70, 60], basal: [30, 55, 50], r: 1.5 }),
  'pyramidal-l5': () => pyramid(12, { soma: 11, trunk: 620, obl: 7, oblLen: 150, tuft: [110, 90, 70], tuftN: 3, basal: [40, 75, 70], basalN: 6, r: 2.6, axon: 320 }),
  'stellate-l4': () => { const t = new Tree(13, 6.5); t.stems(7, BASAL, [30, 50, 45], 0.8, { wob: 0.15 }); t.axon([0, 1, 0.1], 230, { collaterals: 4, colLen: 100 }); return t; },
  'pyramidal-l6': () => pyramid(14, { soma: 8, trunk: 330, obl: 7, oblLen: 90, tuft: [50, 40], tuftN: 1, basal: [28, 50, 45], r: 1.4, axon: 260, wide: 0.3 }),
  'pyramidal-ca1': () => pyramid(15, { soma: 9, trunk: 320, obl: 9, oblLen: 120, tuft: [70, 65, 60], basal: [30, 55, 55], r: 1.9, axon: 190 }),
  'pyramidal-ca3': () => pyramid(16, { soma: 11.5, trunk: 140, obl: 2, oblLen: 110, tuft: [120, 110, 80], tuftN: 2, split: 2, basal: [40, 80, 75], basalN: 6, r: 2.6, axon: 230, wide: 0.9 }),
  'granule-dg': () => { const t = new Tree(17, 5.5); t.stems(3, APICAL, [45, 80, 75], 0.8, { cone: 0.55, wob: 0.09, angle: 0.3 }); t.axon([0, -1, 0], 170, { collaterals: 3, colLen: 45, r: 0.4 }); return t; },
  'interneuron-pv-basket': () => basket(18),
  'interneuron-pv-chandelier': () => chandelier(19, 16),
  'interneuron-sst': () => martinotti(20, 330, [70, 60]),
  'interneuron-vip': () => { const t = new Tree(21, 6); t.stems(2, BASAL, [60, 90, 70], 0.7, { axis: [0, 1, 0], cone: 0.35, wob: 0.09, angle: 0.25 }); t.stems(1, BASAL, [60, 90, 70], 0.7, { axis: [0, -1, 0], cone: 0.2, wob: 0.09, angle: 0.25 }); t.axon([0.3, -1, 0], 260, { collaterals: 5, colLen: 60, r: 0.4 }); return t; },
  purkinje: () => purkinje(22, [55, 45, 40, 36, 30], 2),
  // Parallel fibre is cut: in reality it runs for millimetres.
  'granule-cereb': () => { const t = new Tree(23, 3); for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.4, ids = t.path(1, BASAL, [Math.cos(a), 0.5 * Math.sin(i * 2), Math.sin(a)], 15, 3, 0.4, 0.35, { wob: 0.15 }); for (let k = 0; k < 3; k++) t.path(ids[2], BASAL, [Math.cos(a + k - 1), 0.5 * (k - 1), Math.sin(a + k - 1)], 4, 2, 0.35, 0.3, { wob: 0.3 }); } const up = t.path(1, AXON, [0, 1, 0], 150, 8, 0.15, 0.13, { wob: 0.05 }); for (const s of [-1, 1]) t.path(up[7], AXON, [s, 0, 0], 180, 8, 0.13, 0.12, { wob: 0.02 }); return t; },
  'golgi-cereb': () => { const t = new Tree(24, 9); t.stems(4, BASAL, [60, 90, 70], 0.9, { cone: 1.1, wob: 0.12, angle: 0.35 }); const a = t.path(1, AXON, [0, -1, 0], 25, 2, 0.6, 0.5)[1]; t.stems(8, AXON, [35, 35, 30], 0.35, { from: a, axis: [0, -1, 0], cone: 1.7, wob: 0.3, angle: 0.7, steps: 2 }); return t; },
  'msn-d1': () => { const t = new Tree(25, 7); t.stems(7, BASAL, [28, 65, 80], 0.9, { wob: 0.13, angle: 0.4 }); t.axon([0.2, -1, 0], 260, { collaterals: 3, colLen: 110, r: 0.4 }); return t; },
  'msn-d2': () => { const t = new Tree(26, 6.8); t.stems(5, BASAL, [28, 65, 80], 0.85, { wob: 0.13, angle: 0.4 }); t.axon([-0.2, -1, 0.1], 200, { collaterals: 4, colLen: 120, r: 0.4 }); return t; },
  'motor-alpha': () => motor(27, [110, 180, 210]),
  'sensory-drg': () => { const t = new Tree(28, 17, [70, 0, 0]), s = t.path(1, AXON, [-1, 0.15, 0], 55, 5, 2.2, 2, { wob: 0.1 })[4]; t.path(s, AXON, [-0.1, 1, 0], 380, 12, 1.9, 1.7, { wob: 0.05 }); t.path(s, AXON, [-0.1, -1, 0], 380, 12, 1.2, 1, { wob: 0.05 }); return t; },
  'retinal-ganglion': () => ganglion(29, 0, [40, 45, 35]),
  'thalamocortical-relay': () => { const t = new Tree(30, 10); t.stems(8, BASAL, [18, 45, 40, 30], 1.2, { wob: 0.13, angle: 0.55, steps: 2 }); t.axon([0, 1, 0.1], 330, { collaterals: 1, colLen: 60, r: 0.7 }); return t; },
  'trn-gaba': () => { const t = new Tree(31, 8.5); t.stems(6, BASAL, [60, 110, 90], 0.9, { wob: 0.08, angle: 0.25, flat: [1, 1, 0.18] }); t.axon([0, 0, 1], 240, { collaterals: 4, colLen: 80, r: 0.5 }); return t; },
  'dopamine-vta-snc': () => { const t = new Tree(32, 10); t.stems(4, BASAL, [70, 160, 150], 1.4, { wob: 0.07, angle: 0.3, flat: [1, 0.7, 0.6] }); t.axon([0.3, 1, 0], 420, { collaterals: 3, colLen: 120, r: 0.4 }); return t; },
  'astrocyte-protoplasmic': () => { const t = new Tree(33, 5); t.stems(8, GLIA, [14, 14, 11, 9], 1.1, { wob: 0.28, angle: 0.65, steps: 2 }); return t; },
  'astrocyte-fibrous': () => { const t = new Tree(34, 5); t.stems(14, GLIA, [55, 55], 0.6, { wob: 0.05, angle: 0.18, steps: 3 }); return t; },
  oligodendrocyte: () => { const t = new Tree(35, 4.5); for (let i = 0; i < 9; i++) { const a = i * 0.698, y = 0.8 * Math.sin(i * 2.3), e = t.path(1, GLIA, [Math.cos(a), y, Math.sin(a)], 28 + 10 * t.q.u(), 3, 0.6, 0.5, { wob: 0.14 })[2]; for (const s of [-1, 1]) t.path(e, GLIA, [0, s, 0], 34, 3, 1, 1, { wob: 0.01 }); } return t; },
  schwann: () => { const t = new Tree(36, 5, [3, 0, 0]); for (const s of [-1, 1]) t.path(1, GLIA, [-0.02, s, 0], 330, 11, 3.4, 3.1, { wob: 0.01 }); return t; },
  microglia: () => microglia(37, 7, [12, 13, 11, 8], 0.8, 4),
  'comp-dendritic-spine': () => { const t = new Tree(38, 0.6, [-3, 0, 0]); t.rows[0][1] = BASAL; t.path(1, BASAL, [1, 0, 0], 6, 6, 0.55, 0.5, { wob: 0.01 }); const n = t.path(4, BASAL, [0, 1, 0], 1, 3, 0.1, 0.1, { wob: 0.02 })[2]; t.path(n, BASAL, [0, 1, 0], 0.7, 3, 0.35, 0.3, { wob: 0.01 }); return t; },
};
const EXT = {
  'astrocyte-reactive-hypertrophic': () => { const t = new Tree(41, 8.5); t.stems(9, GLIA, [30, 28, 22], 2.4, { wob: 0.14, angle: 0.45 }); return t; },
  'interneuron-chandelier-cartridges': () => chandelier(42, 30),
  'interneuron-martinotti-l1tuft': () => martinotti(43, 380, [80, 65, 50]),
  'microglia-ameboid-phagocytic': () => microglia(44, 5, [5], 2.2, 8),
  'microglia-bushy-intermediate': () => microglia(45, 6, [8, 7, 6], 1.5, 6),
  'microglia-ramified-surveillance': () => microglia(46, 8, [12, 12, 11, 9], 0.7, 3.8),
  'motor-alpha-giant-multipolar': () => motor(47, [130, 190, 200, 160], 32, 10),
  'purkinje-planar-highres': () => purkinje(48, [48, 38, 32, 28, 26, 22], 2),
  'pyramidal-ca1-ltp-spines': () => { const t = pyramid(49, { soma: 9, trunk: 320, obl: 8, oblLen: 120, tuft: [70, 65], basal: [30, 55], r: 1.9, axon: 190 }); for (const row of t.rows.slice()) if (row[1] === APICAL && row[5] < 0.8) for (let k = 0; k < 3; k++) t.path(row[0], APICAL, t.rand(), 2.2, 1, 0.45, 0.45); return t; },
  'pyramidal-l5-mature-dense': () => pyramid(50, { soma: 12, trunk: 700, obl: 10, oblLen: 170, tuft: [110, 90, 70], tuftN: 4, basal: [40, 75, 70], basalN: 8, r: 3, axon: 320 }),
  'pyramidal-l5-young-sparse': () => pyramid(50, { soma: 9, trunk: 300, obl: 3, oblLen: 60, tuft: [40, 30], tuftN: 2, basal: [25, 40], basalN: 4, r: 1.7, axon: 180 }),
  'retinal-ganglion-midget-parasol': () => ganglion(51, 210, [45, 55, 45], true),
};
/** Reduced trees for the cable model: straight, equal steps, exact 3/2 rule. */
const cable = (soma, parts) => { const t = new Tree(60, soma); for (const p of parts) if (p.trunk) { const e = t.path(1, p.type, p.dir, p.trunk, p.n ?? 6, p.r, p.r, { wob: 0 }); if (p.levels) for (const s of [-1, 1]) t.arbor(e[e.length - 1], p.type, [s * (p.open ?? 0.6), p.dir[1], 0], p.levels, p.r * R32, { wob: 0, steps: 3, exact: true, flat: p.flat ?? [1, 1, 0.5] }); } else t.stems(p.n, p.type, p.levels, p.r, { wob: 0, steps: 3, exact: true, cone: p.cone ?? Math.PI, axis: p.axis ?? [0, 1, 0], flat: p.flat ?? [1, 1, 1] }); return t; };
const AX = (len, r = 0.5) => ({ trunk: len, type: AXON, dir: [0, -1, 0], r, n: 6 });
const CABLE = {
  'ca1-pyramidal-schaffer': () => cable(8, [{ trunk: 300, type: APICAL, dir: [0, 1, 0], r: 1.4, levels: [90, 80] }, { n: 4, type: BASAL, levels: [50, 80], r: 0.8, axis: [0, -1, 0], cone: 1.3 }, AX(200)]),
  'ca3-pyramidal-thorny': () => cable(10, [{ trunk: 80, type: APICAL, dir: [0, 1, 0], r: 2.2, n: 3, levels: [140, 130], open: 0.9 }, { n: 5, type: BASAL, levels: [70, 110], r: 1.1, axis: [0, -1, 0], cone: 1.4 }, AX(200)]),
  'dg-granule-bipolar': () => cable(5, [{ n: 2, type: APICAL, levels: [50, 100, 90], r: 0.9, cone: 0.5 }, AX(150, 0.25)]),
  'l23-pyramidal-canonical': () => cable(8, [{ trunk: 180, type: APICAL, dir: [0, 1, 0], r: 1.3, levels: [70, 60] }, { n: 5, type: BASAL, levels: [40, 80], r: 0.7, axis: [0, -1, 0], cone: 1.4 }, AX(200)]),
  'l5-pyramidal-rall-matched': () => cable(11, [{ trunk: 600, type: APICAL, dir: [0, 1, 0], r: 2.4, n: 10, levels: [110, 100, 80] }, { n: 6, type: BASAL, levels: [60, 110], r: 1.1, axis: [0, -1, 0], cone: 1.4 }, AX(300, 0.7)]),
  'purkinje-planar-arbor': () => cable(12, [{ trunk: 30, type: APICAL, dir: [0, 1, 0], r: 3, n: 2, levels: [60, 55, 50, 40], open: 1, flat: [1, 1, 0.02] }, AX(200)]),
  'pv-basket-multipolar': () => cable(7, [{ n: 7, type: BASAL, levels: [50, 100], r: 0.8 }, AX(120)]),
  'spinal-alpha-motoneuron': () => cable(25, [{ n: 9, type: BASAL, levels: [130, 200, 200], r: 3.8 }, AX(600, 2.5)]),
  'sst-martinotti-ascending': () => cable(7, [{ n: 5, type: BASAL, levels: [45, 90], r: 0.75, axis: [0, -1, 0], cone: 1.9 }, { trunk: 330, type: AXON, dir: [0, 1, 0], r: 0.4, n: 8, levels: [70, 60], open: 1.2 }]),
  'striatal-msn-radiate': () => cable(7, [{ n: 6, type: BASAL, levels: [30, 70, 90], r: 0.9 }, AX(180, 0.4)]),
  'thalamic-tc-bushy': () => cable(10, [{ n: 7, type: BASAL, levels: [20, 50, 45, 35], r: 1.4 }, AX(250, 0.7)]),
  'unbranched-cylinder-val': null,
};

let files = 0; const save = (dir, file, head, t) => {
  t.rows.forEach((q, i) => { if (q[0] !== i + 1 || q[6] >= q[0] || q.some((v) => !Number.isFinite(v))) throw new Error(`${file}: broken tree at row ${i + 1}`); });
  writeFileSync(join(ASSETS, 'models', dir, `${file}.swc`), `${head.map((l) => `# ${l}`).join('\n')}\n# n T x y z R P (micrometres). Types: 1 soma, 2 axon, 3 basal or multipolar dendrite, 4 apical dendrite, 5 glial process\n${t.rows.map((q) => q.map((v, i) => (i > 1 && i < 6 ? +v.toFixed(2) : v)).join(' ')).join('\n')}\n`); files++;
};
const NOTE = 'Generated by CORTEXIA for teaching. Not a traced cell. Axons are cut short.', human = (s) => s.replace(/-/g, ' ');
for (const c of CELLS) { const slug = c.id.slice(5).toLowerCase(), f = BASE[slug]; if (f) save('swc', `cell-${slug}`, [`${c.canonicalName} (${c.id})`, NOTE], f()); else if (!/ependymal|comp-ais/.test(slug)) throw new Error(`no recipe for ${c.id}`); }
for (const [k, f] of Object.entries(EXT)) save('swc-ext', `swc-${k}`, [`Variant: ${human(k)}`, NOTE], f());
for (const [k, f] of Object.entries(CABLE)) if (f) save('swc-compartments', `cable-${k}`, [`Reduced tree for the cable model: ${human(k)}`, `${NOTE} Daughter radii follow the 3/2 power rule of Rall.`], f());
for (const [dir, n] of [['swc', 30], ['swc-ext', 12], ['swc-compartments', 12]]) if (readdirSync(join(ASSETS, 'models', dir)).filter((f) => f.endsWith('.swc')).length !== n) throw new Error(`${dir}: unexpected number of files`);
console.log(`${files} morphologies`);
