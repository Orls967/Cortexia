// Circuits: graph files, wiring diagrams, pictures in the brain and 3D models of the 34 circuits, all from content-circuits.mjs.
// The same drawings serve the 17 systems and the regions behind 11 mental functions, from content-systems.mjs.
// Usage: node scripts/assets/gen-circuits.mjs [systems|cognition]    (after gen-3d-anatomy.mjs)
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { CIRCUITS as ALL_CIRCUITS, LAYERS } from './content-circuits.mjs';
import { COGNITION, SYSTEMS } from './content-systems.mjs';
import { ASSETS, ROOT, withKernels } from './kernels.mjs';
import { ball, box, light, part, ring, rod, seq, tube, writeGlb } from './mesh.mjs';
import { line } from './plates.mjs';
import { Canvas3, outline, readGlb } from './raster.mjs';
import { DARK as T, figure, para, r, text, wrap } from './svg.mjs';

const list = (f) => { const j = JSON.parse(readFileSync(join(ROOT, 'registries', f), 'utf8')); return Array.isArray(j) ? j : Object.values(j).find(Array.isArray); };
const SET = process.argv[2] ?? 'circuits', CIRCUITS = { circuits: ALL_CIRCUITS, systems: SYSTEMS, cognition: COGNITION }[SET], PICTURES = { circuits: 'illustrations/circuits', systems: 'illustrations/systems', cognition: 'illustrations/cognition' }[SET], MODELS3D = { circuits: 'models/studio-d/circuits-3d', systems: 'models/studio-a/systems-3d' }[SET];
if (!CIRCUITS) throw new Error(`unknown set: ${SET}`);
const REG = new Map(list('circuits-pathways/circuits-and-pathways.json').map((c) => [c.id, c])), MNI = new Map(list('anatomical-entities/anatomical-entities.json').map((a) => [a.id, a.mniCentroidMm]));
const OPS = { '+>': ['excites', '#38bdf8'], '-|': ['inhibits', '#fb7185'], 'm>': ['modulates', '#f59e0b'], '==': ['same axon or cell, no synapse', '#94a3b8'], '~~': ['active or linked together', '#34d399'] };
const dist = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
const SPINE = -58;
for (const c of CIRCUITS) {
  // Deep midline and paired structures use the right side unless the text places them on the left.
  for (const n of c.nodes) { if (n.pos) continue; const p = MNI.get(n.entity); if (!p) throw new Error(`${c.id} ${n.key}: position needed`); n.pos = [...p]; }
  c.by = new Map(c.nodes.map((n, i) => [n.key, Object.assign(n, { i })]));
}

/* ---- graph files ---- */
const slow = /Dopamine|Serotonin|Noradrenaline|Orexin/;
for (const c of SET === 'circuits' ? CIRCUITS : []) {
  const g = REG.get(c.id), length = (e) => { const a = c.by.get(e.from).pos, b = c.by.get(e.to).pos; return c.local ? dist(a, b) / 1000 : dist(a, b) * 1.3; };
  const delay = (e) => (e.op === '~~' ? null : +((e.op === '==' ? 0 : 1) + length(e) / (c.local ? 0.5 : slow.test(e.nt ?? '') ? 1 : 10)).toFixed(2));
  const o = { schemaVersion: '1.1.0', artifactType: 'CORTEXIA_CIRCUIT_GRAPH', circuitId: c.id, name: g.canonicalName, title: c.title, description: c.say, category: g.circuitCategory, primaryScale: g.primaryScale, connectivityProvenance: g.connectivityProvenance, dominantNeurotransmitters: g.dominantNeurotransmitters,
    units: { position: c.local ? 'micrometre: x across, depth below the cortical surface' : 'millimetre: MNI x right, y front, z up', delay: 'millisecond' },
    delayMethod: `Estimate: 1 ms per synapse plus path length (straight line${c.local ? '' : ' × 1.3'}) divided by ${c.local ? '0.5 m/s' : '10 m/s, or 1 m/s for modulating fibres'}. Not measured.`,
    nodes: c.nodes.map((n) => ({ index: n.i, key: n.key, entityId: n.entity, label: n.label, ...(c.local ? { positionUm: n.pos } : { mniMm: n.pos }) })),
    edges: c.edges.map((e) => ({ source: e.from, target: e.to, type: { '+>': 'excitatory', '-|': 'inhibitory', 'm>': 'modulatory', '==': 'same_axon_or_cell', '~~': 'undirected' }[e.op], sign: { '+>': 1, '-|': -1 }[e.op] ?? 0, neurotransmitter: e.nt, pathway: e.name, estimatedDelayMs: delay(e) })),
    references: g.references, license: 'MIT' };
  writeFileSync(join(ASSETS, `samples/circuits-graph/${c.id.toLowerCase()}.circuit.json`), `${JSON.stringify(o, null, 2)}\n`);
}

