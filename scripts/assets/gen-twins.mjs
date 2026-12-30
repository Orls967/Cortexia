// Digital Twin figures: every stage and every baseline/intervention comparison, drawn from the pipelines the app runs (seed 42).
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, withKernels } from './kernels.mjs';
import { figure, num, plot, text, wrap } from './svg.mjs';

const OUT = join(ASSETS, 'illustrations/digital-twin'), done = [];
const out = (rel, svg) => { writeFileSync(join(OUT, rel), svg); done.push(rel); };
/** Table of the measured outcomes, one row per metric. */
const table = (b, T, list) => { const rowH = b.h / (list.length + 1), c = [b.x + 10, b.x + b.w * 0.6, b.x + b.w * 0.8]; let s = `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="6" fill="${T.panel}" stroke="${T.strong}"/>`; ['Measured outcome', 'Baseline', 'Changed'].forEach((h, i) => { s += text(c[i], b.y + rowH * 0.65, h, { size: 11, weight: 600, fill: T.sub }); }); list.forEach((m, i) => { const y = b.y + rowH * (i + 1); s += `<line x1="${b.x}" x2="${b.x + b.w}" y1="${y}" y2="${y}" stroke="${T.line}"/>` + text(c[0], y + rowH * 0.65, wrap(m.label, 11, b.w * 0.56)[0], { size: 11, fill: T.text }) + text(c[1], y + rowH * 0.65, `${num(m.baseline)} ${m.unit}`.trim(), { size: 11, mono: true, fill: '#38bdf8' }) + text(c[2], y + rowH * 0.65, `${num(m.intervention)} ${m.unit}`.trim(), { size: 11, mono: true, fill: '#f59e0b' }); }); return s; };
const two = (b, f) => { const w = (b.w - 14) / 2; return f(0, { x: b.x, y: b.y, w, h: b.h }) + f(1, { x: b.x + w + 14, y: b.y, w, h: b.h }); };
/** Spikes inside the shown time window only. */
const inside = (q, w) => { if (!w) return q; const k = [...q.times.keys()].filter((i) => q.times[i] >= w[0] && q.times[i] <= w[1]); return { ...q, times: k.map((i) => q.times[i]), ids: k.map((i) => q.ids[i]) }; };
const NAME = ['Baseline', 'Changed'], COL = ['#38bdf8', '#f59e0b'], range = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));

