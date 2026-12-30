// Small molecules in 3D: a SMILES reader, a distance-based embedding with checked stereochemistry, and ball-and-stick parts. Unit: angstrom.
import { ball, rod } from './mesh.mjs';
import { random } from './random.mjs';

const VAL = { C: 4, N: 3, O: 2, P: 5, S: 2 }, RAD = { H: 0.31, C: 0.76, N: 0.71, O: 0.66, P: 1.07, S: 1.05 };
export const CPK = { H: '#f1f5f9', C: '#64748b', N: '#3b82f6', O: '#ef4444', P: '#f97316', S: '#facc15' };
export function parseSmiles(s) {
  const A = [], B = [], open = {}, stack = []; let prev = -1, ord = 0, i = 0;
  const bond = (a, b, o) => { const ar = A[a].ar && A[b].ar && !o; B.push({ a, b, o: o || (ar ? 1.5 : 1) }); A[a].nb.push(b); A[b].nb.push(a); };
  const add = (el, ar, x = {}) => { A.push({ el, ar, nb: [], q: 0, h: null, ch: 0, ...x }); const n = A.length - 1; if (prev >= 0) bond(prev, n, ord); if (x.h && x.ch) A[n].nb.push('H'); prev = n; ord = 0; };
  while (i < s.length) {
    const c = s[i];
    if (c === '(') { stack.push(prev); i++; } else if (c === ')') { prev = stack.pop(); i++; } else if (c === '=') { ord = 2; i++; }
    else if (c === '[') { const m = /^\[([A-Z][a-z]?|[a-z])(@{0,2})(H\d?)?([+-])?\]/.exec(s.slice(i)); add(m[1].toUpperCase(), m[1] !== m[1].toUpperCase(), { ch: m[2].length, h: m[3] ? Number(m[3][1] ?? 1) : 0, q: m[4] === '+' ? 1 : m[4] === '-' ? -1 : 0 }); i += m[0].length; }
    else if (/\d/.test(c)) { if (open[c] === undefined) { open[c] = { at: prev, slot: A[prev].nb.push(`r${c}`) - 1 }; } else { const { at, slot } = open[c], ar = A[at].ar && A[prev].ar; B.push({ a: at, b: prev, o: ar ? 1.5 : 1 }); A[at].nb[slot] = prev; A[prev].nb.push(at); delete open[c]; } i++; }
    else { add(c.toUpperCase(), c !== c.toUpperCase()); i++; }
  }
  const n = A.length; for (let k = 0; k < n; k++) { const a = A[k]; const used = B.filter((b) => b.a === k || b.b === k).reduce((t, b) => t + b.o, 0), h = a.h ?? Math.max(0, VAL[a.el] - Math.ceil(used - 0.01)); a.nb = a.nb.filter((q) => q !== 'H' || a.ch); for (let j = 0; j < h; j++) { A.push({ el: 'H', nb: [k], q: 0, ch: 0 }); const at = A.length - 1; B.push({ a: k, b: at, o: 1 }); const slot = a.nb.indexOf('H'); if (slot >= 0) a.nb[slot] = at; else a.nb.push(at); } }
  return { atoms: A, bonds: B };
}
const cache = new Map();
/** Returns atoms with positions; bond lengths, angles, planarity and chirality are checked before returning. */
export function embed(smiles) {
  if (cache.has(smiles)) return cache.get(smiles);
  const { atoms: A, bonds: B } = parseSmiles(smiles), n = A.length, key = (a, b) => Math.min(a, b) * n + Math.max(a, b), order = new Map(B.map((b) => [key(b.a, b.b), b.o]));
  const len = (a, b) => { const o = order.get(key(a, b)), x = A[a], y = A[b], base = RAD[x.el] + RAD[y.el]; if (x.el === 'H' || y.el === 'H') return base + 0.01; if (o === 1 && (x.q < 0 || y.q < 0)) return 1.26; return base - (o === 1.5 ? 0.12 : o === 2 ? 0.2 : x.el === 'P' || y.el === 'P' ? 0.12 : 0); };
  const rings = []; const walk = (path) => { const k = path[path.length - 1]; for (const q of A[k].nb) { if (q === path[0] && path.length > 2 && path[1] < k) rings.push([...path]); else if (!path.includes(q) && q > path[0] && path.length < 6) walk([...path, q]); } }; for (let k = 0; k < n; k++) walk([k]);
  const sp2 = A.map((a, k) => a.ar || (a.el !== 'P' && a.nb.some((q) => order.get(key(k, q)) === 2))), D = new Map(B.map((b) => [key(b.a, b.b), len(b.a, b.b)]));
  A.forEach((a, k) => { const N = a.nb, pairs = []; for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) { const r = rings.filter((q) => q.includes(k) && q.includes(N[i]) && q.includes(N[j])).sort((p, q) => p.length - q.length)[0]; pairs.push([N[i], N[j], r && sp2[k] ? 180 - 360 / r.length : r && r.length === 5 ? 104.5 : null]); }
    const free = pairs.filter((p) => p[2] === null), used = pairs.reduce((t, p) => t + (p[2] ?? 0), 0); for (const [i, j, g] of pairs) { const th = ((g ?? (sp2[k] ? (N.length === 3 ? (360 - used) / free.length : 120) : 109.5)) * Math.PI) / 180, p = len(k, i), q = len(k, j), kk = key(i, j); if (!D.has(kk)) D.set(kk, Math.sqrt(p * p + q * q - 2 * p * q * Math.cos(th))); } });
  for (const b of B) if (b.o === 2 && A[b.a].el === 'C' && A[b.b].el === 'C') for (const i of A[b.a].nb) for (const j of A[b.b].nb) if (i !== b.b && j !== b.a && A[i].el === 'C' && A[j].el === 'C') D.set(key(i, j), 3.1); // the alkenes used here are all cis
  // groups that must lie in one plane: every aromatic system with its substituents, and every other sp2 centre with its neighbours
  const flat = [], seen = new Set(); A.forEach((a, k) => { if (!a.ar || seen.has(k)) return; const sys = [k]; seen.add(k); for (const q of sys) for (const w of A[q].nb) if (A[w].ar && !seen.has(w)) { seen.add(w); sys.push(w); } flat.push([...new Set(sys.flatMap((q) => [q, ...A[q].nb]))]); }); A.forEach((a, k) => { if (sp2[k] && !a.ar && a.nb.length === 3) flat.push([k, ...a.nb]); });
  const cons = [...D].map(([k, d]) => [Math.floor(k / n), k % n, d]), far = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!D.has(key(i, j))) far.push([i, j, A[i].el === 'H' && A[j].el === 'H' ? 2.1 : A[i].el === 'H' || A[j].el === 'H' ? 2.5 : 2.85]);
  const vol = (P, a, b, c, d) => { const u = [0, 1, 2].map((q) => P[b][q] - P[a][q]), v = [0, 1, 2].map((q) => P[c][q] - P[a][q]), w = [0, 1, 2].map((q) => P[d][q] - P[a][q]); return u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0]); };
  const normal = (P, g) => { const c = [0, 1, 2].map((q) => g.reduce((t, k) => t + P[k][q], 0) / g.length), C = [0, 1, 2].map((i) => [0, 1, 2].map((j) => g.reduce((t, k) => t + (P[k][i] - c[i]) * (P[k][j] - c[j]), 0))), tr = C[0][0] + C[1][1] + C[2][2]; let v = [0.41, 0.63, 0.66]; for (let i = 0; i < 60; i++) { const w = v.map((x, a) => tr * x - C[a].reduce((t, y, b) => t + y * v[b], 0)), L = Math.hypot(...w); v = w.map((x) => x / L); } return { c, v }; };
  const off = (P, k, { c, v }) => v.reduce((t, x, q) => t + x * (P[k][q] - c[q]), 0), flatten = (P) => { for (const g of flat) { const n = normal(P, g); for (const k of g) { const d = off(P, k, n); for (let q = 0; q < 3; q++) P[k][q] -= d * n.v[q]; } } };
  const want = n > 35 ? 3 : 14; let best = null, found = 0;
  for (let t = 1; t < 900 && found < want; t++) {
    const r = random(t), P = A.map(() => [0, 1, 2].map(() => 6 * r.u() - 3)), move = (i, j, d, only) => { const v = [0, 1, 2].map((q) => P[j][q] - P[i][q]), L = Math.hypot(...v) || 1e-6; if (only && L > d) return; const f = (0.5 * (L - d)) / L; for (let q = 0; q < 3; q++) { P[i][q] += f * v[q]; P[j][q] -= f * v[q]; } };
    // seen from the first neighbour, '@' lists the others anticlockwise
    const good = () => A.every((a) => { if (!a.ch) return true; const [f, x, y, z] = a.nb; return Math.sign(vol(P, f, x, y, z)) === (a.ch === 1 ? 1 : -1) * SIGN; });
    for (let k = 0; k < 250; k++) { for (const c of far) move(c[0], c[1], c[2], true); for (const c of cons) move(...c, false); } if (!good()) continue;
    for (let k = 0; k < 900; k++) { if (k < 700) for (const c of far) move(c[0], c[1], c[2], true); for (const c of cons) move(...c, false); if (k % 3 === 0) flatten(P); }
    const bend = Math.max(0, ...flat.map((g) => { const q = normal(P, g); return Math.max(...g.map((k) => Math.abs(off(P, k, q)))); }));
    const worst = Math.max(...cons.map(([i, j, d]) => Math.abs(Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1], P[i][2] - P[j][2]) - d))); if (worst > 0.09 || bend > 0.05 || !good()) continue;
    const c = [0, 1, 2].map((q) => P.reduce((s, p) => s + p[q], 0) / n), out = { atoms: A.map((a, k) => ({ ...a, p: P[k].map((v, q) => v - c[q]) })), bonds: B, worst, bend, size: P.reduce((s, p) => s + p.reduce((u, v, q) => u + (v - c[q]) ** 2, 0), 0) }; found++; if (!best || out.size > best.size) best = out; // the most extended shape is the easiest to read
  }
  if (best) { // turn the longest axis to x and the flattest side to the viewer; a proper rotation, so chirality is kept
    const Q = best.atoms.map((a) => a.p), z = normal(Q, Q.map((_, i) => i)).v, C = [0, 1, 2].map((i) => [0, 1, 2].map((j) => Q.reduce((t, p) => t + p[i] * p[j], 0))); let x = [0.7, 0.5, 0.4]; for (let i = 0; i < 200; i++) { const w = C.map((row) => row.reduce((t, v, j) => t + v * x[j], 0)), d = w.reduce((t, v, j) => t + v * z[j], 0), u = w.map((v, j) => v - d * z[j]), L = Math.hypot(...u); x = u.map((v) => v / L); }
    const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]]; best.atoms.forEach((a, i) => { a.p = [x, y, z].map((e) => e.reduce((t, v, j) => t + v * Q[i][j], 0)); }); cache.set(smiles, best); return best;
  }
  throw new Error(`no geometry for ${smiles}`);
}
// Viewed from f, x->y->z anticlockwise: (x-f, y-f, z-f) is a right-handed triple when it turns clockwise away from the viewer, hence the negative sign.
const SIGN = -1;
/** Ball-and-stick geometry grouped by element. */
export function sticks(smiles, { s = 1, at = [0, 0, 0], hydrogens = true, seg = 14 } = {}) {
  const m = embed(smiles), g = {}, pos = (k) => m.atoms[k].p.map((v, q) => v * s + at[q]), show = (k) => hydrogens || m.atoms[k].el !== 'H';
  m.atoms.forEach((a, k) => { if (show(k)) (g[a.el] ??= []).push(ball(pos(k), (a.el === 'H' ? 0.22 : a.el === 'P' ? 0.44 : 0.36) * s, seg)); });
  for (const { a, b, o } of m.bonds) { if (!show(a) || !show(b)) continue; const p = pos(a), q = pos(b), mid = p.map((v, i) => (v + q[i]) / 2), off = o === 2 ? [0.11, -0.11] : [0]; for (const d of off) { const e = [d * s, d * s * 0.6, 0]; g[m.atoms[a].el].push(rod(p.map((v, i) => v + e[i]), mid.map((v, i) => v + e[i]), (o === 2 ? 0.07 : 0.12) * s, undefined, 8)); g[m.atoms[b].el].push(rod(mid.map((v, i) => v + e[i]), q.map((v, i) => v + e[i]), (o === 2 ? 0.07 : 0.12) * s, undefined, 8)); } }
  return g;
}
export const formula = (smiles) => { const c = {}; for (const a of parseSmiles(smiles).atoms) c[a.el] = (c[a.el] ?? 0) + 1; return ['C', 'H', 'N', 'O', 'P', 'S'].filter((e) => c[e]).map((e) => e + (c[e] > 1 ? c[e] : '')).join(''); };