/* ---- drawing of an edge along a polyline ---- */
const stroke = (pts, op, w = 2.2) => { const c = OPS[op][1], [a, b] = pts.slice(-2), t = Math.atan2(b[1] - a[1], b[0] - a[0]), q = (d, k) => `${r(b[0] + d * Math.cos(t + k))} ${r(b[1] + d * Math.sin(t + k))}`, d = `M${pts.map((p) => p.map(r).join(' ')).join('L')}`;
  return line(d, T.bg, w + 3.5) + line(d, c, w, op === 'm>' ? 'stroke-dasharray="7 5"' : op === '~~' ? 'stroke-dasharray="1.5 6"' : '') + (op === '-|' ? line(`M${q(8, Math.PI / 2)}L${q(8, -Math.PI / 2)}`, c, 3.6) : op === '+>' || op === 'm>' ? `<path d="M${q(1, 0)}L${q(-11, 0.45)}L${q(-11, -0.45)}Z" fill="${c}"/>` : ''); };
const curve = (a, b, bend, n = 24) => { const mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * bend, my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * bend; return seq(n + 1, (i) => { const t = i / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * mx + t * t * b[0], u * u * a[1] + 2 * u * t * my + t * t * b[1]]; }); };
const tag = (x, y, n, c) => `<circle cx="${r(x)}" cy="${r(y)}" r="9.5" fill="${T.bg}" stroke="${c}" stroke-width="1.6"/>${text(x, y + 4, n, { size: 11, weight: 700, anchor: 'middle', fill: c })}`;
/** Numbered list of connections; returns svg and height. */
const connections = (c, x, y, w) => { let s = ''; c.edges.forEach((e, i) => { const col = OPS[e.op][1], a = c.by.get(e.from), b = c.by.get(e.to); s += tag(x + 10, y + 2, i + 1, col); const p = para(x + 28, y + 6, `${a.label} ${{ '+>': 'excites', '-|': 'inhibits', 'm>': 'modulates', '==': 'continues as', '~~': 'and' }[e.op]} ${b.label[0].toLowerCase() === b.label[0] || /^[A-Z0-9]{2}|^(Broca|Martinotti)/.test(b.label) ? b.label : b.label[0].toLowerCase() + b.label.slice(1)}`, w - 30, { size: 12.5, weight: 600, lead: 16 }); const q = para(x + 28, p.y + 1, [e.nt, e.name].filter(Boolean).join('. '), w - 30, { size: 11.5, fill: T.sub, lead: 15 }); s += p.svg + q.svg; y = q.y + 12; }); return { svg: s, y }; };
const key = (c, x, y) => { let s = '', at = x; for (const op of Object.keys(OPS)) { if (!c.edges.some((e) => e.op === op)) continue; const [l] = OPS[op]; s += stroke([[at, y - 4], [at + 30, y - 4]], op, 2) + text(at + 40, y, l, { size: 11.5, fill: T.sub }); at += 56 + l.length * 6.2; } return s; };

