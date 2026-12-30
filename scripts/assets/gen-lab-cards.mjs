// Rebuilds the pictures and data of the Computational Lab from the kernels and registries:
// illustrations/models (28), diagrams/model-architectures (28 + 16), cards/parameters (84), cards/stimuli and samples/stimuli (10), cards/experiment-types (10), samples/benchmarks (4).
// Usage: node scripts/assets/gen-lab-cards.mjs [models|parameters|stimuli|types|benchmarks]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { withKernels } from './kernels.mjs';
import { C, bars, dots, kernels, lin, some } from './kit.mjs';
import { DARK as T, SERIES, figure, num, para, plot, r, text, textWidth, wrap } from './svg.mjs';
import { arrow, box, line } from './plates.mjs';
import { FAMILIES, MODELS } from './content-models.mjs';

const ROOT = 'public/assets', { BL, AM, GR, RO, PI, GY } = C, want = process.argv[2], put = (p, s) => { mkdirSync(`${ROOT}/${p.replace(/\/[^/]*$/, '')}`, { recursive: true }); writeFileSync(`${ROOT}/${p}`, s); };
const reg = (p) => { const d = JSON.parse(readFileSync(`registries/${p}`, 'utf8')); return Array.isArray(d) ? d : Object.values(d).find(Array.isArray); };
const unit = (u) => ({ dimensionless: '', 'uF/cm^2': 'µF/cm²', 'mS/cm^2': 'mS/cm²', degC: '°C', MOhm: 'MΩ', um: 'µm' }[u] ?? u);