await withKernels(async (K) => {
  const { TWINS } = await K.load('/src/kernels/twin/pipelines.ts');
  for (const T of TWINS) {
    const P = Object.fromEntries(T.params.map((p) => [p.key, p.default])), R = T.run(P, 42), A = [R.conditions.baseline, R.conditions.intervention], n = T.id.slice(4), curve = (k) => A.map((o, i) => ({ label: NAME[i], x: o.curves[k].x, y: o.curves[k].y, color: COL[i], dashed: i === 1 }));
    const raster = (o, b, D, xl, title, xRange) => plot(b, { raster: inside(o.spikes, xRange), title, xLabel: xl, yLabel: 'Neuron', xRange, small: true }, D), matrix = (m, b, D, title, lab, rg) => plot(b, { matrix: m, title, xLabel: lab[0], yLabel: lab[1], range: rg, small: true }, D);
    const window = [600, 900], kernel = (tau) => ({ x: range(0, 60, 121), y: range(0, 60, 121).map((t) => Math.exp(-t / tau)) }), stdp = range(-100, 100, 401);
    const draw = {
      'exp040-s1': (b, D) => plot(b, { curves: curve('fI'), xLabel: 'Input current (pA)', yLabel: 'Firing rate (Hz)' }, D),
      'exp040-s2': (b, D) => plot(b, { curves: [{ label: 'AMPA, 5 ms', ...kernel(5), color: '#10b981' }, { label: `GABA-A, ${P.tauG_base} ms`, ...kernel(P.tauG_base), color: '#f43f5e' }], xLabel: 'Time after a presynaptic spike (ms)', yLabel: 'Conductance (normalised)' }, D),
      'exp040-s3': (b, D) => two(b, (i, q) => raster(A[i], q, D, 'Time (ms)', NAME[i], window)),
      'exp040-s4': (b, D) => plot(b, { curves: curve('lfp_psd'), xLabel: 'Frequency (Hz)', yLabel: 'Power (pA²/Hz)', xRange: [2, 100] }, D),
      'exp041-s1': (b, D) => plot(b, { curves: [{ label: 'Weight change', x: stdp, y: stdp.map((d) => (d > 0 ? P.A_plus * Math.exp(-d / P.tau_plus) : d < 0 ? -P.A_minus * Math.exp(d / P.tau_minus) : NaN)) }], hlines: [{ y: 0, color: '#64748b' }], vlines: [{ x: 0, color: '#64748b' }], xLabel: 'Postsynaptic minus presynaptic spike time (ms)', yLabel: 'Δw / w_max' }, D),
      'exp041-s2': (b, D) => two(b, (i, q) => matrix(A[i].matrices.weights, q, D, i ? 'Weights after training (mV)' : 'Weights before training (mV)', ['To neuron', 'From neuron'], [0, 5])),
      'exp041-s3': (b, D) => two(b, (i, q) => raster(A[i], q, D, 'Time (ms)', i ? 'Recall after training' : 'Recall before training')),
      'exp042-s1': (b, D) => matrix(A[0].matrices.SC, b, D, 'Synthetic structural weights, 68 regions', ['Region', 'Region']),
      'exp042-s2': (b, D) => plot(b, { curves: A.map((o, i) => ({ label: NAME[i], x: o.t, y: o.series.R, color: COL[i], dashed: false })), yRange: [0, 1], xLabel: 'Time (ms)', yLabel: 'Order parameter R(t)' }, D),
      'exp042-s3': (b, D) => two(b, (i, q) => matrix(A[i].matrices.PLV, q, D, `Phase locking, ${NAME[i].toLowerCase()}`, ['Region', 'Region'], [0, 1])),
    };
    const files = readdirSync(join(OUT, 'stages')).filter((f) => f.startsWith(`exp${n}-`));
    if (files.length !== R.stages.length) throw new Error(`${T.id}: ${files.length} files for ${R.stages.length} stages`);
    for (const f of files) {
      const k = f.slice(0, 9), s = R.stages[Number(k.slice(-1)) - 1], g = draw[k];
      if (!g && s.coupling !== 'CONCEPTUAL') throw new Error(`${k} has no drawing`);
      out(`stages/${f}`, figure({ w: 640, id: `${T.id} · ${s.index}`, title: s.title, subtitle: `${s.tier} · ${s.coupling === 'CONCEPTUAL' ? 'conceptual link, not simulated' : 'computed by the model'} · ${s.input} → ${s.output}`, note: s.summary, bodyH: 250, label: `${T.id} stage ${s.index}: ${s.title}` }, g ?? ((b, D) => table(b, D, R.comparisons.slice(0, 7)))));
    }
    const view = { '040': (o, b, D, t) => raster(o, b, D, 'Time (ms)', t, window), '041': (o, b, D, t) => raster(o, b, D, 'Time (ms)', t), '042': (o, b, D, t) => matrix(o.matrices.PLV, b, D, t, ['Region', 'Region'], [0, 1]) }[n], what = { '040': 'spikes', '041': 'recall', '042': 'phase locking' }[n];
    const changed = n === '041' ? 'after STDP training' : T.params.filter((p) => p.key.endsWith('_int') && p.default !== P[p.key.replace('_int', '_base')]).map((p) => `${p.symbol ?? p.key.replace('_int', '')} ${P[p.key.replace('_int', '_base')]} → ${p.default} ${p.unit}`).join(', ').replace(/\$|\\|[{}]/g, '');
    out(`comparisons/exp-${n}-baseline-vs-intervention.svg`, figure({ w: 760, id: T.id, title: T.title, subtitle: `Change: ${changed}`, note: `${T.validationBoundary} Synthetic simulation, seed 42.`, bodyH: 430, label: `${T.id}: baseline and changed condition` }, (b, D) => two({ ...b, h: 240 }, (i, q) => view(A[i], q, D, `${NAME[i]}: ${what}`)) + table({ ...b, y: b.y + 252, h: b.h - 252 }, D, R.comparisons.slice(0, 6))));
  }
});
console.log(done.length, 'figures');
