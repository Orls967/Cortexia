// Regenerates every library file that shows model behaviour, from the kernels the app runs:
// preset files, traces and thumbnails, regression snapshots, phase portraits, response diagrams, 2-parameter maps,
// parameter sensitivities and publication figures. Usage: node scripts/assets/gen-models.mjs
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, withKernels } from './kernels.mjs';
import { figure, num, plot } from './svg.mjs';
import { renderPngs } from './png.mjs';

const put = (p, s) => writeFileSync(join(ASSETS, p), typeof s === 'string' ? s : `${JSON.stringify(s, null, 1)}\n`);
const flat = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const lowerFirst = (t) => (/^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);
const g = (v) => (Number.isFinite(v) ? +v.toPrecision(7) : null);

/** Two-variable projection used when a kernel has no phase-plane view of its own. */
const PLANES = {
  'MODEL-003': ['V', 'n'], 'MODEL-006': ['g_E', 'g_I'], 'MODEL-010': ['V_inject', 'V_distal'], 'MODEL-011': ['s', 'V'], 'MODEL-012': ['z', 'g_syn'],
  'MODEL-013': ['g_AMPA', 'g_GABA'], 'MODEL-014': ['V', 'g_NMDA', 'coincidence'], 'MODEL-015': ['V_1', 'V_2'], 'MODEL-016': ['u', 'x'], 'MODEL-018': ['y1', 'y2'],
  'MODEL-021': ['rate_E', 'rate_I'], 'MODEL-022': ['rate_E', 'rate_I'], 'MODEL-024': ['x_pre', 'y_post'], 'MODEL-025': ['r_bar', 'S'], 'MODEL-026': ['V_CS', 'delta_US'], 'MODEL-028': ['x_hub', 'x_peripheral'],
};
/** Variable whose late minimum and maximum are drawn in the response diagram. */
const PRIMARY = { 'MODEL-006': 'V', 'MODEL-010': 'V_distal', 'MODEL-011': 'V', 'MODEL-012': 'g_syn', 'MODEL-013': 'V', 'MODEL-014': 'I_NMDA', 'MODEL-016': 'g_syn', 'MODEL-018': 'eeg', 'MODEL-019': 'r_1', 'MODEL-021': 'rate_E', 'MODEL-022': 'rate_E', 'MODEL-023': 'norm', 'MODEL-024': 'w', 'MODEL-025': 'S', 'MODEL-026': 'delta_US', 'MODEL-027': 'R', 'MODEL-028': 'x_hub' };
/** Second axis of the 2-parameter map. */
const SECOND = { 'MODEL-010': 'length_um', 'MODEL-011': 'tau_syn_cuba', 'MODEL-012': 'g_max_alpha', 'MODEL-014': 'Mg_out_NMDA', 'MODEL-019': 'J_self_WW', 'MODEL-020': 'sigma1', 'MODEL-023': 'sigma_1', 'MODEL-024': 'tau_plus_STDP', 'MODEL-027': 'gamma_Kuramoto', 'MODEL-006': 'rate_E', 'MODEL-021': 'eta_Brunel', 'MODEL-022': 'eta_Vogels', 'MODEL-001': 'g_K_max' };
/** Shorter runs for maps of the network models; the figure states the duration used. */
const MAP_MS = { 'MODEL-021': 400, 'MODEL-022': 2500, 'MODEL-027': 4000, 'MODEL-028': 5000 };

function describeSeries(m) { const o = {}; for (const v of m.views) if (v.kind === 'traces') for (const s of v.series) o[s.key] = s; return o; }

