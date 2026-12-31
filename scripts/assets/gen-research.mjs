// Research workspace files: starter bundles and notebooks computed by the kernels, validation records with measured values, and publication templates in real print sizes.
// Usage: node scripts/assets/gen-research.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, ROOT, withKernels } from './kernels.mjs';
import { esc, r } from './svg.mjs';

const put = (p, s) => writeFileSync(join(ASSETS, p), typeof s === 'string' ? s : `${JSON.stringify(s, null, 1)}\n`), DATE = '2026-12-31T00:00:00.000Z';
const n3 = (v) => (!Number.isFinite(v) ? '-' : Math.abs(v) >= 1e4 || (v !== 0 && Math.abs(v) < 1e-3) ? v.toExponential(2) : String(+v.toPrecision(4)));

await withKernels(async (K) => {
  const M = (id) => K.MODELS.find((m) => m.id === id);
  const record = (runId, id, preset, over = {}) => { const m = M(id), base = preset ? K.presetConfig(m, m.presets.find((p) => p.id === preset)) : K.defaultConfig(m), config = { ...base, ...over, params: { ...base.params, ...over.params }, stimulus: { ...base.stimulus, ...over.stimulus } }, o = m.run(config); if (o.status !== 'COMPLETED') throw new Error(`${runId}: ${o.status}`); return { runId, experimentType: 'SINGLE_RUN', modelId: m.id, modelName: m.name, modelVersion: m.version ?? '1.0.0', ...(preset ? { presetId: preset } : {}), config, metrics: Object.fromEntries(Object.entries(o.metrics).filter(([, v]) => Number.isFinite(v))), status: 'COMPLETED', elapsedMs: 0, createdAt: DATE, notes: [] }; };
  const table = (runs, cols) => `| Run | ${cols.map(([, l]) => l).join(' | ')} |\n|---|${cols.map(() => '---').join('|')}|\n${runs.map(([l, q]) => `| ${l} | ${cols.map(([k]) => (q.metrics[k] === undefined ? '-' : n3(q.metrics[k]))).join(' | ')} |`).join('\n')}`;
  const note = (id, title, links, runs, body) => ({ id, title, linkedRunIds: runs, linkedEntityIds: links, content: body.trim(), updatedAt: DATE });
  const bundle = (p, runs, notebooks) => put(p, { format: 'cortexia-research-bundle-v1', exportedAt: DATE, runs, notebooks });

  const hh = [['Control', record('RUN-HH-CONTROL', 'MODEL-001', 'step10')], ['Sodium channels blocked by 80 % (TTX)', record('RUN-HH-TTX', 'MODEL-001', 'step10', { params: { g_Na_max: 24 } })], ['Potassium channels blocked by 75 % (TEA)', record('RUN-HH-TEA', 'MODEL-001', 'step10', { params: { g_K_max: 9 } })]];
  const hhCols = [['spikeCount', 'Spikes'], ['firingRateHz', 'Rate (Hz)'], ['peakVoltageMv', 'Peak (mV)'], ['minVoltageMv', 'Lowest voltage (mV)']];
  bundle('samples/bundles/starter-hh-ttx-tea-pharmacology.cortexia.json', hh.map((q) => q[1]), [note('nb-starter-hh-ttx-tea-pharmacology', 'What happens when a channel is blocked?', ['MODEL-001', 'EXP-001', 'MOL-CH-NAV'], hh.map((q) => q[1].runId), `# What happens when a channel is blocked?\n\nThree runs of the same membrane with the same current (10 µA/cm²). Only one conductance changes.\n\n${table(hh, hhCols)}\n\n**Read it like this**\n\n- Without enough sodium channels the membrane cannot fire.\n- With few potassium channels the spikes are higher and follow each other faster, and the voltage falls less deeply after each one.\n\n**Try next:** press Reproduce on a run, change the block, and find the smallest sodium conductance that still gives a spike.`)]);

  const izh = ['RS', 'IB', 'CH', 'FS', 'LTS'].map((p) => [M('MODEL-009').presets.find((q) => q.id === p).name ?? M('MODEL-009').presets.find((q) => q.id === p).label, record(`RUN-IZH-${p}`, 'MODEL-009', p)]);
  const izhCols = [['spikeCount', 'Spikes'], ['firingRateHz', 'Rate (Hz)'], ['cvIsi', 'CV of intervals'], ['adaptationRatio', 'Last interval ÷ first interval']];
  bundle('samples/bundles/starter-izhikevich-5-firing-classes.cortexia.json', izh.map((q) => q[1]), [note('nb-starter-izhikevich-5-firing-classes', 'Five firing patterns from one model', ['MODEL-009', 'CELL-PYRAMIDAL-L5'], izh.map((q) => q[1].runId), `# Five firing patterns from one model\n\nThe model has two equations and four numbers (a, b, c, d). Each run uses the numbers of one cortical cell class.\n\n${table(izh, izhCols)}\n\n**Read it like this**\n\n- A higher *a* lets the cell recover faster, so it can fire faster.\n- A higher *c* resets the voltage closer to threshold, which gives bursts.\n- A last interval that is longer than the first means that the cell slows down.\n\n**Try next:** select two runs in Compare and look at their traces together.`)]);

  const br = ['AI', 'SR', 'SIfast', 'SIslow'].map((p) => [M('MODEL-021').presets.find((q) => q.id === p).name ?? M('MODEL-021').presets.find((q) => q.id === p).label, record(`RUN-BRUNEL-${p.toUpperCase()}`, 'MODEL-021', p)]);
  const brCols = [['meanRateEHz', 'Rate of E cells (Hz)'], ['cvIsi', 'CV of intervals'], ['synchronyChi', 'Synchrony χ'], ['populationPeakHz', 'Population rhythm (Hz)']];
  bundle('samples/bundles/starter-brunel-ei-phase-regimes.cortexia.json', br.map((q) => q[1]), [note('nb-starter-brunel-ei-phase-regimes', 'Four states of a balanced network', ['MODEL-021', 'REF-BRUNEL-2000'], br.map((q) => q[1].runId), `# Four states of a balanced network\n\nThe network is the same each time. Only the strength of inhibition (g) and the external input (η) change.\n\n${table(br, brCols)}\n\n**Read it like this**\n\n- CV near 1 means irregular firing, CV near 0 means clock-like firing.\n- χ near 0 means independent cells, χ near 1 means that all cells fire together.\n\n**Try next:** lower g in small steps from 5 to 3 and note where the irregular state ends.`)]);

  const cn = [['Intact', record('RUN-CONNECTOME-INTACT', 'MODEL-028', 'intact')], ['Hubs removed (15 %)', record('RUN-CONNECTOME-HUB', 'MODEL-028', 'hub')], ['Random regions removed (15 %)', record('RUN-CONNECTOME-RANDOM', 'MODEL-028', 'random')]];
  const cnCols = [['lesionedNodes', 'Regions removed'], ['lesionEfficiencyRatio', 'Efficiency compared with intact'], ['lesionLcc', 'Regions still connected (share)']];
  bundle('samples/bundles/starter-connectome-hub-lesion.cortexia.json', cn.map((q) => q[1]), [note('nb-starter-connectome-hub-lesion', 'Removing hubs or random regions', ['MODEL-028', 'DSET-017'], cn.map((q) => q[1].runId), `# Removing hubs or random regions\n\nA synthetic network of 68 regions. The same share of regions is removed in two ways.\n\n${table(cn, cnCols)}\n\n**Read it like this**\n\n- Efficiency says how short the paths between regions are.\n- Losing hubs hurts more than losing the same number of random regions.\n\nThe network is generated by Cortexia. It is not a brain scan and says nothing about a patient.\n\n**Try next:** use a scale-free graph, where hubs matter even more.`)]);

  const st = [['Before (+10 ms)', record('RUN-STDP-LTP', 'MODEL-024', 'ltp')], ['After (−10 ms)', record('RUN-STDP-LTD', 'MODEL-024', 'ltd')], ['Uncorrelated firing', record('RUN-STDP-POISSON', 'MODEL-024', 'poisson')]], bc = record('RUN-BCM', 'MODEL-023', 'bcm');
  const stCols = [['finalWeight', 'Final weight'], ['weightChangePct', 'Change (%)'], ['pairsDelivered', 'Spike pairs']];
  bundle('samples/bundles/starter-stdp-bcm-plasticity.cortexia.json', [...st.map((q) => q[1]), bc], [note('nb-starter-stdp-bcm-plasticity', 'Order of spikes decides: stronger or weaker', ['MODEL-024', 'MODEL-023', 'MOL-REC-NMDAR'], [...st.map((q) => q[1].runId), bc.runId], `# Order of spikes decides: stronger or weaker\n\nThe start weight is 0.5 in every run. "Before" means that the sending cell fires before the receiving cell.\n\n${table(st, stCols)}\n\nThe BCM run uses firing rates in place of spike times. Its threshold moves with activity, so the cell becomes selective for one pattern: the weights end at ${n3(bc.metrics.w1Final)} and ${n3(bc.metrics.w2Final)}.\n\n**Try next:** change the time difference to 40 ms. How much of the effect is left?`)]);

  const ku = [['Weak coupling', record('RUN-KURAMOTO-LOW', 'MODEL-027', 'incoh')], ['Strong coupling', record('RUN-KURAMOTO-HIGH', 'MODEL-027', 'sync')]], jr = record('RUN-JANSEN-RIT', 'MODEL-018', 'alpha');
  bundle('samples/bundles/starter-digital-twin-exp040-042.cortexia.json', [br[0][1], st[0][1], jr, ...ku.map((q) => q[1])], [note('nb-starter-digital-twin-exp040-042', 'The parts behind the Digital Twin', ['EXP-040', 'EXP-041', 'EXP-042', 'MODEL-021', 'MODEL-024', 'MODEL-018', 'MODEL-027'], ['RUN-BRUNEL-AI', 'RUN-STDP-LTP', 'RUN-JANSEN-RIT', 'RUN-KURAMOTO-LOW', 'RUN-KURAMOTO-HIGH'], `# The parts behind the Digital Twin\n\nThe three Digital Twin experiments join several models. These runs show the parts alone.\n\n| Part | Model | Result |\n|---|---|---|\n| Network of spiking cells | MODEL-021 | ${n3(br[0][1].metrics.meanRateEHz)} Hz, CV ${n3(br[0][1].metrics.cvIsi)} |\n| Learning at one synapse | MODEL-024 | weight 0.5 → ${n3(st[0][1].metrics.finalWeight)} |\n| Rhythm of one cortical area | MODEL-018 | ${n3(jr.metrics.peakFrequencyHz)} Hz |\n| Rhythms of many areas, weak coupling | MODEL-027 | order ${n3(ku[0][1].metrics.orderParameterMean)} |\n| Rhythms of many areas, strong coupling | MODEL-027 | order ${n3(ku[1][1].metrics.orderParameterMean)} |\n\nOpen the full experiments on the Digital Twin page. The twin is a teaching model, not the brain of a real person.`)]);

  /* notebooks: a question, steps, and the values to expect */
  const nb = (file, title, links, body) => bundle(`samples/notebooks/${file}.json`, [], [note(file, title, links, [], body)]);
  nb('nb-01-hodgkin-huxley-pharmacology', 'Worksheet: blocking ion channels', ['MODEL-001', 'EXP-001', 'EXP-003'], `# Worksheet: blocking ion channels\n\n**Question.** Which channel starts the spike and which one ends it?\n\n1. Open \`/lab/MODEL-001\` and run the preset "Repetitive firing".\n2. Set g_Na to 24 (80 % block) and run again.\n3. Set g_Na back to 120 and g_K to 9 (75 % block).\n4. Fill in the empty columns.\n\n| Run | Spikes | Peak (mV) | My explanation |\n|---|---|---|---|\n| Control | | | |\n| Sodium block | | | |\n| Potassium block | | | |\n\n**Values to expect**\n\n${table(hh, hhCols)}`);
  nb('nb-02-izhikevich-firing-zoo', 'Worksheet: name the firing pattern', ['MODEL-009'], `# Worksheet: name the firing pattern\n\n**Question.** Can you tell the cell class from its spikes?\n\n1. Open \`/lab/MODEL-009\` and choose a preset without looking at its name.\n2. Write down the number of spikes and the shape of the intervals.\n3. Compare with the table.\n\n${table(izh, izhCols)}\n\n**Think further:** which of the four numbers would you change to turn a regular cell into a bursting cell?`);
  const win = [5, 10, 20, 40].map((d) => [`+${d} ms`, record(`X${d}`, 'MODEL-024', 'ltp', { params: { delta_t: d } })]), wd = [5, 10, 20, 40].map((d) => [`−${d} ms`, record(`Y${d}`, 'MODEL-024', 'ltd', { params: { delta_t: -d } })]);
  nb('nb-03-stdp-learning-window', 'Worksheet: measure the learning window', ['MODEL-024', 'REF-BI-POO-1998'], `# Worksheet: measure the learning window\n\n**Question.** How long does the synapse remember a spike?\n\n1. Open \`/lab/MODEL-024\`.\n2. Change delta_t and write down the weight change after 60 pairs.\n3. Draw the change against the time difference.\n\n**Values to expect (start weight 0.5)**\n\n${table([...wd.slice().reverse(), ...win], stCols)}\n\n**Think further:** the time constants are 16.8 ms and 33.7 ms. Which side of the curve is wider? The weight cannot go below 0, so the strongest weakening is cut off.`);
  const gs = [3, 4, 4.5, 5, 6].map((g) => [`g = ${g}`, record(`G${g}`, 'MODEL-021', 'AI', { params: { g_Brunel: g } })]);
  nb('nb-04-brunel-ei-phase-diagram', 'Worksheet: find the balanced state', ['MODEL-021', 'REF-BRUNEL-2000'], `# Worksheet: find the balanced state\n\n**Question.** How strong must inhibition be to keep a network irregular?\n\n1. Open \`/lab/MODEL-021\` with the preset "Asynchronous irregular".\n2. Change only g_Brunel.\n3. Write down the rate, the CV and the synchrony.\n\n**Values to expect (η = 2)**\n\n${table(gs, brCols)}\n\nThere are four times more excitatory cells than inhibitory cells. The balance therefore tips near g = 4.`);
  const jl = record('JL', 'MODEL-018', 'low');
  nb('nb-05-eeg-spectral-wavelet-lab', 'Worksheet: rhythm in an EEG signal', ['MODEL-018', 'ANALYTIC-004', 'ANALYTIC-006', 'DSET-015'], `# Worksheet: rhythm in an EEG signal\n\n**Question.** At which frequency does the signal repeat?\n\n1. Open \`/analytics/import\` and choose an EEG example.\n2. Look at the power spectrum and find the highest peak.\n3. Compare the peak with eyes open and eyes closed.\n4. Run \`/lab/MODEL-018\` and look for the same peak in the simulated EEG.\n\n| Signal | Peak (Hz) | Band |\n|---|---|---|\n| Example, eyes closed | | |\n| Example, eyes open | | |\n| Model, C = 135 | ${n3(jr.metrics.peakFrequencyHz)} | alpha |\n\nThe share of power between 8 and 12 Hz is ${n3(jr.metrics.alphaBandFraction)} with C = 135 and ${n3(jl.metrics.alphaBandFraction)} with C = 68.`);
  nb('nb-06-digital-twin-ablation-study', 'Worksheet: what is lost without hubs?', ['MODEL-028', 'EXP-042'], `# Worksheet: what is lost without hubs?\n\n**Question.** Is it worse to lose the best-connected regions?\n\n1. Open \`/lab/MODEL-028\` and run the presets "Intact", "Targeted hub lesion" and "Random lesion".\n2. Write down the efficiency compared with the intact network.\n3. Repeat the random lesion with another seed. Does the answer change?\n\n**Values to expect**\n\n${table(cn, cnCols)}\n\nThe network is synthetic. The result explains an idea and is not a medical statement.`);

  /* validation records: the tolerance of the registry and the values that the kernels reach */
  const { VALIDATION_CASES, runValidation } = await K.load('/src/kernels/validation/cases.ts'), reg = JSON.parse(readFileSync(join(ROOT, 'public/data/reg/validationCases.json'), 'utf8')), vc = Array.isArray(reg) ? reg : Object.values(reg)[0];
  for (const c of VALIDATION_CASES) { const m = vc.find((q) => q.id === c.id), x = runValidation(c.id); if (!x.passed) throw new Error(`${c.id} fails`); put(`validation/specs/${c.id.toLowerCase()}.spec.json`, { schemaVersion: '1.1.0', validationCaseId: c.id, title: c.title, modelIds: c.modelIds, level: m.validationLevel, condition: m.referenceCondition, expected: m.expectedBehavior, tolerance: m.quantitativeTolerance, referenceId: m.referenceId, checks: x.checks.map(({ label, measured, criterion, passed }) => ({ label, criterion, measured, passed })), ...(x.discrepancy ? { discrepancy: x.discrepancy } : {}) }); }
});

