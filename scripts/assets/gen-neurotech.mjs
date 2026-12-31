// The 16 recording and stimulation devices, drawn in their usual size. Usage: node scripts/assets/gen-neurotech.mjs
import { join } from 'node:path';
import { ASSETS } from './kernels.mjs';
import { ball, box, lathe, light, mirror, part, place, polar, ring, rod, seq, slab, tube, triangles, writeGlb } from './mesh.mjs';

const D = Math.PI / 180, METAL = { metal: 0.75, rough: 0.35 }, GOLD = '#fbbf24', STEEL = '#cbd5e1', PLASTIC = '#334155', BLUE = '#38bdf8', SKIN = '#c9a58f';
/** Geometry is written in a handy unit; `unit` turns it into metres after the vertices were merged. */
const save = (name, unit, title, note, parts) => { const list = parts.flat(), face = list.some((p) => p.name === 'head') ? -unit : unit; /* the face looks at the viewer */ for (const p of list) p.g = p.g.clone().scale(face, unit, face); const b = writeGlb(join(ASSETS, `models/neurotech/${name}.glb`), list, { title, unit: 'metre', note, provenance: 'Schematic, drawn by scripts/assets/gen-neurotech.mjs with typical published dimensions' }); console.log(name.padEnd(34), Math.round(triangles(list)), 'triangles', Math.round(b / 1024), 'KB'); };

/* head in millimetres: x right, y up, front is -z */
const HR = [76, 88, 96], head = (opacity = 1) => {
  const ear = (s) => [place(ball([0, 0, 0], 1, 14), [s * 77, -30, 6], [7, 17, 12], [0, s * 0.4, 0])];
  return [part('head', SKIN, [place(ball([0, 0, 0], 1, 40), [0, 0, 0], HR), place(ball([0, 0, 0], 1, 30), [0, -52, -26], [57, 66, 66]), place(ball([0, 0, 0], 1, 14), [0, -44, -94], [11, 18, 13]), rod([0, -60, 18], [0, -150, 26], 52, 58, 28), ...ear(1), ...ear(-1)], { opacity, rough: 0.85 })]; };
/** Point on the scalp: angle from the top, direction measured from the front, positive to the right. */
const scalp = (inc, az, lift = 0) => { const a = inc * D, b = az * D, n = [Math.sin(a) * Math.sin(b), Math.cos(a), -Math.sin(a) * Math.cos(b)], k = 1 / Math.hypot(n[0] / HR[0], n[1] / HR[1], n[2] / HR[2]); return { p: n.map((v) => v * (k + lift)), n }; };
const disc = (s, r0, h, r1 = r0, seg = 18) => rod(s.p, s.p.map((v, i) => v + s.n[i] * h), r0, r1, seg);
const TEN20 = { Fp1: [72, -18], Fp2: [72, 18], F7: [72, -54], F3: [48, -42], Fz: [36, 0], F4: [48, 42], F8: [72, 54], T7: [72, -90], C3: [36, -90], Cz: [0, 0], C4: [36, 90], T8: [72, 90], P7: [72, -126], P3: [48, -138], Pz: [36, 180], P4: [48, 138], P8: [72, 126], O1: [72, -162], O2: [72, 162] };

