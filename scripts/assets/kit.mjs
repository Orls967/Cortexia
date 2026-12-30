// Short helpers for figure generators that run the app's kernels.
import { DARK, r, text } from './svg.mjs';
export const lin = (a, b, n = 121) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1)), logs = (a, b, n = 121) => lin(Math.log10(a), Math.log10(b), n).map((v) => 10 ** v);
export const fx = (x, f, label, o = {}) => ({ label, x, y: x.map(f), ...o }), dots = (label, pts, o = {}) => ({ label, x: pts.map((p) => p[0]), y: pts.map((p) => p[1]), points: true, r: 5, ...o });
export const C = { BL: '#38bdf8', AM: '#f59e0b', GR: '#10b981', RO: '#f43f5e', PI: '#e879f9', GY: '#94a3b8' };
export const tr = (o, key, label, x = {}) => ({ label, x: o.t, y: o.series[key], dashed: false, ...x }), cv = (o, key, label, x = {}) => ({ label, ...o.curves[key], ...x });
export const step = (amplitude, durationMs = 40, startMs = 5) => ({ kind: 'step', amplitude, startMs, durationMs });
export const bisect = (lo, hi, fires, n = 14) => { for (let i = 0; i < n; i++) { const m = (lo + hi) / 2; if (fires(m)) hi = m; else lo = m; } return hi; };
/** Spikes of every `k`-th neuron inside a time window, renumbered without gaps. */
export const some = (q, w, k = 1) => { const at = [...q.times.keys()].filter((i) => q.times[i] >= w[0] && q.times[i] <= w[1] && q.ids[i] % k === 0); return { times: at.map((i) => q.times[i]), ids: at.map((i) => q.ids[i] / k), n: Math.ceil(q.n / k), groups: (q.groups ?? []).map((g) => ({ ...g, from: g.from / k, to: g.to / k })) }; };
/** Horizontal bars around zero. rows: [label, value]. */
export const bars = (b, rows, xLabel, T = DARK) => { const L = Math.min(250, b.w * 0.42), w = b.w - L - 70, top = Math.max(...rows.map((q) => Math.abs(q[1]))), neg = rows.some((q) => q[1] < 0), x0 = b.x + L + (neg ? w / 2 : 0), k = (neg ? w / 2 - 28 : w) / (top || 1), h = Math.min(26, (b.h - 24) / rows.length); let s = `<line x1="${r(x0)}" x2="${r(x0)}" y1="${b.y}" y2="${r(b.y + h * rows.length)}" stroke="${T.strong}"/>`; rows.forEach(([l, v], i) => { const y = b.y + i * h, len = Math.abs(v) * k; s += text(b.x + L - 10, y + h * 0.62, l, { size: 11, anchor: 'end', fill: T.sub }) + `<rect x="${r(v < 0 ? x0 - len : x0)}" y="${r(y + 3)}" width="${r(Math.max(0.5, len))}" height="${r(h - 6)}" rx="3" fill="${v < 0 ? C.AM : C.BL}"/>` + text(v < 0 ? x0 - len - 5 : x0 + len + 5, y + h * 0.62, (+v.toPrecision(2)).toString(), { size: 10, mono: true, anchor: v < 0 ? 'end' : 'start', fill: T.sub }); }); return s + text(b.x + L + w / 2, b.y + h * rows.length + 18, xLabel, { size: 11, anchor: 'middle', fill: T.sub }); };
export const kernels = (K) => {
  const M = Object.fromEntries(K.MODELS.map((m) => [Number(m.id.slice(6)), m])), cfg = (n, o = {}) => K.configWith(M[n], o), pcfg = (n, id, o = {}) => { const p = M[n].presets.find((q) => q.id === id); if (!p) throw new Error(`${n} ${id}`); const c = K.presetConfig(M[n], p); return { ...c, ...o, params: { ...c.params, ...o.params }, initial: { ...c.initial, ...o.initial }, stimulus: { ...c.stimulus, ...o.stimulus } }; };
  return { M, cfg, pcfg, go: (n, c) => M[n].run(c), run: (n, o) => M[n].run(cfg(n, o)), pre: (n, id, o) => M[n].run(pcfg(n, id, o)) };
};