/* ---- wiring diagrams ---- */
const BW = 124, BH = 46;
for (const c of SET === 'circuits' ? CIRCUITS : []) {
  const cols = Math.max(...c.nodes.map((n) => n.at[0])), rows = Math.max(...c.nodes.map((n) => n.at[1])), X0 = 24 + BW / 2, sx = Math.min(142, (712 - BW) / Math.max(1, cols)), off = (712 - BW - cols * sx) / 2, sy = 92, at = (n) => [X0 + off + n.at[0] * sx, 40 + n.at[1] * sy], H = 80 + rows * sy;
  const hits = (p, n, m = 4) => { const [x, y] = at(n); return Math.abs(p[0] - x) < BW / 2 + m && Math.abs(p[1] - y) < BH / 2 + m; }, used = [], tags = [];
  const route = (e) => { const a = c.by.get(e.from), b = c.by.get(e.to), both = c.edges.some((q) => q.from === e.to && q.to === e.from); let best = null;
    for (const bend of both ? [0.16, 0.26, 0.38, 0.55, -0.45] : [0, 0.12, -0.12, 0.25, -0.25, 0.4, -0.4, 0.6, -0.6]) {
      let p = curve(at(a), at(b), bend, 80); const i = p.findIndex((q) => !hits(q, a, 3)), j = p.length - [...p].reverse().findIndex((q) => !hits(q, b, 7)); p = p.slice(i, j); if (p.length < 4) continue;
      const block = c.nodes.filter((n) => n !== a && n !== b && p.some((q) => hits(q, n, 5))).length, near = used.reduce((s, u) => s + p.filter((q, k) => k > 6 && k < p.length - 6 && u.some((v) => Math.hypot(v[0] - q[0], v[1] - q[1]) < 7)).length, 0), out = p.some((q) => q[1] < 8 || q[1] > H - 6 || q[0] < 12 || q[0] > 728) ? 40 : 0, cost = block * 200 + near + out + Math.abs(bend) * 12;
      if (!best || cost < best.cost) best = { cost, p, block, bend };
    }
    if (best.block) throw new Error(`${c.id}: ${e.from} to ${e.to} crosses a box`); used.push(best.p);
    let t = 0.5; for (const k of [0.5, 0.4, 0.6, 0.3, 0.7, 0.22, 0.78]) { const q = best.p[Math.floor(k * (best.p.length - 1))]; if (tags.every((v) => Math.hypot(v[0] - q[0], v[1] - q[1]) > 22) && c.nodes.every((n) => !hits(q, n, 10)) && used.every((u) => u === best.p || u.every((v) => Math.hypot(v[0] - q[0], v[1] - q[1]) > 11))) { t = k; break; } } const q = best.p[Math.floor(t * (best.p.length - 1))]; tags.push(q); return { p: best.p, q }; };
  const routes = c.edges.map(route), half = Math.ceil(c.edges.length / 2);
  const listOf = (x, y, from, to) => { let s = ''; c.edges.slice(from, to).forEach((e, k) => { const one = connections({ ...c, edges: [e] }, x, y, 340); s += one.svg.replace(/>1<\/text>/, `>${from + k + 1}</text>`); y = one.y; }); return { svg: s, y }; };
  const LH = Math.max(listOf(0, 0, 0, half).y, listOf(0, 0, half, c.edges.length).y), bodyH = H + 46 + LH;
  writeFileSync(join(ASSETS, `wiring/circuits/${c.id.toLowerCase()}-wiring.svg`), figure({ w: 760, id: c.id, title: `${c.title}: wiring`, subtitle: c.say, bodyH, note: 'Simplified: main connections only. Numbers follow the list.', label: `Wiring of ${c.title}. ${c.edges.map((e) => `${c.by.get(e.from).label} ${OPS[e.op][0]} ${c.by.get(e.to).label}`).join('; ')}.` }, ({ y }) => {
    let s = ''; routes.forEach(({ p }, i) => { s += `<g transform="translate(0 ${y})">${stroke(p, c.edges[i].op)}</g>`; });
    for (const n of c.nodes) { const [x, yy] = at(n), sign = c.edges.filter((e) => e.from === n.key).map((e) => e.op), fill = sign.includes('-|') ? OPS['-|'][1] : sign.includes('m>') ? OPS['m>'][1] : sign.includes('+>') ? OPS['+>'][1] : sign.length ? OPS[sign[0]][1] : '#cbd5e1', l = wrap(n.label, 12, BW - 12, false, true); if (l.length > 3) throw new Error(`${c.id} ${n.label}: too long`); const h = Math.max(BH, l.length * 15 + 12); s += `<rect x="${r(x - BW / 2)}" y="${r(y + yy - h / 2)}" width="${BW}" height="${h}" rx="9" fill="#0f172a" stroke="${fill}" stroke-width="1.8"/>${l.map((t, i) => text(x, y + yy - (l.length - 1) * 7.5 + 4 + i * 15, t, { size: 12, weight: 600, anchor: 'middle' })).join('')}`; }
    routes.forEach(({ q }, i) => { s += tag(q[0], y + q[1], i + 1, OPS[c.edges[i].op][1]); });
    const ly = y + H + 14; return s + key(c, 28, ly) + listOf(24, ly + 30, 0, half).svg + listOf(388, ly + 30, half, c.edges.length).svg; }));
}