/** Draws nodes and links in a box. */
function schematic(b, { nodes: raw, links }) {
  const nodes = raw.map((n) => [...n.slice(0, 4), Math.max(n[4], ...n[2].split(' ').map((w) => textWidth(w, 11, false, true) / 2 + 4))]);
  const at = nodes.map(([x, y]) => [b.x + x * b.w, b.y + y * b.h]); let s = '', over = '';
  for (const [i, j, kind, label, bend = 0] of links) {
    const c = kind === '-' ? AM : kind === 'x' ? GY : T.sub, [x1, y1] = at[i], [x2, y2] = at[j], ra = nodes[i][4], rb = nodes[j][4];
    if (i === j) { const y = y1 - ra * 0.75, w = ra * 0.62; s += line(`M${r(x1 - w)} ${r(y)}C${r(x1 - w - 14)} ${r(y - 36)} ${r(x1 + w + 14)} ${r(y - 36)} ${r(x1 + w)} ${r(y - 5)}`, c, 2) + `<path d="M${r(x1 + w)} ${r(y)}l-3 -11l10 3Z" fill="${c}"/>`; if (label) over += text(x1, y - 30, label, { size: 10.5, anchor: 'middle', fill: T.sub }); continue; }
    const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), mx = (x1 + x2) / 2 + dy * bend, my = (y1 + y2) / 2 - dx * bend, a = Math.atan2(my - y1, mx - x1), e = Math.atan2(y2 - my, x2 - mx), p = [x1 + (ra + 3) * Math.cos(a), y1 + (ra + 3) * Math.sin(a)], q = [x2 - (rb + 5) * Math.cos(e), y2 - (rb + 5) * Math.sin(e)]; if (!(d > 0)) continue;
    s += line(`M${p.map(r).join(' ')}Q${r(mx)} ${r(my)} ${q.map(r).join(' ')}`, c, 2, kind === 'x' ? 'stroke-dasharray="5 4"' : ''); const h = (l, k) => `${r(q[0] + l * Math.cos(e + k))} ${r(q[1] + l * Math.sin(e + k))}`;
    s += kind === '-' ? line(`M${h(7, 1.57)}L${h(7, -1.57)}`, c, 3) : `<path d="M${q.map(r).join(' ')}L${h(-10, 0.42)}L${h(-10, -0.42)}Z" fill="${c}"/>`;
    if (label) { const lx = (p[0] + q[0]) / 4 + mx / 2, ly = (p[1] + q[1]) / 4 + my / 2, up = bend === 0 ? -8 : my < (y1 + y2) / 2 ? -7 : 15, w = textWidth(label, 10.5) + 6; over += `<rect x="${r(lx - w / 2)}" y="${r(ly + up - 10)}" width="${r(w)}" height="14" fill="${T.bg}" fill-opacity=".8"/>` + text(lx, ly + up, label, { size: 10.5, anchor: 'middle', fill: T.sub }); }
  }
  nodes.forEach(([, , label, c, q], i) => { const [x, y] = at[i], L = wrap(label, 11, q * 2, false, true); s += `<circle cx="${r(x)}" cy="${r(y)}" r="${q}" fill="${T.bg}"/><circle cx="${r(x)}" cy="${r(y)}" r="${q}" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="1.8"/>` + L.map((l, k) => text(x, y + 4 + (k - (L.length - 1) / 2) * 13, l, { size: 11, weight: 600, anchor: 'middle' })).join(''); });
  return s + over;
}
/** Plot options for one view of a finished run. */
function view(o, v, x = {}, max = 3) {
  const W = x.xRange, k = { title: v.title.replace(/\s*\(.*$/, ''), xLabel: v.xLabel ?? (v.kind === 'traces' || v.kind === 'raster' ? 'Time' : undefined), yLabel: v.yLabel, ...x };
  if (v.kind === 'raster') { const q = o.spikes, w = W ?? [0, o.t.at?.(-1) ?? Math.max(...q.times)]; return { ...k, raster: some(q, w, Math.max(1, Math.ceil(q.n / 300))), xRange: w, xLabel: 'Time (ms)', yLabel: 'Neuron' }; }
  if (v.kind === 'matrix') { const m = o.matrices[v.key ?? v.matrixKey ?? Object.keys(o.matrices)[1]]; return { ...k, matrix: m }; }
  if (k.xLabel === 'Time') k.xLabel = o.unit === 'trials' ? 'Trial' : o.unit ? 'Time (model units)' : 'Time (ms)';
  if (v.kind === 'traces') return { ...k, curves: v.series.slice(0, max).map((s) => ({ label: s.label, x: o.t, y: o.series[s.key], dashed: false })) };
  const cs = (v.curves ?? v.series ?? []).slice(0, max).filter((c) => o.curves[c.key]).map((c, i) => ({ label: c.label, ...o.curves[c.key], dashed: i > 0, points: o.curves[c.key].x.length < 30, line: true }));
  if (v.kind === 'phase') cs.push({ label: 'Path', x: o.series[v.xKey], y: o.series[v.yKey], dashed: false, color: BL });
  return { ...k, curves: cs };
}

await withKernels(async (K) => {
  const { M, cfg, pcfg, go, run, pre } = kernels(K), models = reg('scientific-models/scientific-models.json'), params = reg('parameters/parameters.json'), S = { ...(await K.load('/src/kernels/analytics/fft.ts')) }, Gr = await K.load('/src/kernels/models/graphs.ts'), { makeStimulus } = await K.load('/src/kernels/core/stimulus.ts'), { Rng } = await K.load('/src/kernels/core/prng.ts');
  const n3 = (n) => String(n).padStart(3, '0'), on = (k) => !want || want === k, runs = {};
  const shown = (n) => { if (!runs[n]) { const [p, v, w] = MODELS[n].show, o = pre(n, p); o.unit = M[n].timeUnit; runs[n] = { o, v: M[n].views[v], x: w ? { xRange: w } : {}, preset: M[n].presets.find((q) => q.id === p) }; } return runs[n]; };

  if (on('models')) {
    for (const m of models) {
      const n = Number(m.id.slice(6)), q = MODELS[n], D = M[n], s = shown(n);
      put(`illustrations/models/model-${n3(n)}.svg`, figure({ w: 720, id: m.id, title: D.name, subtitle: q.say, note: `Right: computed with the preset “${s.preset.label}”.`, bodyH: 230 }, (b) => schematic({ x: b.x + 4, y: b.y + 12, w: 300, h: 200 }, q) + plot({ x: b.x + 330, y: b.y, w: b.w - 330, h: 226 }, view(s.o, s.v, s.x), T)));
      const groups = [...new Set(D.params.map((p) => p.group ?? 'Parameters'))].map((g) => [g, D.params.filter((p) => (p.group ?? 'Parameters') === g)]), info = K.SOLVER_INFO[D.defaultSolver];
      const col = (x, w, y0, head, rows, c) => { let y = y0 + 40, body = ''; for (const [a, sub] of rows) { const p = para(x + 12, y, a, w - 24, { size: 12, weight: 600, lead: 15 }); body += p.svg; y = p.y; if (sub) { const e = para(x + 12, y, sub, w - 24, { size: 11, fill: T.sub, lead: 14 }); body += e.svg; y = e.y; } y += 7; } return { h: y - y0 + 2, svg: (h) => `<rect x="${x}" y="${y0}" width="${w}" height="${r(h)}" rx="9" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-width="1.4"/>` + text(x + 12, y0 + 20, head, { size: 12, weight: 700, fill: c }) + body }; };
      const lay = (y) => { const X = [18, 270, 522], w = 220; const cols = [col(X[0], w, y, 'What you set', [...(D.stimulus ? [[D.stimulus.label, `${D.stimulus.kinds.filter((k) => k !== 'none').length} waveforms${D.stimulus.unit && D.stimulus.unit !== 'dimensionless' ? `, in ${D.stimulus.unit}` : ''}`]] : []), ...groups.slice(0, 5).map(([g, p]) => [g === 'Parameters' ? `${p.length} parameters` : g, p.slice(0, 3).map((e) => e.label).join(', ') + (p.length > 3 ? ` and ${p.length - 3} more` : '')])], BL), col(X[1], w, y, 'What is computed', [...m.stateVariables.slice(0, 6).map((v) => [v.name, `${v.symbol}${v.unit && v.unit !== 'dimensionless' ? ` in ${unit(v.unit)}` : ''}`]), [info.name, `step ${D.defaultDtMs} ${D.timeUnit ?? 'ms'}, up to ${num(D.maxDurationMs / 1000)} ${D.timeUnit ? `thousand ${D.timeUnit}` : 's'}`]], AM), col(X[2], w, y, 'What you read off', D.metrics.slice(0, 6).map((v) => [v.label, v.unit]), GR)]; const h = Math.max(...cols.map((c) => c.h)); return { h, svg: cols.map((c) => c.svg(h)).join('') + arrow([[242, y + h / 2], [266, y + h / 2]]) + arrow([[494, y + h / 2], [518, y + h / 2]]) }; };
      put(`diagrams/model-architectures/model-${n3(n)}-block.svg`, figure({ w: 760, id: m.id, title: D.name, subtitle: m.abstractionLevel, note: `Scale ${m.primaryScale}. ${D.kernelLimitations[0] ?? ''}`, bodyH: lay(0).h + 6 }, (b) => lay(b.y).svg));
    }
    for (const f of [...new Set(models.map((m) => m.modelFamilyId))].sort()) {
      const mem = models.filter((m) => m.modelFamilyId === f), per = mem.length === 4 ? 2 : Math.min(3, mem.length), rows = Math.ceil(mem.length / per), H = 214;
      put(`diagrams/model-architectures/family-${f.toLowerCase()}.svg`, figure({ w: 760, id: f, title: mem[0].modelFamilyName, subtitle: FAMILIES[f], note: 'Each picture is a real run of the model with one of its presets.', bodyH: rows * H }, (b) => mem.map((m, i) => { const n = Number(m.id.slice(6)), s = shown(n), w = b.w / per, x = b.x + (i % per) * w, y = b.y + Math.floor(i / per) * H, p = para(x + 6, y + 16, `${M[n].name}`, w - 14, { size: 12.5, weight: 600, lead: 16 }); return p.svg + text(x + 6, p.y, m.id, { size: 10.5, mono: true, fill: BL }) + plot({ x: x + 2, y: p.y + 6, w: w - 12, h: H - (p.y - y) - 18 }, { ...view(s.o, s.v, s.x, 2), title: undefined, small: true }, T); }).join('')));
    }
  }

  if (on('parameters')) for (const p of params) {
    const n = Number(p.modelId.slice(6)), sp = M[n].params.find((q) => q.registryId === p.id) ?? { min: p.minValue, max: p.maxValue, default: p.defaultValue, unit: unit(p.unit), label: p.name, description: p.biologicalMeaning }, U = sp.unit ? ` ${sp.unit}` : '', src = { LITERATURE_MEASURED: ['Value from the literature', GR], CANONICAL_BENCHMARK_DEFAULT: ['Standard value of the published model', BL], ILLUSTRATIVE_TUNED: ['Chosen for this model, not measured', AM] }[p.valueProvenance];
    put(`cards/parameters/${p.id.toLowerCase()}.svg`, figure({ w: 420, id: p.id, title: sp.label, subtitle: p.biologicalMeaning, bodyH: 144 }, (b) => { const x0 = b.x + 8, w = b.w - 16, at = (v) => x0 + ((v - sp.min) / (sp.max - sp.min)) * w, x = at(sp.default), y = b.y + 58, lab = `${num(sp.default, 4)}${U}`, lw = textWidth(lab, 17, false, true) / 2, lx = Math.min(x0 + w - lw, Math.max(x0 + lw, x)); return text(lx, y - 20, lab, { size: 17, weight: 700, anchor: 'middle' }) + `<rect x="${x0}" y="${y}" width="${w}" height="8" rx="4" fill="${T.strong}"/><rect x="${x0}" y="${y}" width="${r(x - x0)}" height="8" rx="4" fill="${src[1]}"/><circle cx="${r(x)}" cy="${y + 4}" r="9" fill="${src[1]}" stroke="${T.bg}" stroke-width="3"/>` + text(x0, y + 28, `from ${num(sp.min, 4)}`, { size: 11.5, fill: T.sub }) + text(x0 + w, y + 28, `to ${num(sp.max, 4)}${U}`, { size: 11.5, fill: T.sub, anchor: 'end' }) + `<circle cx="${x0 + 4}" cy="${y + 50}" r="4" fill="${src[1]}"/>` + text(x0 + 14, y + 54, src[0], { size: 11.5, fill: T.sub }) + text(x0 + 14, y + 72, M[n].name, { size: 11.5, fill: T.muted }); }));
  }

  if (on('stimuli')) {
    const st = (n, stimulus, o = {}) => [[`${M[n].name}`, n, cfg(n, { ...o, stimulus })]], long = 1e9;
    const list = {
      'step-rheobase': ['STIM-STEP-RHEOBASE', 'Constant step', 'Is this current strong enough to make the cell fire?', st(1, { kind: 'step', amplitude: 7, startMs: 5, durationMs: 40 }, { durationMs: 50 })],
      'linear-fi-ramp': ['STIM-LINEAR-FI-RAMP', 'Slow ramp', 'From which current on does it fire, and how does the rate grow?', st(5, { kind: 'ramp', amplitude: 400, startMs: 20, durationMs: 960 }, { durationMs: 1000 })],
      'pulse-train-20hz': ['STIM-PULSE-TRAIN-20HZ', 'Pulses at 20 Hz', 'Does the cell answer every pulse?', st(1, { kind: 'pulse-train', amplitude: 15, startMs: 10, pulseWidthMs: 1, pulseIntervalMs: 50, pulseCount: 8, durationMs: long }, { durationMs: 400 })],
      'paired-pulse-50ms': ['STIM-PAIRED-PULSE-50MS', 'Two spikes, 50 ms apart', 'Is the second answer of the synapse larger or smaller?', [['Synapse that tires', 16, cfg(16, { params: { train_rate: 20, train_count: 2, recovery_gap: 0 }, durationMs: 200 })], ['Synapse that warms up', 16, pcfg(16, 'stf', { params: { train_rate: 20, train_count: 2, recovery_gap: 0 }, durationMs: 200 })]]],
      'theta-burst-tbs': ['STIM-THETA-BURST-TBS', 'Theta bursts', 'Four pulses at 100 Hz, five times per second: the pattern that best strengthens hippocampal synapses.', st(1, { kind: 'burst-train', amplitude: 40, startMs: 20, durationMs: 780, pulseWidthMs: 1, pulseIntervalMs: 10, pulseCount: 4, frequencyHz: 5 }, { params: { T_celsius: 18.5 }, durationMs: 800 })],
      'sinusoidal-10hz': ['STIM-SINUSOIDAL-10HZ', 'Sine wave at 10 Hz', 'How strongly does a slow rhythm move the voltage?', st(5, { kind: 'sine', amplitude: 150, startMs: 20, durationMs: long, frequencyHz: 10 }, { durationMs: 600 })],
      'zap-chirp-1-50hz': ['STIM-ZAP-CHIRP-1-50HZ', 'Rising tone, 1 to 50 Hz', 'Which rhythms pass the membrane? A passive cell lets slow ones through and damps fast ones.', st(5, { kind: 'chirp', amplitude: 150, startMs: 0, durationMs: 4000, frequencyHz: 1, endFrequencyHz: 50 }, { durationMs: 4000 })],
      'ou-in-vivo-noise': ['STIM-OU-IN-VIVO-NOISE', 'Coloured noise', 'How does a cell fire when its input fluctuates as in a living brain?', st(5, { kind: 'ou-noise', amplitude: 190, sigma: 80, tauMs: 5, startMs: 20, durationMs: long }, { durationMs: 1000 })],
      'poisson-barrage': ['STIM-POISSON-BARRAGE', 'Random synaptic events', 'What do many small random inputs add up to?', st(5, { kind: 'poisson', amplitude: 45, frequencyHz: 900, tauMs: 5, startMs: 20, durationMs: long }, { durationMs: 1000 })],
      'voltage-clamp-steps': ['STIM-VOLTAGE-CLAMP-STEPS', 'Voltage steps', 'What current flows at each fixed voltage? The electronics hold the voltage, so only the current changes.', lin(-80, 40, 7).map((v) => [`${v} mV`, 14, cfg(14, { params: { clamp_mode: 0, V_hold: v }, durationMs: 300 })])],
    };
    for (const [id, [key, title, ask, rs]] of Object.entries(list)) {
      const [, n, c] = rs[0], o = rs.map((q) => go(q[1], q[2])), t = lin(0, c.durationMs, 2001), f = makeStimulus(c.stimulus, c.dtMs, c.durationMs, c.seed), clamp = id.startsWith('voltage'), pair = n === 16;
      const top = clamp ? { title: 'Held voltage', curves: rs.map((q, i) => ({ label: '', x: [0, 20, 20, 280, 280, 300], y: [-70, -70, q[2].params.V_hold, q[2].params.V_hold, -70, -70], dashed: false, color: SERIES.dark[i % 8] })), legend: false, yLabel: 'mV' } : pair ? { title: 'Incoming spikes', curves: [{ label: '', x: [0, 50, 50, 50, 100, 100, 100, 200], y: [0, 0, 1, 0, 0, 1, 0, 0], color: AM }], legend: false, yRange: [0, 1.2], yLabel: 'Spike' } : { title: M[n].stimulus.label, curves: [{ label: '', x: t, y: t.map(f), color: AM }], legend: false, yLabel: M[n].stimulus.unit };
      const ser = clamp ? 'I_NMDA' : pair ? 'g_syn' : 'V', low = { title: clamp ? 'Answer: NMDA current' : pair ? 'Answer: open channels' : 'Answer: voltage', curves: o.map((q, i) => ({ label: rs[i][0], x: q.t, y: q.series[ser], dashed: false, color: rs.length > 1 ? SERIES.dark[i % 8] : BL })), legend: rs.length > 1, xLabel: 'Time (ms)', yLabel: clamp ? 'pA' : pair ? 'nS' : 'mV' };
      put(`cards/stimuli/stim-${id}.svg`, figure({ w: 520, id: 'Stimulus', title, subtitle: ask, note: `Computed with ${M[n].name}.`, bodyH: 300 }, (b) => plot({ x: b.x, y: b.y, w: b.w, h: 120 }, { ...top, xRange: [0, c.durationMs] }, T) + plot({ x: b.x, y: b.y + 126, w: b.w, h: 172 }, { ...low, xRange: [0, c.durationMs] }, T)));
      put(`samples/stimuli/stim-${id}.json`, `${JSON.stringify({ format: 'cortexia-experiment', schemaVersion: '1.1.0', stimulusId: key, title, question: ask, modelId: M[n].id, runs: rs.map(([label, m, config]) => ({ label, modelId: M[m].id, config })) }, null, 1)}\n`);
    }
  }

  if (on('types')) {
    const f1 = (o, l, x = {}) => ({ label: l, x: o.t, y: o.series.V, dashed: false, ...x }), hh = (p) => run(1, { durationMs: 40, stimulus: { kind: 'pulse-train', amplitude: 15, startMs: 3, pulseWidthMs: 1, pulseCount: 1, pulseIntervalMs: 100, durationMs: 100 }, params: p });
    const noise = (s) => run(5, { seed: s, durationMs: 300, stimulus: { kind: 'ou-noise', amplitude: 190, sigma: 80, tauMs: 5, startMs: 0, durationMs: 1e9 } }), g2 = K.runSweep2D(M[1], cfg(1, { durationMs: 200, stimulus: { kind: 'step', startMs: 5, durationMs: 1e9 } }), 'g_K_max', lin(20, 50, 10), 'stimulus.amplitude', lin(2, 30, 10), 'firingRateHz'), xs = lin(0, 30, 16), fi = xs.map((a) => run(1, { durationMs: 300, stimulus: { kind: 'step', amplitude: a, startMs: 5, durationMs: 1e9 } }).metrics.firingRateHz), sens = K.runSensitivity(M[1], cfg(1, { durationMs: 300, stimulus: { kind: 'step', amplitude: 12, startMs: 5, durationMs: 1e9 } }), 'firingRateHz').rows.filter((q) => Number.isFinite(q.index) && q.index).sort((a, b) => Math.abs(b.index) - Math.abs(a.index)).slice(0, 5), jr = pre(18, 'alpha'), fs = 1000 / (jr.t[1] - jr.t[0]), psd = S.welchPsd(jr.series.eeg.slice(jr.t.length >> 2), fs, Math.min(4096, jr.t.length >> 1));
    const net = (w, m, ox, oy, R) => { const at = (i) => [ox + R * Math.cos((2 * Math.PI * i) / m), oy + R * Math.sin((2 * Math.PI * i) / m)]; let s = ''; for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) if (w[i * m + j]) s += line(`M${at(i).map(r).join(' ')}L${at(j).map(r).join(' ')}`, GY, 1); for (let i = 0; i < m; i++) s += `<circle cx="${r(at(i)[0])}" cy="${r(at(i)[1])}" r="4" fill="${BL}"/>`; return s; };
    const types = {
      'single-param': ['EXP_SINGLE_PARAM', 'Change one thing', 'Everything else stays the same, so the difference has one cause.', { curves: [f1(hh({}), 'Potassium 36'), f1(hh({ g_K_max: 18 }), 'Potassium 18', { color: AM })], xLabel: 'Time (ms)', yLabel: 'mV' }],
      'baseline-intervention': ['EXP_BASELINE_INTERVENTION', 'With and without', 'Compare a normal run with a treated one, here a channel blocker.', { curves: [f1(hh({}), 'Normal'), f1(hh({ g_Na_max: 20 }), 'Sodium channels blocked', { color: RO })], xLabel: 'Time (ms)', yLabel: 'mV' }],
      'param-sweep': ['EXP_PARAM_SWEEP', 'Try every value', 'One parameter runs through a range. The result is a curve.', { curves: [dots('Rate', xs.map((x, i) => [x, fi[i]]), { line: true, r: 3, color: BL })], legend: false, xLabel: 'Current (µA/cm²)', yLabel: 'Hz' }],
      'multi-param': ['EXP_MULTI_PARAM', 'Change two things together', 'Shows whether two parameters help or cancel each other.', { matrix: { rows: 10, cols: 10, data: g2.grid, flip: true }, xRange: [20, 50], yRange: [2, 30], xLabel: 'Potassium conductance', yLabel: 'Current' }],
      sensitivity: ['EXP_SENSITIVITY', 'Which one matters?', 'Each parameter moves by 5 percent. The longest bar matters most.', (b) => bars({ ...b, y: b.y + 8, h: 150 }, sens.map((q) => [wrap(q.label.replace(/ \(.*/, '').replace('Maximum ', '').replace(/delayed-rectifier/, '').replace('reversal potential', 'reversal').trim().replace(/^./, (h) => h.toUpperCase()), 11, 175)[0], q.index]), 'Change of the firing rate in %, per 1 %', T)],
      'stochastic-repeat': ['EXP_STOCHASTIC_REPEAT', 'Repeat with new noise', 'Chance differs from run to run. Many runs show what is reliable.', { curves: [3, 5, 8].map((s, i) => f1(noise(s), `Run ${i + 1}`, { width: 1.2 })), xLabel: 'Time (ms)', yLabel: 'mV' }],
      'model-comparison': ['EXP_MODEL_COMPARISON', 'Same question, two models', 'What a simpler model still shows, and what it leaves out.', { curves: [f1(run(1, { durationMs: 100, stimulus: { kind: 'step', amplitude: 10, startMs: 5, durationMs: 1e9 } }), 'Hodgkin–Huxley'), f1(run(5, { durationMs: 100, stimulus: { kind: 'step', amplitude: 350, startMs: 5, durationMs: 1e9 } }), 'Integrate-and-fire', { color: AM })], xLabel: 'Time (ms)', yLabel: 'mV' }],
      'time-series': ['EXP_TIME_SERIES', 'From signal to spectrum', 'A long signal is analysed to find its rhythms.', (b) => plot({ ...b, w: b.w / 2 - 4 }, { small: true, title: 'Signal', curves: [{ label: '', x: jr.t, y: jr.series.eeg }], xRange: [2000, 3500], legend: false, xLabel: 'Time (ms)' }, T) + plot({ ...b, x: b.x + b.w / 2 + 4, w: b.w / 2 - 4 }, { small: true, title: 'Spectrum', curves: [{ label: '', x: psd.freq, y: psd.power, color: AM }], xRange: [0, 30], legend: false, xLabel: 'Frequency (Hz)' }, T)],
      'network-topology': ['EXP_NETWORK_TOPOLOGY', 'Rewire the network', 'Same number of links, different pattern: ring, small world, random.', (b) => [0, 0.15, 1].map((p, i) => net(Gr.wattsStrogatz(18, 4, p, new Rng(4)), 18, b.x + b.w * (i + 0.5) / 3, b.y + 72, 52) + text(b.x + b.w * (i + 0.5) / 3, b.y + 150, ['Ring', 'Small world', 'Random'][i], { size: 11.5, anchor: 'middle', fill: T.sub })).join('')],
      'digital-twin': ['EXP_DIGITAL_TWIN', 'Chain several models', 'The result of one level is the input of the next, from channel to rhythm.', (b) => ['Channel', 'Cell', 'Synapse', 'Network', 'Rhythm'].map((l, i) => box(b.x + i * (b.w / 5), b.y + 50, b.w / 5 - 14, 54, l, [RO, BL, PI, GR, AM][i], '', { size: 11 }) + (i < 4 ? arrow([[b.x + (i + 1) * (b.w / 5) - 13, b.y + 77], [b.x + (i + 1) * (b.w / 5) - 2, b.y + 77]]) : '')).join('')],
    };
    for (const [id, [, title, sub, body]] of Object.entries(types)) put(`cards/experiment-types/exp-${id}.svg`, figure({ w: 420, id: 'Method', title, subtitle: sub, bodyH: 170 }, (b) => (typeof body === 'function' ? body(b) : plot(b, body, T))));
  }

  if (on('benchmarks')) {
    const c = Gr.syntheticConnectome68(1), csv = (m, d) => `region,${c.labels.map((l) => l.replace(/,/g, ' ')).join(',')}\n${c.labels.map((l, i) => `${l},${Array.from({ length: 68 }, (_, j) => +m[i * 68 + j].toFixed(d)).join(',')}`).join('\n')}\n`;
    put('samples/benchmarks/dk68-synthetic-connectome-weights.csv', csv(c.weights, 4)); put('samples/benchmarks/dk68-synthetic-distances-mm.csv', csv(c.distances, 1));
    let s = 'delta_t_ms,delta_w_percent,regime,source\n'; for (let d = -80; d <= 80; d += 2) if (d) s += `${d},${(d > 0 ? 77.7 * Math.exp(-d / 16.8) : -27.3 * Math.exp(d / 33.7)).toFixed(3)},${d > 0 ? 'LTP' : 'LTD'},fitted curve\n`; put('samples/benchmarks/bi-poo-1998-stdp-curve.csv', s);
    const o = run(1, { solver: 'SOLVER-RK4', dtMs: 0.01, durationMs: 30, stimulus: { kind: 'step', amplitude: 10, startMs: 5, durationMs: 1 } }), at = (k, t) => { const i = Math.min(o.t.length - 1, Math.round(t / (o.t[1] - o.t[0]))); return o.series[k][i]; }; s = 'time_ms,V_mV,m_gate,h_gate,n_gate,I_ext_uA_cm2\n'; for (let i = 0; i <= 300; i++) { const t = i / 10; s += `${t.toFixed(2)},${at('V', t).toFixed(4)},${['m', 'h', 'n', 'I_ext'].map((k) => at(k, t).toFixed(k === 'I_ext' ? 2 : 5)).join(',')}\n`; } put('samples/benchmarks/hh-1952-ap-reference-trace.csv', s);
  }
  console.log('lab cards done');
});
