// Skeletal formulas. Each structure lists atoms as `name:label<parent@angle*order`; `a-b*order` closes a ring. Angles in degrees, one unit per bond.
import { DARK as T, r, text } from './svg.mjs';

const phenyl = (from, oh3, oh4) => `r1<${from}@-30 r2<r1@30*2 r3<r2@-30 r4<r3@-90*2 r5<r4@-150 r6<r5@150*2 r6-r1${oh3 ? ' o3:OH<r3@30' : ''}${oh4 ? ' o4:OH<r4@-30' : ''}`;
const acid = 'ca k<ca@150 oa:O<k@90*2 ob:O-<k@-150 n:NH3+<ca@-90', indole = (oh) => `a3a a4<a3a@150 a5<a4@-150*2 a6<a5@-90 a7<a6@-30*2 a7a<a7@30 a7a-a3a*2 a3<a3a@18 a2<a3@-54*2 n1:NH<a2@-126 n1-a7a${oh ? ' o5:HO<a5@150' : ''}`;
const imidazole = 'c4<cb@-30 c5<c4@24*2 n1:NH<c5@-48 c2<n1@-120 n3:N<c2@168*2 n3-c4';
export const MOLS = {
  dopamine: `n:NH3+ c1<n@-30 c2<c1@30 ${phenyl('c2', 1, 1)}`,
  norepinephrine: `n:NH3+ c1<n@-30 c2<c1@30 oh:OH<c2@90 ${phenyl('c2', 1, 1)}`,
  tyrosine: `${acid} cb<ca@30 ${phenyl('cb', 0, 1)}`, 'L-DOPA': `${acid} cb<ca@30 ${phenyl('cb', 1, 1)}`,
  tryptophan: `${indole(0)} cb<a3@72 ca<cb@12 n:NH3+<ca@72 k<ca@-48 oa:O<k@12*2 ob:O-<k@-108`, '5-HTP': `${indole(1)} cb<a3@72 ca<cb@12 n:NH3+<ca@72 k<ca@-48 oa:O<k@12*2 ob:O-<k@-108`, serotonin: `${indole(1)} cb<a3@72 ca<cb@12 n:NH3+<ca@72`,
  histamine: `n:NH3+ ca<n@-30 cb<ca@30 ${imidazole}`, histidine: `${acid} cb<ca@30 ${imidazole}`,
  glutamate: 'k1 oa:O<k1@150*2 ob:O-<k1@-90 cg<k1@30 cb<cg@-30 ca<cb@30 n:NH3+<ca@90 k2<ca@-30 oc:O<k2@30*2 od:O-<k2@-90', glutamine: 'k1 oa:O<k1@150*2 ob:NH2<k1@-90 cg<k1@30 cb<cg@-30 ca<cb@30 n:NH3+<ca@90 k2<ca@-30 oc:O<k2@30*2 od:O-<k2@-90',
  gaba: 'k1 oa:O<k1@150*2 ob:O-<k1@-90 ca<k1@30 cb<ca@-30 cg<cb@30 n:NH3+<cg@-30', glycine: 'n:NH3+ ca<n@-30 k<ca@30 oa:O<k@90*2 ob:O-<k@-30', serine: 'o:HO cb<o@-30 ca<cb@30 n:NH3+<ca@90 k<ca@-30 oa:O<k@30*2 ob:O-<k@-90',
  acetylcholine: 'm:H3C k<m@30 oa:O<k@90*2 oe:O<k@-30 c1<oe@30 c2<c1@-30 n:N+<c2@30 m1:CH3<n@120 m2:CH3<n@30 m3:CH3<n@-60', choline: 'o:HO c1<o@30 c2<c1@-30 n:N+<c2@30 m1:CH3<n@120 m2:CH3<n@30 m3:CH3<n@-60',
  atp: 'pc:O- p3:P<pc@0 x3:O<p3@90*2 y3:O-<p3@-90 ob:O<p3@0 p2:P<ob@0 x2:O<p2@90*2 y2:O-<p2@-90 oa:O<p2@0 p1:P<oa@0 x1:O<p1@90*2 y1:O-<p1@-90 o5:O<p1@0 c5<o5@-30 s4<c5@18 s0:O<s4@36 s1<s0@-36 s2<s1@-108 s3<s2@180 s3-s4 h2:OH<s2@-72 h3:HO<s3@-108 n9:N<s1@60 b4<n9@6 b5<b4@78*2 n7:N<b5@150 b8<n7@222*2 b8-n9 n3:N<b4@-42 b2<n3@18*2 b1:N<b2@78 b6<b1@138*2 b6-b5 nh:NH2<b6@78',
};
const cache = {};
export function layout(name) {
  if (cache[name]) return cache[name];
  const A = new Map(), B = [];
  for (const tok of MOLS[name].split(' ')) {
    let m = /^(\w+)-(\w+)(?:\*(\d))?$/.exec(tok); if (m && A.has(m[1])) { B.push([m[1], m[2], Number(m[3] ?? 1)]); continue; }
    m = /^(\w+)(?::([^<]+))?(?:<(\w+)@(-?\d+)(?:\*(\d))?)?$/.exec(tok); if (!m) throw new Error(`${name}: ${tok}`);
    const p = m[3] ? A.get(m[3]) : null, t = (Number(m[4]) * Math.PI) / 180; if (m[3] && !p) throw new Error(`${name}: ${tok}`);
    A.set(m[1], { l: m[2] ?? '', x: p ? p.x + Math.cos(t) : 0, y: p ? p.y - Math.sin(t) : 0 }); if (p) B.push([m[3], m[1], Number(m[5] ?? 1)]);
  }
  for (const [a, b] of B) { const d = Math.hypot(A.get(a).x - A.get(b).x, A.get(a).y - A.get(b).y); if (Math.abs(d - 1) > 0.03) throw new Error(`${name}: bond ${a}-${b} has length ${d.toFixed(2)}`); }
  const P = [...A.values()]; for (let i = 0; i < P.length; i++) for (let j = 0; j < i; j++) if (Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y) < 0.6) throw new Error(`${name}: atoms overlap`);
  const xs = P.map((p) => p.x), ys = P.map((p) => p.y); return (cache[name] = { A, B, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) });
}
/** Draws a formula centred in a box. Returns markup; `max` limits the bond length in px. */
export function skeletal(name, x, y, w, h, { max = 34, stroke = T.text } = {}) {
  const { A, B, x0, x1, y0, y1 } = layout(name), k = Math.min(max, (w - 44) / (x1 - x0 || 1), (h - 26) / (y1 - y0 || 1)), ox = x + w / 2 - ((x0 + x1) / 2) * k, oy = y + h / 2 - ((y0 + y1) / 2) * k, at = (n) => { const p = A.get(n); return [ox + p.x * k, oy + p.y * k]; }, fs = Math.max(9, Math.min(15, k * 0.44)); let s = '';
  for (const [a, b, o] of B) {
    let p = at(a), q = at(b); const u = [(q[0] - p[0]) / k, (q[1] - p[1]) / k], n = [-u[1], u[0]], cut = (l) => (l ? fs * 0.62 : 0); p = [p[0] + u[0] * cut(A.get(a).l), p[1] + u[1] * cut(A.get(a).l)]; q = [q[0] - u[0] * cut(A.get(b).l), q[1] - u[1] * cut(A.get(b).l)];
    const seg = (d, e) => `M${r(p[0] + n[0] * d + u[0] * e)} ${r(p[1] + n[1] * d + u[1] * e)}L${r(q[0] + n[0] * d - u[0] * e)} ${r(q[1] + n[1] * d - u[1] * e)}`, mate = B.filter((c) => c !== B.find((z) => z[0] === a && z[1] === b) && (c.includes(a) || c.includes(b))), end = [a, b].some((z) => B.filter((c) => c.includes(z)).length === 1); let side = 0;
    for (const c of mate) for (const z of [c[0], c[1]]) if (z !== a && z !== b) { const m = at(z), mid = at(a); side += Math.sign((m[0] - mid[0]) * n[0] + (m[1] - mid[1]) * n[1]) * (Math.abs((m[0] - mid[0]) * n[0] + (m[1] - mid[1]) * n[1]) > 1 ? 1 : 0); }
    const g = k * 0.09; s += `<path d="${o === 1 ? seg(0, 0) : end ? seg(g, 0) + seg(-g, 0) : seg(0, 0) + seg((side >= 0 ? 1 : -1) * g * 2, k * 0.12)}" stroke="${stroke}" stroke-width="${r(Math.max(1.4, k * 0.06))}" stroke-linecap="round" fill="none"/>`;
  }
  for (const [n, p] of A) if (p.l) { const [px, py] = at(n), nb = B.filter((b) => b.includes(n)).map((b) => at(b[0] === n ? b[1] : b[0])[0]), flip = /^NH[23]/.test(p.l) && nb.length === 1 && nb[0] > px + 2; if (flip) p.l = p.l.replace(/^N(H\d)/, '$1N'); const c = /P/.test(p.l) ? '#fb923c' : /N/.test(p.l) ? '#60a5fa' : /O/.test(p.l) ? '#f87171' : T.text, rich = p.l.replace(/(\d)/g, '<tspan font-size="72%" dy="0.25em">$1</tspan><tspan dy="-0.18em">\u200b</tspan>').replace(/([+-])$/, '<tspan font-size="78%" dy="-0.4em">$1</tspan>').replace(/-(<\/tspan>)$/, '−$1'); const left = /^(HO|H3C|H\dN)/.test(p.l), wide = p.l.length > 1; s += text(px + (wide ? (left ? fs * 0.38 : -fs * 0.38) : 0), py + fs * 0.36, '@', { size: r(fs), weight: 600, fill: c, anchor: wide ? (left ? 'end' : 'start') : 'middle' }).replace('@', rich); }
  return s;
}