/* ---- 3D and pictures ---- */
const HUES = ['#fbbf24', '#a78bfa', '#4ade80', '#f472b6', '#22d3ee', '#fb923c', '#c4b5fd'], ENT = join(ASSETS, 'models/studio-a/entities'), shapeCache = new Map();
const shape = (id) => { if (!shapeCache.has(id)) { const f = id && join(ENT, `${id.toLowerCase()}.glb`); shapeCache.set(id, f && existsSync(f) ? readGlb(readFileSync(f)).filter((p) => p.name === id.toLowerCase()) : []); } return shapeCache.get(id); };
/** Real shape of a structure on the side of the node: triangles in MNI mm. Lobes and whole hemispheres would hide everything and stay out. */
const solidOf = (c, n) => { if (c.local || !n.entity || /LOBE|HEMISPHERE|MIDBRAIN|MEDULLA|PONS|SPINAL|TRACT|NEOCORTEX|GYRUS|DLPFC|IFG|OFC|ACC$|PCC|FEF|ANGULAR|SULCUS|MT-V5|CAPSULE|FASCIC|CALLOSUM|CN-|HYPOTHALAMUS|RETINA|COCHLEA/.test(n.entity)) return null; const out = []; for (const p of shape(n.entity)) for (let i = 0; i < p.tris.length; i += 9) { const t = p.tris.slice(i, i + 9), x = (t[0] + t[3] + t[6]) / 3; if (n.pos[0] === 0 || Math.abs(n.pos[0]) < 1 || Math.sign(x) === Math.sign(n.pos[0])) out.push(...t); } const d = out.length ? Math.hypot(out.filter((_, i) => i % 3 === 0).reduce((a, b) => a + b, 0) / (out.length / 3) * 1000 - n.pos[0]) : 99; return out.length && (c.nodes.filter((m) => m.entity === n.entity).length === 1) && d < 14 ? Float32Array.from(out) : null; };
const mm = (p) => [p[0] / 1000, p[2] / 1000, -p[1] / 1000], geo = (tris) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(tris, 3)); g.computeVertexNormals(); return g; };
const CELL = (n) => (/INTERNEURON|Inhibitory/.test(`${n.entity} ${n.label}`) ? 'ball' : /THALAMUS$/.test(n.entity ?? '') || !n.entity ? 'ring' : 'cone');

