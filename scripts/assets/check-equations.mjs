// Compares the export equations with the app's kernels (or with the closed-form result where the export is a reduced model).
import { withKernels } from './kernels.mjs';
import { equations } from './content-equations.mjs';
import { simulate } from './expr.mjs';
let bad = 0;
await withKernels(async (K) => {
  for (const M of K.MODELS) {
    const k = Number(M.id.slice(-3)), m = equations(k), every = m.T / m.dt > 1e5 ? 20 : 1, r = simulate(m, every), fmt = (v) => +v.toPrecision(5); let msg = [], ok = true;
    if (m.cmp || m.spikes) {
      const o = m.over ?? {}, out = M.run(K.configWith(M, { dtMs: m.dt, durationMs: m.T, ...o }));
      if (m.cmp) for (const [a, b] of Object.entries(m.cmp)) { const j = 1 + r.names.indexOf(a), ref = out.series[b]; const errs = []; let lo = Infinity, hi = -Infinity; const at = new Map(r.rows.map((q) => [Math.round(q[0] / m.dt), q[j]])); ref.forEach((v, i) => { const q = at.get(Math.round(out.t[i] / m.dt)); lo = Math.min(lo, v); hi = Math.max(hi, v); if (q !== undefined) errs.push((q - v) ** 2); }); /* The 0.5 % largest differences are samples taken exactly at a jump. */ errs.sort((x, z) => x - z); const c = Math.floor(errs.length * 0.995), e = errs.slice(0, c).reduce((x, z) => x + z, 0), rel = Math.sqrt(e / c) / Math.max(1e-9, hi - lo); if (!(rel < 0.02) || c < 50) ok = false; msg.push(`${a} rms ${(100 * rel).toFixed(3)}%`); }
      if (m.spikes) { const want = out.metrics.spikeCount ?? out.curves.spikeTimes.x.length, got = r.final[m.spikes]; if (Math.abs(got - want) > Math.max(1, 0.02 * want)) ok = false; msg.push(`spikes ${got} vs ${want}`); }
    }
    if (m.final) for (const [got, want] of m.final(r.final)) { if (Math.abs(got - want) > (m.tol ?? 1e-3) * Math.abs(want)) ok = false; msg.push(`${fmt(got)} vs ${fmt(want)}`); }
    if (m.td) { const o = M.run(K.configWith(M, { durationMs: 101, params: { t_us: 700, omission: 0 } })), n = 99; const a = o.series.V_CS[n + 1], b = o.series.V_preUS[n + 1]; ok = Math.abs(a - r.final.w0) < 1e-3 && Math.abs(b - r.final.w1) < 1e-3; msg.push(`w0 ${fmt(r.final.w0)} vs ${fmt(a)}, w1 ${fmt(r.final.w1)} vs ${fmt(b)}`); }
    if (m.report) msg.push(JSON.stringify(Object.fromEntries(Object.entries(r.final).map(([a, b]) => [a, fmt(b)]))));
    if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', M.id, msg.join('; '));
  }
});
process.exitCode = bad ? 1 : 0;