{ // EEG cap
  const E = Object.values(TEN20).map(([a, b]) => scalp(a, b)), arcs = [];
  const path = (list) => tube(list.map(([a, b]) => scalp(a, b, 1.5).p), 1.6, { seg: 40, sides: 6 });
  arcs.push(path([[95, -90], [72, -90], [36, -90], [0, 0], [36, 90], [72, 90], [95, 90]]), path([[80, 0], [36, 0], [0, 0], [36, 180], [80, 180]]), path(seq(24, (i) => [74, i * 15 - 180]).concat([[74, 180]])), path([[72, -54], [48, -42], [36, 0], [48, 42], [72, 54]]), path([[72, -126], [48, -138], [36, 180], [48, 138], [72, 126]]));
  save('tech-eeg-10-20-cap-frame', 0.001, 'EEG cap, 10–20 system', '19 electrodes at the standard places', [head(), part('straps', '#1d4ed8', arcs), part('electrode-holders', '#e2e8f0', E.map((s) => disc(s, 6.5, 4))), part('electrodes', GOLD, E.map((s) => disc({ p: s.p.map((v, i) => v + 3.9 * s.n[i]), n: s.n }, 4, 1.6)), METAL)]);
}
{ // MEG with optically pumped magnetometers
  const S = [scalp(0, 0, 9), ...[[26, 6], [50, 11], [74, 15], [94, 17]].flatMap(([a, n]) => seq(n, (i) => [a, (360 * i) / n])).filter(([a, b]) => a < 90 || Math.abs(((b + 180) % 360) - 180) > 62).map(([a, b]) => scalp(a, b, 9))];
  const cube = (s, len, w, h, o) => { const g = box([0, len / 2 + o, 0], [w, len, h]), [x, y, z] = s.n; return place(g, s.p, null, null) && orient(box([0, len / 2 + o, 0], [w, len, h]), s, [x, y, z]); };
  save('tech-meg-opm-helmet', 0.001, 'MEG helmet with small magnetic sensors', `${S.length} sensors of 12 × 17 × 24 mm`, [head(), part('helmet', '#94a3b8', [orientShell(6)], { opacity: 0.22 }), part('sensors', BLUE, S.map((s) => cube(s, 24, 17, 12, 0))), part('caps', '#0f172a', S.map((s) => cube(s, 3, 15, 10, 24))), part('cables', '#64748b', S.map((s) => { const a = s.p.map((v, i) => v + 27 * s.n[i]), b = s.p.map((v, i) => v + 44 * s.n[i]); return tube([a, b, [b[0] * 0.8, b[1] + 26, b[2] + 24]], 1.2, { seg: 10, sides: 5 }); }))]);
}
function orient(g, s) { const [x, y, z] = s.n, t = Math.acos(Math.max(-1, Math.min(1, y))), ax = Math.hypot(x, z) < 1e-6 ? [1, 0, 0] : [z / Math.hypot(x, z), 0, -x / Math.hypot(x, z)], c = Math.cos(t), q = Math.sin(t), k = 1 - c, [u, , w] = ax, P = g.attributes.position, N = g.attributes.normal; const R = [[c + u * u * k, -w * q, u * w * k], [w * q, c, -u * q], [u * w * k, u * q, c + w * w * k]]; for (const A of [P, N]) for (let i = 0; i < A.count; i++) { const v = [A.getX(i), A.getY(i), A.getZ(i)], o = R.map((m) => m[0] * v[0] + m[1] * v[1] + m[2] * v[2]); A.setXYZ(i, ...o); } return g.translate(...s.p); }
function orientShell(lift) { return place(lathe(seq(20, (i) => { const a = (i / 19) * 92 * D; return [Math.sin(a), Math.cos(a)]; }), 40), [0, 0, 0], HR.map((v) => v + lift)); }
{ // fNIRS: sources and detectors 30 mm apart, light paths between them
  const rows = [[40, 0], [58, 0]], pts = []; rows.forEach(([inc], r) => { const n = 7; for (let i = 0; i < n; i++) pts.push({ s: scalp(inc + 6, (i - (n - 1) / 2) * (r ? 21 : 28)), src: (i + r) % 2 === 0 }); });
  const src = pts.filter((q) => q.src), det = pts.filter((q) => !q.src), d = (a, b) => Math.hypot(...a.s.p.map((v, i) => v - b.s.p[i])), pairs = src.flatMap((a) => det.filter((b) => d(a, b) < 42).map((b) => [a, b]));
  save('tech-fnirs-optode-array', 0.001, 'fNIRS: light through the forehead', 'Light sources (red) and detectors (blue), about 3 cm apart', [head(0.55), part('band', '#1e293b', [tube(seq(15, (i) => scalp(55, (i - 7) * 11, 3).p), 2.4, { seg: 60, sides: 8 })]), part('light-sources', '#ef4444', src.map((q) => disc(q.s, 6, 9, 4.5))), part('detectors', BLUE, det.map((q) => disc(q.s, 6, 9, 4.5))), part('light-paths', '#fca5a5', pairs.map(([a, b]) => { const m = a.s.p.map((v, i) => ((v + b.s.p[i]) / 2) * 0.8); return tube([a.s.p, m.map((v, i) => v * 0.55 + a.s.p[i] * 0.45), m, m.map((v, i) => v * 0.55 + b.s.p[i] * 0.45), b.s.p], 1.7, { seg: 18, sides: 6 }); }), { opacity: 0.8 })]);
}
{ // tDCS: two sponges of 5 × 7 cm
  const pad = (inc, az, lift, w = 50, l = 70, h = 6) => { const s = scalp(inc, az), g = place(box([0, 0, 0], [1, 1, 1]), [0, 0, 0]); void g; const n = 9, m = 11, out = []; for (let i = 0; i < n - 1; i++) for (let j = 0; j < m - 1; j++) { const at = (a, b) => scalp(inc + (((a + 0.5) / (n - 1) - 0.5) * w) / 1.55, az + (((b + 0.5) / (m - 1) - 0.5) * l) / (1.55 * Math.max(0.35, Math.sin(inc * D)))); const q = at(i, j); out.push(orient(box([0, lift + h / 2, 0], [w / (n - 1) + 2.4, h, l / (m - 1) + 2.4]), q)); } return { s, out }; };
  const a = pad(38, -90, 0), b = pad(66, 32, 0, 44, 60), wire = (p, x) => tube([p.s.p.map((v, i) => v + 8 * p.s.n[i]), p.s.p.map((v, i) => v + 34 * p.s.n[i]), [x, 40, 100], [x * 0.5, -40, 128]], 1.8, { seg: 40, sides: 8 });
  save('tech-tdcs-sponge-electrodes', 0.001, 'tDCS: weak direct current', 'Two wet sponges of about 5 × 7 cm, 1 to 2 mA', [head(), part('anode', '#ef4444', a.out, { rough: 0.95 }), part('cathode', '#3b82f6', b.out, { rough: 0.95 }), part('wire-anode', '#991b1b', [wire(a, -60)]), part('wire-cathode', '#1e3a8a', [wire(b, 40)]), part('stimulator', PLASTIC, [box([0, -62, 140], [70, 40, 22])])]);
}
{ // TMS coil above the motor cortex
  const s = scalp(34, 90), wind = [-1, 1].flatMap((d) => seq(8, (i) => orient(ring([0, 14, d * 44], 16 + i * 3.4, 1.3, [Math.PI / 2, 0, 0], 48), s))), shell = [-1, 1].map((d) => orient(rod([0, 9, d * 44], [0, 19, d * 44], 47, 47, 48), s));
  save('tech-tms-figure8-coil', 0.001, 'TMS: figure-of-eight coil', 'Two windings of about 9 cm; the field is strongest below the middle', [head(), part('coil-copper', '#d97706', wind, METAL), part('case', '#e2e8f0', shell, { opacity: 0.35 }), part('handle', PLASTIC, [orient(rod([30, 16, 0], [150, 26, 0], 13, 15, 20), s)]), part('strongest-field', '#f43f5e', [orient(place(ball([0, 0, 0], 1, 20), [0, -14, 0], [13, 15, 21]), s)], { opacity: 0.6 })]);
}
{ // MRI birdcage head coil
  const R = 142, L = 260, n = 16, z0 = 20; const at = (a, z) => [R * Math.cos(a), R * Math.sin(a) - 10, z];
  save('tech-mri-birdcage-headcoil', 0.001, 'MRI head coil (birdcage)', '16 bars around the head, inner diameter 28 cm', [head(), part('end-rings', '#d97706', [-1, 1].map((d) => ring([0, -10, z0 + (d * L) / 2], R, 4, [0, 0, 0], 64)), METAL), part('bars', '#d97706', seq(n, (i) => { const a = ((i + 0.5) * 2 * Math.PI) / n; return box(at(a, z0), [8, 8, L], null); }), METAL), part('capacitors', '#38bdf8', seq(n, (i) => { const a = ((i + 0.5) * 2 * Math.PI) / n; return box(at(a, z0), [13, 13, 18]); })), part('housing', '#cbd5e1', [place(rod([0, 0, -L / 2 - 14], [0, 0, L / 2 + 14], R + 14, R + 14, 64), [0, -10, z0])].map((g) => g), { opacity: 0.12 })]);
}
{ // stereotaxic frame for small animals
  const post = (x, z, h, r = 5) => rod([x, 0, z], [x, h, z], r, r, 16);
  save('tech-stereotaxic-frame-atlas', 0.001, 'Stereotaxic frame', 'Holds the head of a small animal so that every place has fixed coordinates', [
    part('base', '#475569', [box([0, -6, 0], [220, 12, 260])], METAL), part('u-frame', STEEL, [box([-62, 40, 10], [16, 16, 190]), box([62, 40, 10], [16, 16, 190]), box([0, 40, 105], [140, 16, 16]), post(-62, 100, 34, 7), post(62, 100, 34, 7), post(-62, -70, 34, 7), post(62, -70, 34, 7)], METAL),
    part('ear-bars', GOLD, [-1, 1].flatMap((d) => [rod([d * 62, 52, -10], [d * 16, 52, -10], 3.2, 3.2, 14), rod([d * 16, 52, -10], [d * 9, 52, -10], 3.2, 0.8, 14), box([d * 62, 52, -10], [12, 14, 16])]), METAL), part('tooth-bar', GOLD, [box([0, 40, -78], [140, 8, 10]), rod([0, 40, -78], [0, 47, -46], 3, 3, 12), box([0, 47, -46], [12, 3, 10])], METAL),
    part('head-of-the-animal', '#d6c7b5', [place(ball([0, 0, 0], 1, 24), [0, 52, -8], [12, 11, 21]), place(ball([0, 0, 0], 1, 18), [0, 49, -32], [6, 6, 17]), place(ball([0, 0, 0], 1, 12), [12, 60, 6], [2, 7, 6]), place(ball([0, 0, 0], 1, 12), [-12, 60, 6], [2, 7, 6])], { rough: 0.9 }),
    part('arm', STEEL, [rod([62, 40, 40], [62, 190, 40], 6, 6, 18), box([62, 172, 40], [24, 24, 24]), box([28, 172, 15], [84, 10, 10], [0, 0.63, 0]), box([0, 150, -8], [14, 60, 14])], METAL), part('electrode', '#f43f5e', [rod([0, 122, -8], [0, 78, -8], 1.2, 1.2, 10), rod([0, 78, -8], [0, 50, -8], 0.5, 0.12, 10)], METAL)]);
}
{ // deep brain stimulation lead
  const R = 0.635, z = (i) => 1.5 + i * 2, body = [];
  body.push(place(ball([0, 0, 0], 1, 20), [0, 0.2, 0], [R, 0.62, R])); for (let i = 0; i <= 4; i++) body.push(rod([0, i ? z(i - 1) + 1.5 : 0.2, 0], [0, i < 4 ? z(i) : 26, 0], R, R, 28));
  save('tech-dbs-quadripolar-lead', 0.001, 'Lead for deep brain stimulation', '1.27 mm thick, four contacts of 1.5 mm, 0.5 mm apart', [part('lead', '#cbd5e1', body), part('contacts', GOLD, seq(4, (i) => rod([0, z(i), 0], [0, z(i) + 1.5, 0], R * 1.015, R * 1.015, 32)), METAL), part('activated-tissue', '#f43f5e', [place(ball([0, 0, 0], 1, 28), [0, z(1) + 0.75, 0], [2.6, 2.6, 2.6])], { opacity: 0.22 })]);
}
{ // subdural grid
  const n = 8, p = 10, o = ((n - 1) * p) / 2, y = (x, z) => -((x * x + z * z) / 260), xy = seq(n * n, (i) => [(i % n) * p - o, Math.floor(i / n) * p - o]);
  const sheet = []; for (let i = 0; i < 17; i++) for (let j = 0; j < 17; j++) { const x = (i - 8) * 5.1, z = (j - 8) * 5.1; sheet.push(box([x, y(x, z), z], [5.3, 0.6, 5.3], [Math.atan2(2 * z, 260), 0, Math.atan2(-2 * x, 260) * 1])); }
  save('tech-ecog-subdural-grid', 0.001, 'Electrode grid on the cortex (ECoG)', '64 contacts, 1 cm apart, in a soft silicone sheet', [part('silicone', '#7dd3fc', sheet, { opacity: 0.45 }), part('contacts', STEEL, xy.map(([x, z]) => rod([x, y(x, z) - 0.55, z], [x, y(x, z) + 0.45, z], 2, 2, 22)), METAL), part('wires', '#94a3b8', xy.map(([x, z], i) => tube([[x, y(x, z) + 0.4, z], [x + 2.6, y(x + 2.6, z) + 0.5, z + 4], [x + 2.6, y(x + 2.6, 42) + 0.5, 42], [(i % 8) * 0.8 - 3 + Math.floor(i / 8) * 0.1, y(0, 60) + 0.6, 66]], 0.14, { seg: 24, sides: 5 }))), part('cable', '#e2e8f0', [tube([[0, y(0, 62) + 0.6, 62], [0, -20, 84], [6, -22, 112]], 3, { seg: 24, sides: 14 })])]);
}
{ // Utah array
  const n = 10, p = 0.4, o = ((n - 1) * p) / 2, xy = seq(100, (i) => [(i % n) * p - o, Math.floor(i / n) * p - o]);
  save('tech-utah-electrode-array', 0.001, 'Utah array', '100 needles of 1.5 mm on a base of 4 × 4 mm', [part('base', '#64748b', [box([0, 0.12, 0], [4.05, 0.24, 4.05])]), part('needles', '#94a3b8', xy.map(([x, z]) => rod([x, 0, z], [x, -1.35, z], 0.045, 0.014, 10))), part('tips', GOLD, xy.map(([x, z]) => rod([x, -1.35, z], [x, -1.5, z], 0.014, 0.002, 10)), METAL), part('pads', GOLD, xy.map(([x, z]) => box([x, 0.25, z], [0.22, 0.02, 0.22])), METAL), part('wires', '#fde68a', seq(10, (i) => tube([[i * p - o, 0.26, 1.8], [i * p * 0.7 - o * 0.7, 0.8, 2.6], [i * 0.06 - 0.27, 0.6, 4.2]], 0.02, { seg: 16, sides: 5 })), METAL)]);
}
{ // tetrode
  const R = 14, w = 12.5, H = 420, wires = seq(4, (k) => tube(seq(60, (i) => { const y = (i / 59) * H, t = (y / 300) * 2 * Math.PI + (k * Math.PI) / 2; return [R * 1.28 * Math.cos(t), y, R * 1.28 * Math.sin(t)]; }), w, { seg: 90, sides: 14 })), tips = seq(4, (k) => { const t = (k * Math.PI) / 2; return rod([R * 1.28 * Math.cos(t), -1.2, R * 1.28 * Math.sin(t)], [R * 1.28 * Math.cos(t), 0.6, R * 1.28 * Math.sin(t)], w * 0.8, w * 0.8, 20); });
  const cells = [[46, -34, 20], [-52, -20, -14], [10, -64, -40]];
  save('tech-tetrode-twisted-bundle', 1e-6, 'Tetrode', 'Four twisted wires of 25 µm; the cells are drawn to the same scale', [part('insulation', '#b45309', wires, { rough: 0.4 }), part('open-tips', '#fde68a', tips, METAL), ...cells.map((c, i) => part(`cell-${i + 1}`, [BLUE, '#a78bfa', '#34d399'][i], [ball(c, 9, 20), rod([c[0], c[1] + 6, c[2]], [c[0] + 3, c[1] + 66, c[2] + 8], 2.6, 1, 10), rod(c, [c[0] - 22, c[1] - 14, c[2] + 6], 2, 0.6, 8), rod(c, [c[0] + 18, c[1] - 18, c[2] - 8], 2, 0.6, 8)], { opacity: 0.9 }))]);
}
{ // Neuropixels: whole probe and an enlarged tip
  const site = (y, x) => box([x, y, 0.0125], [0.012, 0.012, 0.004]), k = 18, big = (g) => place(g.scale(k, k, k), [4.6, 0.2, 0]);
  const rows = seq(16, (i) => i).flatMap((i) => (i % 2 ? [[-0.024, i], [0.008, i]] : [[-0.008, i], [0.024, i]])), wedge = (w = 0.035) => slab([[-w, 0.12], [w, 0.12], [w * 0.25, -0.05], [0, -0.09], [-w * 0.25, -0.05]], 0.024, -0.012);
  save('tech-neuropixels-probe', 0.001, 'Neuropixels probe', 'One shank of 10 mm, 70 µm wide, with 960 recording sites. Right: the tip 18 times larger', [part('shank', '#64748b', [box([0, 5.06, 0], [0.07, 9.88, 0.024]), wedge()], METAL), part('base', '#1e293b', [box([0, 13, 0], [6, 6.2, 0.5]), box([0, 19, 0], [4, 6, 0.12])]), part('chip', '#0f766e', [box([0, 12.6, 0.3], [4.6, 3.6, 0.12])]), part('sites', GOLD, seq(480, (i) => i).flatMap((i) => (i % 3 ? [] : [site(0.2 + i * 0.02, i % 2 ? -0.012 : 0.012)])), METAL), part('tip-enlarged', '#94a3b8', [big(box([0, 0.12 + 0.17, 0], [0.07, 0.34, 0.024])), big(wedge())], METAL), part('sites-enlarged', GOLD, rows.map(([x, i]) => big(site(0.13 + i * 0.02, x))), METAL)]);
}
{ // multi-electrode dish; the electrode field is drawn 8 times larger
  const n = 8, p = 1.6, o = ((n - 1) * p) / 2, xy = seq(64, (i) => [(i % n) * p - o, Math.floor(i / n) * p - o]), a = (i) => (i / 64) * 2 * Math.PI;
  const order = [...xy].map((q) => ({ q, t: (Math.atan2(q[1], q[0]) + 2 * Math.PI) % (2 * Math.PI) })).sort((u, v) => u.t - v.t);
  const pad = (i) => { const c = Math.cos(a(i)), s = Math.sin(a(i)), k = 22.3 / Math.max(Math.abs(c), Math.abs(s)); return [c * k, 1.05, s * k]; };
  save('tech-mea-64-planar-dish', 0.001, 'Dish with 64 electrodes (MEA)', 'Glass plate of 49 mm. The electrodes in the middle are drawn 8 times larger; really they are 0.2 mm apart', [part('glass-plate', '#bae6fd', [box([0, 0.5, 0], [49, 1, 49])], { opacity: 0.45 }), part('glass-ring', '#7dd3fc', [lathe([[11.4, 1], [13, 1], [13, 8], [11.4, 8], [11.4, 1]], 56)], { opacity: 0.35 }), part('medium', '#fb7185', [rod([0, 1, 0], [0, 4, 0], 11.3, 11.3, 48)], { opacity: 0.16 }), part('electrodes', GOLD, xy.map(([x, z]) => rod([x, 1, z], [x, 1.14, z], 0.36, 0.36, 14)), METAL), part('tracks', '#475569', order.map(({ q }, i) => { const e = pad(i); return rod([q[0], 1.03, q[1]], e, 0.07, 0.07, 5); })), part('contact-pads', GOLD, seq(64, (i) => box(pad(i), [1.5, 0.12, 1.5])), METAL)]);
}
{ // optical fibre for optogenetics
  save('tech-optogenetics-fiber-cannula', 0.001, 'Optical fibre for optogenetics', 'Fibre of 0.2 mm in a holder of 1.25 mm; blue light spreads by about 17°', [part('ferrule', '#f1f5f9', [lathe([[0.1, 0], [0.55, 0], [0.625, 0.1], [0.625, 6.4], [0.1, 6.4]], 36)], { rough: 0.25 }), part('fibre', '#bae6fd', [rod([0, 6.4, 0], [0, -4, 0], 0.1, 0.1, 20)], { opacity: 0.75, rough: 0.1 }), part('cement', '#94a3b8', [lathe([[0.62, -0.2], [2.6, -0.4], [2.2, 0.7], [0.7, 1.5], [0.62, 1.4]], 36)], { opacity: 0.6, rough: 0.9 }), part('light', BLUE, [rod([0, -4, 0], [0, -5.4, 0], 0.1, 0.53, 32)], { opacity: 0.4 }), part('light-bright', '#7dd3fc', [rod([0, -4, 0], [0, -4.6, 0], 0.09, 0.25, 28)], { opacity: 0.6 }), part('cells', '#a78bfa', seq(26, (i) => { const u = (k) => { const v = Math.sin(i * 12.9 + k * 78.2) * 43758.5; return v - Math.floor(v); }; return ball([(u(1) - 0.5) * 1.8, -4.2 - u(2) * 1.5, (u(3) - 0.5) * 1.8], 0.045, 10); }))]);
}
{ // patch clamp: only the last 90 µm of the pipette
  const wall = (y) => (y < 25 ? 1 + y * 0.11 : 3.75 + (y - 25) * 0.17), P = seq(24, (i) => i * 4), out = P.map((y) => [wall(y) * 1.25, y]), inn = [...P].reverse().map((y) => [wall(y) * 0.82, y]), tilt = [0, 0, -0.5], base = [0, 10.4, 0];
  save('tech-patch-clamp-pipette', 1e-6, 'Glass pipette on a cell', 'The opening is about 2 µm wide; the cell body 20 µm', [part('glass', '#bae6fd', [place(lathe([...out, ...inn, out[0]], 36), base, null, tilt)], { opacity: 0.5, rough: 0.1 }), part('salt-solution', '#38bdf8', [place(lathe([[0, 0.4], ...[...inn].reverse().map(([x, y]) => [x * 0.97, y + 0.2]), [0, 92]], 30), base, null, tilt)], { opacity: 0.3 }), part('silver-wire', '#e2e8f0', [place(rod([0, 40, 0], [0, 108, 0], 2.2, 2.2, 14), base, null, tilt)], METAL), part('cell', '#a78bfa', [place(ball([0, 0, 0], 1, 34), [0, 0, 0], [10, 10.6, 10]), tube([[0, -8, 0], [-5, -26, 3], [-3, -52, 8]], 1.9, { seg: 26, sides: 12 }), tube([[7, -5, 0], [20, -14, -6], [34, -18, -4]], 1.3, { seg: 22, sides: 10 }), tube([[-7, -3, 4], [-22, -4, 12], [-36, 4, 16]], 1.3, { seg: 22, sides: 10 }), tube([[-5, 6, -6], [-14, 18, -18], [-18, 34, -26]], 1.2, { seg: 22, sides: 10 })], { opacity: 0.85 }), part('membrane-seal', '#f43f5e', [ring([0, 10.5, 0], 1.25, 0.34, [Math.PI / 2, 0, 0], 28)])]);
}
{ // two-photon objective
  const tip = 2;
  save('tech-two-photon-objective', 0.001, 'Two-photon microscope', 'Water objective, 2 mm above the tissue; only the focus glows', [part('objective', '#94a3b8', [lathe([[0, tip], [3, tip], [5.4, 12], [12, 22], [15, 26], [15, 46], [12.5, 47], [12.5, 56], [0, 56]], 56)], METAL), part('ring', GOLD, [lathe([[15.02, 32], [15.3, 32], [15.3, 34.5], [15.02, 34.5]], 56)], METAL), part('water', '#7dd3fc', [rod([0, 0.05, 0], [0, tip, 0], 3.6, 3, 36)], { opacity: 0.25 }), part('laser', '#b91c1c', [rod([0, -0.5, 0], [0, tip, 0], 0.012, 2.1, 36), rod([0, -0.5, 0], [0, -1.6, 0], 0.012, 0.92, 36)], { opacity: 0.3 }), part('tissue', '#fda4af', [rod([0, 0, 0], [0, -3, 0], 9, 9, 48)], { opacity: 0.18 }), part('focus', '#4ade80', [place(ball([0, 0, 0], 1, 16), [0, -0.5, 0], [0.09, 0.2, 0.09])])]);
}
void light; void mirror; void polar;