await withKernels(async (K) => {
  const B = await K.load('/src/studios/brain/brainGeometry.ts'), S = 1 / B.MM / 1000, clean = (g) => { const c = new THREE.BufferGeometry(); c.setAttribute('position', g.attributes.position.clone()); c.setAttribute('normal', g.attributes.normal.clone()); return c.scale(S, S, S); };
  const ghost = B.buildCortex(0.2).map((l) => clean(l.geometry)), brainParts = ['anat-cerebellum', 'anat-pons', 'anat-medulla-oblongata', 'anat-midbrain'].flatMap((id) => readGlb(readFileSync(join(ENT, `${id}.glb`))).filter((p) => p.name === id)), brain = brainParts.map((p) => geo(p.tris)), cord = tube([[0, -42, -50], [0, -46, -62], [0, -46, -80], [0, -46, -96]].map(mm), 0.0062, { seg: 14, sides: 10 });
  const [CTX] = light([part('context-cortex', '#cbd5e1', ghost, { opacity: 0.09 })], 0.3, 0.05), [CBS] = light([part('context-cerebellum-brainstem', '#94a3b8', brain, { opacity: 0.14 })], 0.12, 0.05), CORD = part('context-spinal-cord', '#94a3b8', cord, { opacity: 0.18 }), shrunk = new Map(), slim = (key, make) => { if (!shrunk.has(key)) shrunk.set(key, light([make()], 0.3, 0.03)[0]); return shrunk.get(key); };
  const needsCord = (c) => c.nodes.some((n) => n.pos[2] < SPINE); let bytes = 0;
  for (const c of MODELS3D ? CIRCUITS : []) {
    const f = join(ASSETS, `${MODELS3D}/${c.id.toLowerCase()}.glb`), parts = [], pos = new Map();
    const U = c.local ? 0.00001 : 1; // local circuits: 1 µm drawn as 0.01 mm so that both kinds have a similar size
    for (const n of c.nodes) pos.set(n.key, c.local ? [n.pos[0] * U, (1000 - n.pos[1]) * U, (n.i % 3 - 1) * 0.0012] : mm(n.pos));
    const span = Math.max(...c.nodes.flatMap((a) => c.nodes.map((b) => dist(pos.get(a.key), pos.get(b.key))))), R = c.local ? 0.00075 : Math.min(0.0034, Math.max(0.0011, span * 0.05)), tr = R * 0.24;
    c.nodes.forEach((n, i) => { const p = pos.get(n.key), hue = HUES[i % HUES.length], s = c.local ? null : solidOf(c, n); const g = c.local ? { ball: ball(p, R, 16), ring: ring(p, R, R * 0.3), cone: rod([p[0], p[1] - R, p[2]], [p[0], p[1] + R * 1.3, p[2]], R, R * 0.12, 14) }[CELL(n)] : ball(p, R, 16); parts.push(part(`${i + 1}-${n.key.toLowerCase()}`, hue, g)); if (s) parts.push({ ...slim(`${n.entity} ${Math.sign(n.pos[0])}`, () => part('shape', hue, geo(s), { opacity: 0.35 })), name: `${i + 1}-${n.key.toLowerCase()}-shape`, color: hue }); });
    c.edges.forEach((e, i) => { const a = pos.get(e.from), b = pos.get(e.to), d = dist(a, b), both = c.edges.some((q) => q.from === e.to && q.to === e.from), side = both ? (c.nodes.findIndex((n) => n.key === e.from) < c.nodes.findIndex((n) => n.key === e.to) ? 1 : -1) : 1, m = a.map((v, k) => (v + b[k]) / 2), lift = d * (both ? 0.2 : 0.14); m[1] += lift * side; m[2] += lift * 0.25 * side;
      const cv = new THREE.QuadraticBezierCurve3(new THREE.Vector3(...a), new THREE.Vector3(...m), new THREE.Vector3(...b)), cut = Math.min(0.42, (R * 1.35) / d), pt = (t) => cv.getPoint(t).toArray(), P = seq(11, (k) => pt(cut + ((1 - 2 * cut) * k) / 10)), end = P[10], prev = pt(1 - cut - Math.min(0.12, (R * 1.3) / d)), color = OPS[e.op][1], g = [];
      if (e.op === '~~' || e.op === 'm>') { const n = Math.max(5, Math.min(16, Math.round(d / (R * 1.6)))); for (let k = 0; k < n; k++) { const t0 = cut + ((1 - 2 * cut) * k) / n, t1 = t0 + ((1 - 2 * cut) / n) * (e.op === '~~' ? 0.35 : 0.62); g.push(rod(pt(t0), pt(t1), tr, tr, 8)); } } else g.push(tube(P, tr, { seg: 20, sides: 8 }));
      if (e.op === '+>' || e.op === 'm>') g.push(rod(prev, end, tr * 2.7, tr * 0.2, 12)); if (e.op === '-|') { const v = end.map((q, k) => q - prev[k]), L = Math.hypot(...v); g.push(rod(end.map((q, k) => q - (v[k] / L) * tr * 0.9), end, tr * 3.4, tr * 3.4, 14)); }
      parts.push(part(`link-${i + 1}-${e.from.toLowerCase()}-${e.to.toLowerCase()}`, color, g)); });
    if (c.local) { const tone = ['#334155', '#475569']; LAYERS.forEach(([l, a, b], i) => parts.push(part(`layer-${l.replace('/', '-')}`, tone[i % 2], box([0, (1000 - (a + b) / 2) * U, -0.0045], [0.0088, (b - a) * U * 0.985, 0.0004]), { opacity: 0.55 }))); }
    else if (span > 0.055) { parts.push(CTX, CBS); if (needsCord(c)) parts.push(CORD); }
    bytes += writeGlb(f, parts, { circuitId: c.id, title: c.title, unit: c.local ? '1 = 100 mm' : 'metre', coordinates: c.local ? 'schematic: x across the column, y up; 1 µm drawn as 0.01 mm' : 'x right, y up, z back; origin at the anterior commissure (MNI)', provenance: `Schematic, drawn from ${SET === 'circuits' ? 'content-circuits.mjs' : 'content-systems.mjs'}`, nodes: c.nodes.map((n) => `${n.i + 1} ${n.label}`) });
  }

  /* pictures: circuits inside the brain */
  const tri = (g) => { const q = g.index ? g.toNonIndexed() : g; return Float32Array.from(q.attributes.position.array); }, ctxTris = [...B.buildCortex(0.55).map((l) => ({ t: tri(clean(l.geometry)), lobe: l.lobe, side: l.side }))];
  const VIEW = { side: (p) => [-p[2], -p[1], p[0]], front: (p) => [p[0], -p[1], p[2]], left: (p) => [p[2], -p[1], -p[0]] };
  const draw = (tris, f, [x0, y0, w], W, H, map = (i) => i) => { const cv = new Canvas3(W, H), k = W / w; tris.forEach((t, i) => { const q = new Float32Array(t.length); for (let j = 0; j < t.length; j += 3) { const [x, y, z] = f([t[j], t[j + 1], t[j + 2]]); q[j] = (x - x0) * k; q[j + 1] = (y - y0) * k; q[j + 2] = z; } cv.draw(q, map(i)); }); return cv; };
  const full = { side: [-0.108, -0.084, 0.186, 0.19], front: [-0.078, -0.084, 0.156, 0.19], left: [-0.078, -0.084, 0.186, 0.19] };
  const silhouette = (view, bx, W, H, k, ox, oy, withCord, opt = {}) => { // outline of the brain, cerebellum and brainstem inside a window
    const f = VIEW[view], cv = draw(ctxTris.map((c) => c.t), f, bx, W, H), cb = draw(brainParts.map((p) => p.tris), f, bx, W, H), cd = withCord ? draw([tri(cord)], f, bx, W, H) : null, o = (test, fill, op, st = '#475569') => `<path d="${outline(W, H, test, { k, ox, oy, smooth: 2 })}" fill="${fill}" fill-opacity="${op}" stroke="${st}" stroke-width="${opt.sw ?? 1}"/>`;
    return (cd ? o((i) => cd.id[i] >= 0, '#334155', 0.6) : '') + o((i) => cb.id[i] >= 0, '#334155', 0.75) + o((i) => cv.id[i] >= 0, '#1e293b', 0.8); };
  for (const c of CIRCUITS.filter((q) => !q.local)) {
    const f = VIEW[c.view], pts = c.nodes.map((n) => f(mm(n.pos))), fb = [...full[c.view]]; const cordy = needsCord(c); fb[3] = cordy || SET === 'circuits' ? 0.19 : 0.148; const PW = 430; let bx = fb;
    if (c.zoom) { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), shp = c.nodes.map((n) => solidOf(c, n)).filter(Boolean); for (const s of shp) for (let i = 0; i < s.length; i += 9) { const q = f([s[i], s[i + 1], s[i + 2]]); xs.push(q[0]); ys.push(q[1]); } const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, sz = Math.max(Math.max(...xs) - Math.min(...xs), (Math.max(...ys) - Math.min(...ys)) * 1.05, 0.02) * 1.24; bx = [cx - sz / 2, cy - (sz * 0.92) / 2, sz, sz * 0.92]; if (sz > fb[2] * 0.85) bx = fb; }
    const zoomed = bx !== fb, PH = Math.round((PW * bx[3]) / bx[2]), W = 330, H = Math.round((W * bx[3]) / bx[2]), k = PW / W, sc = PW / bx[2], at = pts.map(([x, y]) => [(x - bx[0]) * sc, (y - bx[1]) * sc]);
    // Labels must not hide each other: push close markers apart and keep a thin line to the true place.
    const show = at.map((p) => [...p]); for (let it = 0; it < 200; it++) for (let i = 0; i < show.length; i++) for (let j = 0; j < i; j++) { const dx = show[i][0] - show[j][0], dy = show[i][1] - show[j][1], d = Math.hypot(dx, dy) || 0.01, need = 44; if (d < need) { const m = (need - d) / 2 / d, ux = d < 0.1 ? 1 : dx, uy = d < 0.1 ? i - j : dy; show[i][0] += ux * m; show[i][1] += uy * m; show[j][0] -= ux * m; show[j][1] -= uy * m; } }
    for (const p of show) { p[0] = Math.max(14, Math.min(PW - 14, p[0])); p[1] = Math.max(14, Math.min(PH - 14, p[1])); }
    const names = c.nodes.map((n, i) => [HUES[i % HUES.length], n.label]), rowsH = names.reduce((h, [, l]) => h + wrap(l, 13, 214, false, false).length * 17 + 7, 0), bodyH = Math.max(PH + 14, rowsH + (zoomed ? 190 : 40) + 20) + 30;
    writeFileSync(join(ASSETS, `${PICTURES}/${c.id.toLowerCase()}.svg`), figure({ w: 760, id: c.id, title: c.title, subtitle: c.say, bodyH, note: `${{ side: 'Seen from the right side, front on the right', left: 'Seen from the left side, front on the left', front: 'Seen from behind, left is left' }[c.view]}. Places follow the brain model of this site; the lines are simplified.`, label: `${c.title}. ${c.say}` }, ({ y }) => {
      const id = `clip-${c.id.toLowerCase()}`, oy = y + 4, ox = 20; let s = `<defs><clipPath id="${id}"><rect x="${ox}" y="${oy}" width="${PW}" height="${PH}" rx="10"/></clipPath></defs><rect x="${ox}" y="${oy}" width="${PW}" height="${PH}" rx="10" fill="#0c1322"/><g clip-path="url(#${id})">${silhouette(c.view, bx, W, H, k, ox, oy, cordy)}`;
      const solids = c.nodes.map((n) => solidOf(c, n)); solids.forEach((t, i) => { if (!t) return; const cv = draw([t], f, bx, W, H); s += `<path d="${outline(W, H, (j) => cv.id[j] >= 0, { k, ox, oy, smooth: 2, minCells: 3 })}" fill="${HUES[i % HUES.length]}" fill-opacity=".28" stroke="${HUES[i % HUES.length]}" stroke-opacity=".7"/>`; });
      at.forEach((p, i) => { if (Math.hypot(p[0] - show[i][0], p[1] - show[i][1]) > 6) s += line(`M${r(ox + p[0])} ${r(oy + p[1])}L${r(ox + show[i][0])} ${r(oy + show[i][1])}`, '#64748b', 1, 'stroke-dasharray="2 3"') + `<circle cx="${r(ox + p[0])}" cy="${r(oy + p[1])}" r="2.6" fill="${HUES[i % HUES.length]}"/>`; });
      c.edges.forEach((e) => { const a = show[c.by.get(e.from).i], b = show[c.by.get(e.to).i], both = c.edges.some((q) => q.from === e.to && q.to === e.from); let p = curve(a, b, both ? 0.22 : 0.13, 40).filter((q) => Math.hypot(q[0] - a[0], q[1] - a[1]) > 11 && Math.hypot(q[0] - b[0], q[1] - b[1]) > 14); if (p.length > 2) s += stroke(p.map(([x, yy]) => [x + ox, yy + oy]), e.op, 2.2); });
      s += '</g>'; show.forEach((p, i) => { s += `<circle cx="${r(ox + p[0])}" cy="${r(oy + p[1])}" r="10" fill="${HUES[i % HUES.length]}" stroke="#0a0e17" stroke-width="1.5"/>${text(ox + p[0], oy + p[1] + 4, i + 1, { size: 12, weight: 700, anchor: 'middle', fill: '#0a0e17' })}`; });
      let ly = y + 20; names.forEach(([h, l], i) => { s += `<circle cx="482" cy="${r(ly - 4)}" r="9" fill="${h}"/>${text(482, ly, i + 1, { size: 11, weight: 700, anchor: 'middle', fill: '#0a0e17' })}`; const p = para(500, ly, l, 236, { size: 13, lead: 17 }); s += p.svg; ly = p.y + 7; });
      if (zoomed) { const w2 = 170, k2 = w2 / 200, H2 = Math.round((200 * fb[3]) / fb[2]), hy = oy + Math.max(PH, bodyH - 40) - H2 * k2; const q = w2 / fb[2]; s += silhouette(c.view, fb, 200, H2, k2, 520, hy, false, { sw: 0.7 }) + `<rect x="${r(520 + (bx[0] - fb[0]) * q)}" y="${r(hy + (bx[1] - fb[1]) * q)}" width="${r(bx[2] * q)}" height="${r(bx[3] * q)}" fill="none" stroke="#f1f5f9" stroke-width="1.4"/>`; }
      return s + key(c, 24, y + bodyH - 6); }));
  }
  /* pictures: circuits inside one cortical column */
  for (const c of CIRCUITS.filter((q) => q.local)) {
    const PW = 440, D = 2450, PH = 400, sx = (x) => 20 + 62 + ((x + 420) / 840) * (PW - 72), names = c.nodes, H = PH + 40;
    writeFileSync(join(ASSETS, `${PICTURES}/${c.id.toLowerCase()}.svg`), figure({ w: 760, id: c.id, title: c.title, subtitle: c.say, bodyH: H, note: 'Slice through the cortex, surface at the top. Depths are typical for human cortex; the cells are enlarged.', label: `${c.title}. ${c.say}` }, ({ y }) => {
      const sy = (d) => y + 4 + (d / D) * PH, at = names.map((n) => [sx(n.pos[0]), sy(n.pos[1])]); let s = '';
      LAYERS.forEach(([l, a, b], i) => { s += `<rect x="20" y="${r(sy(a))}" width="${PW}" height="${r(sy(b) - sy(a))}" fill="${i % 2 ? '#111c30' : '#0c1322'}"/>${text(30, (sy(a) + sy(b)) / 2 + 4, `Layer ${l}`, { size: 11.5, fill: T.muted })}`; }); s += `<rect x="20" y="${r(sy(2000))}" width="${PW}" height="${r(sy(D) - sy(2000))}" fill="#1a1f2e"/>${text(30, sy(2230) + 4, 'White matter', { size: 11.5, fill: T.muted })}`;
      names.forEach((n, i) => { const [x, yy] = at[i], h = HUES[i % HUES.length], kind = CELL(n); if (kind === 'cone' && !/TUFT/.test(n.key)) s += line(`M${r(x)} ${r(yy - 10)}V${r(Math.max(sy(70), yy - (n.pos[1] > 900 ? 190 : 80)))}M${r(x)} ${r(Math.max(sy(70), yy - (n.pos[1] > 900 ? 190 : 80)))}l-15 -9M${r(x)} ${r(Math.max(sy(70), yy - (n.pos[1] > 900 ? 190 : 80)))}l15 -9M${r(x - 7)} ${r(yy + 8)}l-15 9M${r(x + 7)} ${r(yy + 8)}l15 9`, h, 1.8, 'stroke-opacity=".6"'); if (/TUFT/.test(n.key)) s += line(`M${r(x)} ${r(yy + 4)}l-34 -12M${r(x)} ${r(yy + 4)}l34 -12M${r(x)} ${r(yy + 4)}l-14 -14M${r(x)} ${r(yy + 4)}l14 -14`, h, 2.2); if (kind === 'ball') s += seq(6, (q) => line(`M${r(x + 11 * Math.cos(q * 1.05 + 0.4))} ${r(yy + 11 * Math.sin(q * 1.05 + 0.4))}L${r(x + 24 * Math.cos(q * 1.05 + 0.4))} ${r(yy + 24 * Math.sin(q * 1.05 + 0.4))}`, h, 1.5, 'stroke-opacity=".55"')).join(''); });
      c.edges.forEach((e) => { const a = at[c.by.get(e.from).i], b = at[c.by.get(e.to).i], both = c.edges.some((q) => q.from === e.to && q.to === e.from); const p = curve(a, b, both ? 0.2 : 0.12, 50).filter((q) => Math.hypot(q[0] - a[0], q[1] - a[1]) > 14 && Math.hypot(q[0] - b[0], q[1] - b[1]) > 16); s += stroke(p, e.op, 2.4); });
      names.forEach((n, i) => { const [x, yy] = at[i], h = HUES[i % HUES.length]; s += (CELL(n) === 'cone' && !/TUFT/.test(n.key) ? `<path d="M${r(x)} ${r(yy - 15)}L${r(x + 13)} ${r(yy + 10)}H${r(x - 13)}Z" fill="${h}" stroke="#0a0e17"/>` : `<circle cx="${r(x)}" cy="${r(yy)}" r="11" fill="${h}" stroke="#0a0e17"/>`) + text(x, yy + 5, i + 1, { size: 12, weight: 700, anchor: 'middle', fill: '#0a0e17' }); });
      let ly = y + 20; names.forEach((n, i) => { const h = HUES[i % HUES.length]; s += `<circle cx="490" cy="${r(ly - 4)}" r="9" fill="${h}"/>${text(490, ly, i + 1, { size: 11, weight: 700, anchor: 'middle', fill: '#0a0e17' })}`; const p = para(508, ly, n.label, 226, { size: 13, lead: 17 }); s += p.svg; ly = p.y + 8; });
      return s + key(c, 24, y + H - 6); }));
  }
  console.log('3D', Math.round(bytes / 1024), 'KB');
});
if (SET === 'circuits') for (const [d, n] of [['illustrations/circuits', 34], ['wiring/circuits', 34], ['samples/circuits-graph', 34], ['models/studio-d/circuits-3d', 34]]) console.log(d, readdirSync(join(ASSETS, d)).filter((f) => f.includes('circ-')).length, 'of', n);