function viewPlot(m, out, v, o = {}) {
  const tu = m.timeUnit ?? 'ms', small = o.small;
  if (v.kind === 'traces') { const c = v.series.filter((s) => out.series[s.key]).map((s) => ({ label: `${s.label}`, x: out.t, y: out.series[s.key] })); return c.length && { curves: c, title: v.title, xLabel: `time (${tu})`, yLabel: v.yLabel, small }; }
  if (v.kind === 'curve') { const c = v.curves.filter((q) => out.curves[q.key]?.x.length).map((q) => ({ label: q.label, ...out.curves[q.key], points: q.points })); return c.length && { curves: c, title: v.title, xLabel: v.xLabel, yLabel: v.yLabel, small }; }
  if (v.kind === 'phase' && out.series[v.xKey]) {
    const X = out.series[v.xKey], Y = out.series[v.yKey]; const [xl, yl] = [X, Y].map((a) => { let l = Infinity, h = -Infinity; for (const q of a) { if (q < l) l = q; if (q > h) h = q; } const p = (h - l) * 0.12 || 0.5; return [l - p, h + p]; });
    const extra = v.curves.filter((q) => out.curves[q.key]?.x.length).map((q) => ({ label: q.label, ...out.curves[q.key], points: out.curves[q.key].x.length < 8, r: 4 }));
    return { curves: [{ label: 'Trajectory', x: X, y: Y, dashed: false }, ...extra], title: v.title, xLabel: v.xLabel, yLabel: v.yLabel, xRange: xl, yRange: yl, small };
  }
  if (v.kind === 'raster' && out.spikes?.times.length) return { raster: out.spikes, title: v.title, xLabel: `time (${tu})`, yLabel: 'cell', small };
  if (v.kind === 'matrix' && out.matrices[v.key]) return { matrix: { ...out.matrices[v.key], diverging: v.diverging }, title: v.title, xLabel: v.xLabel, yLabel: v.yLabel, small };
  return null;
}
const mainMetrics = (m, out, n = 3) => m.metrics.filter((q) => Number.isFinite(out.metrics[q.key])).slice(0, n).map((q) => `${q.label} ${num(out.metrics[q.key], 4)}${q.unit ? ` ${q.unit}` : ''}`).join(' · ');
const settings = (m, cfg) => `${m.solvers.length ? cfg.solver.replace('SOLVER-', '') : ''}, dt ${cfg.dtMs} ${m.timeUnit ?? 'ms'}, ${cfg.durationMs} ${m.timeUnit ?? 'ms'}, seed ${cfg.seed}`;