/* ---- publication templates. {{NAMES}} and data-slot groups are filled by the app; the files can also be edited by hand. ---- */
const MM = 72 / 25.4, FONT = "Helvetica, Arial, 'Liberation Sans', sans-serif";
const t = (x, y, s, size, o = {}) => `<text x="${r(x)}" y="${r(y)}" font-family="${FONT}" font-size="${size}" fill="${o.fill ?? '#111827'}"${o.w ? ` font-weight="${o.w}"` : ''}${o.a ? ` text-anchor="${o.a}"` : ''}>${esc(s)}</text>`;
/** A box that the app fills with a plot, a table or a paragraph. The hint stays when it is not filled. */
const slot = (name, x, y, w, h, hint, size, c) => `<g data-slot="${name}" data-box="${[x, y, w, h].map(r).join(' ')}" data-size="${size}"><rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" fill="none" stroke="${c.line}" stroke-width="${r(size / 14)}" stroke-dasharray="${r(size / 2)} ${r(size / 3)}"/>${t(x + w / 2, y + h / 2, hint, size, { a: 'middle', fill: c.sub })}</g>`;
const INK = { bg: '#ffffff', ink: '#111827', sub: '#4b5563', line: '#9ca3af', head: '#0f4c75' }, NIGHT = { bg: '#0a0e17', ink: '#f1f5f9', sub: '#cbd5e1', line: '#475569', head: '#38bdf8' };
const doc = (wmm, hmm, c, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${wmm}mm" height="${hmm}mm" viewBox="0 0 ${r(wmm * MM)} ${r(hmm * MM)}" role="img" aria-label="${esc(label)}"><title>${esc(label)}</title><rect width="100%" height="100%" fill="${c.bg}"/>${body}</svg>\n`;
/** Journal figure: panels are [letter, x, y, w, h, slot, hint] in fractions of the page. */
const fig = (file, name, wmm, hmm, panels, size = 7, big = 8, upper = false) => { const W = wmm * MM, H = hmm * MM, p = 8; put(`templates/publication/${file}.svg`, doc(wmm, hmm, INK, `${name}, ${wmm} mm wide`, panels.map(([l, x, y, w, h, s, hint]) => t(x * W + p / 2, y * H + p / 2 + big, upper ? l.toUpperCase() : l, big, { w: 700 }) + slot(s, x * W + p / 2 + 14, y * H + p, w * W - p - 16, h * H - p * 1.5, hint, size, INK)).join(''))); };
fig('fig-nature-1col-89mm', 'Single-column figure', 89, 110, [['a', 0, 0, 1, 0.36, 'plot-1', 'Voltage or activity over time'], ['b', 0, 0.36, 1, 0.34, 'plot-2', 'A second variable'], ['c', 0, 0.7, 1, 0.3, 'results', 'Table of results']]);
fig('fig-nature-2col-183mm', 'Double-column figure', 183, 120, [['a', 0, 0, 0.62, 0.5, 'plot-1', 'Voltage or activity over time'], ['b', 0.62, 0, 0.38, 0.5, 'setup', 'Model and settings'], ['c', 0, 0.5, 0.62, 0.5, 'plot-2', 'A second variable'], ['d', 0.62, 0.5, 0.38, 0.5, 'results', 'Table of results']]);
fig('fig-ieee-2col-trans', 'IEEE two-column figure', 181.9, 80, [['(a)', 0, 0, 0.5, 1, 'plot-1', 'Activity over time'], ['(b)', 0.5, 0, 0.5, 1, 'plot-2', 'A second variable']], 8, 8);
fig('fig-jneurosci-ephys-panel', 'Recording figure', 176, 150, [['a', 0, 0, 1, 0.4, 'plot-1', 'Voltage trace'], ['b', 0, 0.4, 1, 0.3, 'plot-2', 'Second trace, on the same time axis'], ['c', 0, 0.7, 0.5, 0.3, 'setup', 'Settings'], ['d', 0.5, 0.7, 0.5, 0.3, 'results', 'Table of results']], 7, 10, true);
fig('fig-elife-plos-fullpage', 'Full-page figure', 190.5, 222.2, [['a', 0, 0, 1, 0.3, 'plot-1', 'Activity over time'], ['b', 0, 0.3, 0.5, 0.3, 'plot-2', 'A second variable'], ['c', 0.5, 0.3, 0.5, 0.3, 'plot-3', 'A third variable'], ['d', 0, 0.6, 0.5, 0.4, 'setup', 'Model and settings'], ['e', 0.5, 0.6, 0.5, 0.4, 'results', 'Table of results']], 8, 11, true);
fig('fig-neuroimage-multimodal', 'Brain map with time series', 190, 130, [['a', 0, 0, 0.4, 0.6, 'image', 'Your brain map'], ['b', 0.4, 0, 0.6, 0.3, 'plot-1', 'Activity over time'], ['c', 0.4, 0.3, 0.6, 0.3, 'plot-2', 'A second variable'], ['d', 0, 0.6, 0.5, 0.4, 'setup', 'Model and settings'], ['e', 0.5, 0.6, 0.5, 0.4, 'results', 'Table of results']], 7, 10, true);
/** Poster: title band, then columns of sections. */
const poster = (file, name, wmm, hmm, cols, c) => {
  const W = wmm * MM, H = hmm * MM, m = 72, k = Math.sqrt((W * H) / 8e6), S = { title: Math.round(88 * k), head: Math.round(46 * k), body: Math.round(29 * k) }, band = S.title * 3.1, cw = (W - m * (cols.length + 1)) / cols.length; let s = `<rect width="${r(W)}" height="${r(band)}" fill="${c === INK ? c.head : '#0f172a'}"/>${t(m, band * 0.48, '{{TITLE}}', S.title, { w: 700, fill: '#ffffff' })}${t(m, band * 0.8, '{{AUTHOR}}  |  {{DATE}}', S.body * 1.3, { fill: '#e2e8f0' })}`;
  cols.forEach((list, i) => { const x = m + i * (cw + m); let y = band + m; const free = H - band - m * 2 - S.body * 2, tot = list.reduce((a, q) => a + q[3], 0); for (const [h, sl, hint, f] of list) { const hh = (free * f) / tot; s += t(x, y + S.head, h, S.head, { w: 700, fill: c.head }) + slot(sl, x, y + S.head * 1.6, cw, hh - S.head * 1.6 - m * 0.7, hint, S.body, c); y += hh; } });
  put(`templates/publication/${file}.svg`, doc(wmm, hmm, c, name, s + t(m, H - m * 0.6, 'Simulated with Cortexia, {{LINK}}. For teaching and research, not for medical use.', S.body * 0.8, { fill: c.sub })));
};
const Q = ['Question', 'text-question', 'What do you want to know?', 1], MO = ['Model and settings', 'setup', 'Model, solver, time step, parameters', 2.2], P1 = ['Result', 'plot-1', 'Activity over time', 2], P2 = ['More detail', 'plot-2', 'A second variable', 1.6], RT = ['Numbers', 'results', 'Table of results', 1.6], CO = ['What we learned', 'text-conclusion', 'Two or three short sentences', 1.2], LI = ['Limits', 'text-limits', 'What the model leaves out', 1];
for (const [th, c] of [['dark', NIGHT], ['light', INK]]) {
  poster(`poster-48x36in-${th}`, `Poster 48 × 36 inches, ${th}`, 1219.2, 914.4, [[Q, MO], [P1, P2], [RT, CO, LI]], c); poster(`poster-a0-landscape-${th}`, `Poster A0 landscape, ${th}`, 1189, 841, [[Q, MO], [P1, P2], [RT, CO, LI]], c); poster(`poster-a0-portrait-${th}`, `Poster A0 portrait, ${th}`, 841, 1189, [[Q, P1, P2], [MO, RT, CO, LI]], c);
}
const FM = ['# {{TITLE}}', '**{{AUTHOR}}**, {{DATE}}'], SECT = (code) => `## Question

Write one sentence: what did you want to find out?

## Model and settings

{{SETUP}}

## Results

{{RESULTS}}
${code}
## What the numbers mean

Explain the result in your own words. Mention the units.

## Limits

{{NOTES}}

- The model is a simplification. Name one thing that it leaves out.
- The result is for teaching and research, not for medical use.

## Repeat this run

Open {{LINK}} and enter the settings above. The same seed gives the same numbers.

## Reference

{{REFERENCE}}
`;
put('templates/publication/report-markdown-template.md', `${FM.join('\n\n')}\n\n${SECT('')}`);
put('templates/publication/report-lab-template.qmd', `---\ntitle: "{{TITLE}}"\nauthor: "{{AUTHOR}}"\ndate: "{{DATE}}"\nformat:\n  html:\n    embed-resources: true\n  pdf: default\njupyter: python3\n---\n\n${SECT('\n```{python}\n#| label: fig-run\n#| fig-cap: "The run, from the CSV file that the Lab exports."\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\nrun = pd.read_csv("run.csv", comment="#")  # file from the Lab: Export, CSV\ntime = run.columns[0]\nrun.plot(x=time, subplots=True, figsize=(7, 1.6 * (len(run.columns) - 1)), legend=True)\nplt.xlabel(time)\nplt.tight_layout()\n```\n')}`);
put('templates/publication/report-lab-template.Rmd', `---\ntitle: "{{TITLE}}"\nauthor: "{{AUTHOR}}"\ndate: "{{DATE}}"\noutput: html_document\n---\n\n${SECT('\n```{r run, fig.cap="The run, from the CSV file that the Lab exports.", fig.height=6}\nrun <- read.csv("run.csv", comment.char = "#", check.names = FALSE)  # file from the Lab: Export, CSV\nper <- length(run) - 1\npar(mfrow = c(per, 1), mar = c(4, 4, 1, 1))\nfor (name in names(run)[-1]) plot(run[[1]], run[[name]], type = "l", xlab = names(run)[1], ylab = name)\n```\n')}`);
put('templates/publication/report-ieee-template.tex', String.raw`\documentclass[conference]{IEEEtran}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{amsmath,graphicx,booktabs,hyperref}
\title{{{TITLE}}}
\author{\IEEEauthorblockN{{{AUTHOR}}}}
\begin{document}
\maketitle
\begin{abstract}
State the question, the model, the main number and what it means. Use at most 150 words.
\end{abstract}

\section{Introduction}
What did you want to find out, and why?

\section{Methods}
The simulation was run with Cortexia (\url{{{LINK}}}).
{{SETUP}}

\section{Results}
{{RESULTS}}
% \begin{figure}[t]\centering\includegraphics[width=\columnwidth]{figure.pdf}\caption{Activity over time.}\end{figure}

\section{Discussion}
{{NOTES}}
Name one thing that the model leaves out. The result is for teaching and research, not for medical use.

\begin{thebibliography}{1}
\bibitem{model} {{REFERENCE}}
\end{thebibliography}
\end{document}
`);
put('templates/publication/slides-beamer-cortexia.tex', String.raw`\documentclass[aspectratio=169]{beamer}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{booktabs,graphicx}
\usetheme{default}
\definecolor{ink}{HTML}{0F4C75}
\setbeamercolor{structure}{fg=ink}
\setbeamertemplate{navigation symbols}{}
\setbeamertemplate{footline}[frame number]
\title{{{TITLE}}}
\author{{{AUTHOR}}}
\date{{{DATE}}}
\begin{document}
\frame{\titlepage}
\begin{frame}{Question}
  What did you want to find out? Write one sentence.
\end{frame}
\begin{frame}{Model and settings}
  \footnotesize
  {{SETUP}}
\end{frame}
\begin{frame}{Result}
  \footnotesize
  {{RESULTS}}
  % \includegraphics[width=\textwidth]{figure.pdf}
\end{frame}
\begin{frame}{What it means}
  \begin{itemize}
    \item The main number, in words.
    \item What the model leaves out.
    \item What you would try next.
  \end{itemize}
\end{frame}
\begin{frame}{Source}
  {{REFERENCE}}\\[1em]
  Simulated with Cortexia. For teaching and research, not for medical use.
\end{frame}
\end{document}
`);
put('templates/publication/slides-marp-reveal-deck.md', `---\nmarp: true\npaginate: true\nbackgroundColor: "#0a0e17"\ncolor: "#f1f5f9"\nstyle: |\n  h1, h2 { color: #38bdf8; }\n  table { font-size: 0.7em; background: transparent; }\n  th, td { background: #0f172a; border-color: #334155; }\n---\n\n# {{TITLE}}\n\n{{AUTHOR}}, {{DATE}}\n\n---\n\n## Question\n\nWhat did you want to find out? Write one sentence.\n\n---\n\n## Model and settings\n\n{{SETUP}}\n\n---\n\n## Result\n\n{{RESULTS}}\n\n---\n\n## What it means\n\n- The main number, in words.\n- What the model leaves out.\n- What you would try next.\n\n---\n\n## Source\n\n{{REFERENCE}}\n\nSimulated with Cortexia, {{LINK}}. For teaching and research, not for medical use.\n`);
put('templates/publication/slides-cortexia-theme.css', `:root { color-scheme: dark; }\n* { box-sizing: border-box; }\nhtml { scroll-snap-type: y mandatory; }\nbody { margin: 0; font: 26px/1.5 Inter, system-ui, sans-serif; background: #0a0e17; color: #f1f5f9; }\n.slide { min-height: 100vh; padding: 6vh 8vw; display: flex; flex-direction: column; justify-content: center; scroll-snap-align: start; border-bottom: 1px solid #1e293b; }\nh1 { font-size: 2.2em; line-height: 1.15; margin: 0 0 0.4em; color: #38bdf8; }\nh2 { font-size: 1.5em; margin: 0 0 0.6em; color: #38bdf8; }\ntable { border-collapse: collapse; font-size: 0.75em; }\nth, td { text-align: left; padding: 0.35em 0.9em; border-bottom: 1px solid #334155; }\nth { color: #94a3b8; font-weight: 600; }\nfigure { margin: 0; } figure svg { width: 100%; height: auto; max-height: 60vh; }\n.small { font-size: 0.7em; color: #cbd5e1; }\n@media print { .slide { min-height: 0; height: 100vh; break-after: page; } @page { size: 1280px 720px; margin: 0; } }\n`);
put('templates/publication/slides-standalone-lecture.html', `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>{{TITLE}}</title>\n<link rel="stylesheet" href="slides-cortexia-theme.css">\n</head>\n<body>\n<section class="slide"><h1>{{TITLE}}</h1><p>{{AUTHOR}}, {{DATE}}</p></section>\n<section class="slide"><h2>Question</h2><p>What did you want to find out? Write one sentence.</p></section>\n<section class="slide"><h2>Model and settings</h2>{{SETUP}}</section>\n<section class="slide"><h2>Result</h2>{{RESULTS}}<figure>{{FIGURE}}</figure></section>\n<section class="slide"><h2>What it means</h2><ul><li>The main number, in words.</li><li>What the model leaves out.</li><li>What you would try next.</li></ul></section>\n<section class="slide"><h2>Source</h2><p>{{REFERENCE}}</p><p class="small">Simulated with Cortexia, {{LINK}}. For teaching and research, not for medical use.</p></section>\n<script>\naddEventListener('keydown', (e) => { const d = { ArrowRight: 1, PageDown: 1, ' ': 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const s = [...document.querySelectorAll('.slide')], i = s.findIndex((x) => x.getBoundingClientRect().top > -innerHeight / 2); s[Math.max(0, Math.min(s.length - 1, i + d))].scrollIntoView(); });\n</script>\n</body>\n</html>\n`);
console.log('research files done');