const PNGS = [];
await withKernels(async ({ MODELS, defaultConfig, presetConfig, applyField, runSweep, runSweep2D, readField, sweepableFields, linspaceValues }) => {
  const configs = readdirSync(join(ASSETS, 'presets/configs')), thumbs = readdirSync(join(ASSETS, 'presets/thumbnails')), traces = readdirSync(join(ASSETS, 'samples/preset-traces'));
  const only = process.argv[2]?.split(',');
  const paramSeen = new Set();
  for (const m of MODELS) {
    if (only && !only.includes(m.id)) continue;
    const low = m.id.toLowerCase(), tu = m.timeUnit ?? 'ms', t0 = Date.now(), base = defaultConfig(m), baseOut = m.run(base), series = describeSeries(m);
    const labelOf = (k) => (series[k] ? `${series[k].label}${series[k].unit ? ` (${series[k].unit})` : ''}` : k);

    // Presets: exact run configuration, sampled trace, preview.
    const shown = new Set();
    for (const p of m.presets) {
      const cfg = presetConfig(m, p), out = m.run(cfg); if (out.status === 'DIVERGED') throw new Error(`${m.id} ${p.id} diverged`);
      const find = (list, prefix) => { const f = list.find((n) => n.startsWith(prefix) && flat(n.slice(prefix.length).split('.')[0]) === flat(p.id)); if (!f) throw new Error(`no file for ${m.id} ${p.id}`); return f; };
      put(`presets/configs/${find(configs, `preset-${low}-`)}`, {
        format: 'cortexia-workspace-preset', schemaVersion: '1.1.0', modelId: m.id, modelName: m.name, presetId: p.id, label: p.label, description: p.description, ...(p.experimentId ? { experimentId: p.experimentId } : {}),
        config: cfg,
        parameters: m.params.map((q) => ({ key: q.key, label: q.label, value: cfg.params[q.key], unit: q.unit, ...(q.registryId ? { registryId: q.registryId } : {}), ...(q.options ? { choice: q.options.find((c) => c.value === cfg.params[q.key])?.label } : {}), ...(cfg.params[q.key] !== q.default ? { default: q.default } : {}) })),
        result: { status: out.status, metrics: Object.fromEntries(m.metrics.filter((q) => Number.isFinite(out.metrics[q.key])).map((q) => [q.key, g(out.metrics[q.key])])), notes: out.notes },
        generatedBy: 'scripts/assets/gen-models.mjs',
      });
      const keys = Object.keys(out.series);
      let csv = `# ${m.id} ${m.name}, preset "${p.label}": output of the CORTEXIA kernel (${settings(m, cfg)})\n`;
      if (keys.length && out.t.length > 1) {
        const step = Math.max(1, Math.ceil(out.t.length / 800));
        if (step > 1) csv += `# Every ${step}th recorded sample is listed, so narrow spikes can look shorter than they are.\n`;
        csv += `time_${/^[a-z]+$/i.test(tu) ? tu : 'model'},${keys.join(',')}\n`;
        for (let i = 0; i < out.t.length; i += step) csv += `${g(out.t[i])},${keys.map((k) => { const v = out.series[k][i]; return Number.isFinite(v) ? +v.toPrecision(6) : ''; }).join(',')}\n`;
      } else {
        const sp = out.spikes, k = Math.max(1, Math.ceil(sp.times.length / 4000));
        csv += `# Spike list${k > 1 ? `, every ${k}th spike` : ''}. Neurons 0 to ${sp.n - 1}.\nspike_time_ms,neuron\n`;
        for (let i = 0; i < sp.times.length; i += k) csv += `${g(sp.times[i])},${sp.ids[i]}\n`;
      }
      put(`samples/preset-traces/${find(traces, `preset-${low}-`)}`, csv);
      // Presets of one model should look different: take the first view not already shown by an earlier preset.
      const cands = m.views.map((q) => viewPlot(m, out, q, { small: true })).filter(Boolean), sig = (q) => plot({ x: 0, y: 0, w: 300, h: 150 }, { ...q, title: undefined }).replace(/url\(#c\d+\)|id="c\d+"/g, '');
      const v = cands.find((q) => !shown.has(sig(q))) ?? cands[0]; shown.add(sig(v));
      put(`presets/thumbnails/${find(thumbs, `${low}--`)}`, figure({ w: 360, id: m.id, title: p.label, bodyH: 150, note: mainMetrics(m, out, 2) }, (b, T) => plot(b, { ...v, title: undefined }, T)));
    }

    // Regression snapshot of the default run, checked by tests/unit/assets.test.ts.
    {
      const n = baseOut.t.length, step = Math.max(1, Math.floor(n / 120)), idx = []; for (let i = 0; i < n; i += step) idx.push(i);
      put(`samples/golden-outputs/golden-${low}.json`, {
        schemaVersion: '1.1.0', artifactType: 'CORTEXIA_GOLDEN_SIMULATION_SNAPSHOT', provenance: 'SYNTHETIC_SIMULATION', modelId: m.id, modelName: m.name, config: base,
        sampleIndex: idx, time: idx.map((i) => g(baseOut.t[i])), series: Object.fromEntries(Object.entries(baseOut.series).map(([k, a]) => [k, idx.map((i) => g(a[i]))])),
        ...(baseOut.spikes ? { spikeCount: baseOut.spikes.times.length } : {}), metrics: Object.fromEntries(Object.entries(baseOut.metrics).map(([k, v]) => [k, g(v)])), generatedBy: 'scripts/assets/gen-models.mjs',
      });
    }

    // Phase portrait or state-space projection.
    {
      let q, title, subtitle; const pv = m.views.find((v) => v.kind === 'phase');
      if (pv) { q = viewPlot(m, baseOut, pv); title = `${m.name}: ${pv.title}`; subtitle = 'Trajectory of the default run with the curves the kernel computes for this plane.'; }
      else if (m.id === 'MODEL-005' || m.id === 'MODEL-007') {
        const P = (k) => base.params[k], lif = m.id === 'MODEL-005', x = linspaceValues(-80, lif ? P('V_th_LIF') : P('V_c_QIF') + 12, 160);
        const f = lif ? (V, I) => (-(V - P('E_L_LIF')) + P('R_m_LIF') * I * 1e-3) / P('tau_m_LIF') : (V, I) => (P('a0_QIF') * (V - P('V_rest_QIF')) * (V - P('V_c_QIF')) + P('R_m_QIF') * I * 1e-3) / P('tau_m_QIF');
        const amps = [0, base.stimulus.amplitude / 2, base.stimulus.amplitude];
        q = { curves: amps.map((I) => ({ label: `I = ${num(I)} pA`, x, y: x.map((V) => f(V, I)) })), xLabel: 'V (mV)', yLabel: 'dV/dt (mV/ms)', hlines: [{ y: 0, color: '#94a3b8' }] };
        title = `${m.name}: phase line`; subtitle = 'One state variable, so the portrait is dV/dt against V. A crossing of zero is a fixed point.';
      } else if (m.id === 'MODEL-020') {
        const runs = [[80, 1], [60, 2], [40, 3], [100, 3], [30, 1]].map(([a, sg]) => m.run({ ...base, params: { ...base.params, a1: a, sigma1: sg } }));
        q = { curves: runs.map((o, i) => ({ label: `start ${i + 1}`, x: o.curves.packet_jitter.y, y: o.curves.packet_size.y, points: true, line: true })), xLabel: 'pulse packet spread σ (ms)', yLabel: 'spikes per packet a' };
        title = `${m.name}: packet state space`; subtitle = 'Each line follows one pulse packet from layer to layer. Packets grow towards the synchronous state or die out.';
      } else if (m.id === 'MODEL-027') {
        const R = baseOut.series.R, psi = baseOut.series.psi;
        q = { curves: [{ label: 'R·e^{iψ}', x: R.map((v, i) => v * Math.cos(psi[i])), y: R.map((v, i) => v * Math.sin(psi[i])) }], xLabel: 'R cos ψ', yLabel: 'R sin ψ', xRange: [-1.6, 1.6], yRange: [-1.05, 1.05], legend: false };
        title = `${m.name}: complex order parameter`; subtitle = 'Distance from the centre is the synchrony R; the angle is the mean phase ψ.';
      } else {
        const [a, b, preset] = PLANES[m.id]; const out = preset ? m.run(presetConfig(m, m.presets.find((x) => x.id === preset))) : baseOut;
        q = { curves: [{ label: 'Trajectory', x: out.series[a], y: out.series[b] }], xLabel: labelOf(a), yLabel: labelOf(b), legend: false };
        title = `${m.name}: ${a} against ${b}`; subtitle = `State-space projection of the ${preset ? `“${m.presets.find((x) => x.id === preset).label}” preset` : 'default run'}. This is not a full phase plane: the model has other state variables.`;
      }
      put(`diagrams/phase-planes/phase-${low}.svg`, figure({ w: 640, id: m.id, title, subtitle, bodyH: 330, note: `Computed by the CORTEXIA kernel (${settings(m, base)}).` }, (b, T) => plot(b, { ...q, title: undefined }, T)));
    }

    // Response to the model's suggested sweep parameter.
    const sw = m.sweep, metric = m.metrics.find((x) => x.key === sw.metricKey) ?? { key: sw.metricKey, label: sw.metricKey, unit: '' };
    const field = sweepableFields(m).find((f) => f.key === sw.paramKey) ?? { label: sw.paramKey, unit: '', key: sw.paramKey };
    {
      const values = linspaceValues(sw.from, sw.to, Math.min(sw.steps, m.id === 'MODEL-022' ? 7 : 21));
      const key = PRIMARY[m.id] ?? m.views.find((v) => v.kind === 'traces')?.series[0]?.key, lo = [], hi = [], met = [];
      for (const v of values) {
        const out = m.run(applyField(base, sw.paramKey, v)); met.push(out.metrics[sw.metricKey] ?? NaN);
        const a = key ? out.series[key] : null; let l = Infinity, h = -Infinity; if (a) for (let i = Math.floor(a.length / 2); i < a.length; i++) { if (a[i] < l) l = a[i]; if (a[i] > h) h = a[i]; }
        lo.push(l); hi.push(h);
      }
      const xl = `${field.label}${field.unit ? ` (${field.unit})` : ''}`, two = Number.isFinite(lo[0]);
      put(`diagrams/bifurcations/bif-${low}.svg`, figure({ w: 760, id: m.id, title: `${m.name}: response to ${lowerFirst(field.label)}`, subtitle: two ? `Left: late-time minimum and maximum of ${labelOf(key)}. A gap between them means the variable keeps fluctuating. Right: ${metric.label}.` : `${metric.label} across the sweep.`, bodyH: 280, note: `${values.length} separate kernel runs (${settings(m, base)}). This is a simulated response curve, not a numerical continuation, so unstable branches are not shown.` }, (b, T) => {
        const half = (b.w - 12) / 2, R = { curves: [{ label: metric.label, x: values, y: met, points: true, line: true }], xLabel: xl, yLabel: `${metric.label}${metric.unit ? ` (${metric.unit})` : ''}`, legend: false };
        return two ? plot({ ...b, w: half }, { curves: [{ label: 'late maximum', x: values, y: hi, points: true, line: true }, { label: 'late minimum', x: values, y: lo, points: true, line: true }], xLabel: xl, yLabel: labelOf(key) }, T) + plot({ ...b, x: b.x + half + 12, w: half }, R, T) : plot(b, R, T);
      }));
    }

    // Two-parameter map (PNG).
    {
      const heavy = MAP_MS[m.id], cfg = heavy ? { ...base, durationMs: heavy } : base, keyY = SECOND[m.id] ?? [...m.params].sort((p, q) => Number(!!q.registryId) - Number(!!p.registryId)).find((p) => !p.options && !p.integer && p.key !== sw.paramKey && p.default !== 0).key;
      const fy = m.params.find((p) => p.key === keyY), clampY = (v) => Math.min(fy.max, Math.max(fy.min, v)), nx = heavy ? 9 : 17, ny = heavy ? 7 : 13;
      const xs = linspaceValues(sw.from, sw.to, nx), ys = linspaceValues(clampY(fy.default * 0.5), clampY(fy.default * 1.5), ny);
      const res = runSweep2D(m, cfg, sw.paramKey, xs, keyY, ys, sw.metricKey), dx = (xs[1] - xs[0]) / 2, dy = (ys[1] - ys[0]) / 2;
      PNGS.push({ path: `diagrams/param-sweeps/sweep-${low}.png`, svg: figure({ w: 720, id: m.id, title: `${m.name}: ${metric.label}`, subtitle: `Over ${lowerFirst(field.label)} and ${lowerFirst(fy.label)}. Grey cells: the metric is undefined there, for example a rate or a latency without spikes.`, bodyH: 380, note: `${nx * ny} kernel runs, ${cfg.durationMs} ${tu} each. Every other setting is at its default.` }, (b, T) => plot(b, { matrix: { rows: ny, cols: nx, data: res.grid, flip: true }, xRange: [xs[0] - dx, xs[nx - 1] + dx], yRange: [ys[0] - dy, ys[ny - 1] + dy], xLabel: `${field.label}${field.unit ? ` (${field.unit})` : ''}`, yLabel: `${fy.label}${fy.unit ? ` (${fy.unit})` : ''}` }, T)) });
    }

    // Sensitivity of one metric to each registry parameter.
    for (const p of m.params.filter((q) => q.registryId)) {
      paramSeen.add(p.registryId);
      const lo = p.default === 0 ? p.min : Math.max(p.min, Math.min(p.default * 0.5, p.default * 1.5)), hi = p.default === 0 ? p.max : Math.min(p.max, Math.max(p.default * 0.5, p.default * 1.5));
      const cfg = MAP_MS[m.id] ? { ...base, durationMs: MAP_MS[m.id] } : base;
      let values = p.options ? p.options.map((o) => o.value) : linspaceValues(lo, hi, MAP_MS[m.id] ? 9 : 15); if (p.integer) values = [...new Set(values.map(Math.round))];
      const s = runSweep(m, cfg, p.key, values);
      // Prefer the model's headline metric. Fall back to the metric that changes most when the headline one is flat.
      const score = (k) => { const a = Array.from(s.metrics[k] ?? []).filter(Number.isFinite); if (a.length < values.length * 0.7) return -1; const mx = Math.max(...a), mn = Math.min(...a); return (mx - mn) / (Math.max(Math.abs(mx), Math.abs(mn)) || 1); };
      const best = score(sw.metricKey) > 0.02 ? metric : [...m.metrics].sort((a, b) => score(b.key) - score(a.key))[0], y = s.metrics[best.key] ?? [], flatLine = score(best.key) <= 1e-6;
      put(`diagrams/param-sensitivity/sens-${p.registryId.toLowerCase()}.svg`, figure({ w: 520, id: p.registryId, title: `${p.label}: effect on ${lowerFirst(best.label)}`, bodyH: 230, note: `${m.id} ${m.name}, ${values.length} runs with every other setting at its default. Dashed line: default value ${num(p.default, 4)}${p.unit ? ` ${p.unit}` : ''}.${flatLine ? ' With the default protocol this parameter does not change any reported metric.' : ''}` }, (b, T) => plot(b, { curves: [{ label: best.label, x: values, y, points: true, line: true }], vlines: [{ x: p.default }], legend: false, xLabel: `${p.label}${p.unit ? ` (${p.unit})` : ''}`, yLabel: `${best.label}${best.unit ? ` (${best.unit})` : ''}` }, T)));
    }

    // Light multi-panel figure for print.
    {
      const panels = m.views.map((v) => viewPlot(m, baseOut, v)).filter(Boolean).slice(0, 4), rows = Math.ceil(panels.length / 2);
      PNGS.push({ path: `figures/pub-light-models/fig-light-${low}.png`, scale: 2, svg: figure({ w: 900, id: m.id, title: m.name, light: true, bodyH: rows * 262, note: `Default run of the CORTEXIA kernel (${settings(m, base)}). ${mainMetrics(m, baseOut, 4)}` }, (b, T) => panels.map((q, i) => { const wide = panels.length % 2 === 1 && i === panels.length - 1; return plot({ x: b.x + (i % 2) * (b.w / 2 + 4), y: b.y + Math.floor(i / 2) * 262, w: wide ? b.w : b.w / 2 - 8, h: 250 }, { ...q, title: `${'ABCD'[i]}  ${q.title}` }, T); }).join('')) });
    }
    console.log(`${m.id} ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  }
  if (!only) for (let i = 1; i <= 84; i++) { const id = `PARAM-${String(i).padStart(3, '0')}`; if (!paramSeen.has(id)) console.log('no kernel parameter for', id); }
  void readField;
});
await renderPngs(PNGS);
