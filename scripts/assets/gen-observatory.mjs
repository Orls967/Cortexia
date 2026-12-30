// Pictures of the landing page and the Observatory: 12 research domains, 8 guided steps and 5 learner profiles.
// Texts come from the registry. Real curves come from the kernels; everything else is a schematic drawing.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, ROOT, withKernels } from './kernels.mjs';
import { esc, para, r, text } from './svg.mjs';
import { random } from './random.mjs';

const B = '#38bdf8', V = '#a78bfa', G = '#34d399', A = '#f59e0b', R = '#fb7185', C = '#22d3ee', L = '#64748b';
const put = (rel, s) => writeFileSync(join(ASSETS, 'illustrations', rel), s);
const line = (d, c = B, w = 2, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const shape = (d, c = B, a = 0.18, w = 1.8) => `<path d="${d}" fill="${c}" fill-opacity="${a}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const dot = (x, y, q = 4, c = B, a = 1) => `<circle cx="${r(x)}" cy="${r(y)}" r="${q}" fill="${c}" fill-opacity="${a}"/>`;
const ring = (x, y, q, c = B, w = 1.8, a = 0) => `<circle cx="${r(x)}" cy="${r(y)}" r="${q}" fill="${c}" fill-opacity="${a}" stroke="${c}" stroke-width="${w}"/>`;
const poly = (xs, ys) => xs.map((x, i) => `${i ? 'L' : 'M'}${r(x)} ${r(ys[i])}`).join('');
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const cap = (x, y, s, c = '#cbd5e1', size = 9.5) => text(x, y, s, { size, fill: c, anchor: 'middle' });
const brain = 'M24 92C14 58 40 28 82 28C124 28 148 54 144 86C142 104 126 110 110 108C96 122 50 120 40 106C32 104 26 100 24 92Z';
const neuron = (x, y, s = 1, c = B) => `<g transform="translate(${x} ${y}) scale(${s})">${line('M0 -10V-52M0 -52L-16 -70M0 -52L16 -70M0 -34L14 -48M0 -34L-14 -46M-8 8L-26 20M8 8L26 20M0 10V62', c, 2.4)}${shape('M0 -14L13 10H-13Z', c, 0.9)}</g>`;

/** Curves scaled into a box; y grows upwards. */
const curve = (x, y, b, c, w = 2) => { const k = Math.max(1, Math.floor(x.length / 260)), X = [], Y = []; for (let i = 0; i < x.length; i += k) { X.push(x[i]); Y.push(y[i]); } const x0 = X[0], x1 = X.at(-1), lo = b.lo ?? Math.min(...Y), hi = b.hi ?? Math.max(...Y); return line(poly(X.map((v) => b.x + ((v - x0) / (x1 - x0)) * b.w), Y.map((v) => b.y + b.h - ((v - lo) / (hi - lo || 1)) * b.h)), c, w); };

await withKernels(async (K) => {
  const model = (id) => K.MODELS.find((m) => m.id === id), hh = model('MODEL-001').run(K.defaultConfig(model('MODEL-001'))), fhn = model('MODEL-004').run(K.defaultConfig(model('MODEL-004')));
  const rnd = random(7).u, late = [...fhn.t.keys()].filter((i) => fhn.t[i] > 150 && i % 8 === 0);
  const spikes = (b, c) => curve(hh.t, hh.series.V, b, c, 1.8);

  /** Each drawing fills a 168 × 150 box. */
  const DOMAIN = {
    'DOM-DEV': [B, () => [[20, 6, 'tube'], [62, 12, 'vesicles'], [122, 24, 'brain']].map(([x], i) => i === 0 ? shape(`M${x - 6} 60q6 -10 12 0v30q-6 10 -12 0z`, V) : i === 1 ? shape(`M${x - 10} 44q10 -12 20 0q6 12 -2 20q8 10 0 22q2 14 -8 16q-10 -2 -8 -16q-8 -12 0 -22q-8 -8 -2 -20z`, C) : shape(`M${x - 34} 78q-4 -34 32 -38q42 0 42 34q0 18 -22 18l-2 18h-10l-2 -16q-34 2 -38 -16z`, B)).join('') + line('M32 74H42M37 69L42 74L37 79M80 74H88M83 69L88 74L83 79', L) + cap(20, 122, 'tube') + cap(62, 122, 'vesicles') + cap(126, 122, 'brain')],
    'DOM-NEUROGEN': [G, () => ring(28, 74, 15, G, 2, 0.25) + dot(28, 74, 6, G) + line('M46 74H58M53 69L58 74L53 79M98 74H110M105 69L110 74L105 79', L) + ring(78, 60, 11, C, 1.8, 0.25) + ring(78, 88, 11, C, 1.8, 0.25) + neuron(136, 76, 0.62, B) + cap(28, 122, 'stem cell') + cap(78, 122, 'precursors') + cap(136, 128, 'neuron')],
    'DOM-PLAST': [A, () => [[10, 0.7, 'before'], [96, 1.25, 'after']].map(([x, k, t]) => shape(`M${x} 24h60q0 34 -30 34q-30 0 -30 -34z`, B) + shape(`M${x + 30 - 24 * k} 110q0 -34 ${24 * k} -34q${24 * k} 0 ${24 * k} 34z`, A, 0.28) + range(k > 1 ? 6 : 3, (i) => `<rect x="${r(x + 30 - (k > 1 ? 19 : 10) + i * 7)}" y="72" width="4" height="8" rx="1" fill="${G}"/>`).join('') + dot(x + 22, 40, 4, C) + dot(x + 38, 40, 4, C) + cap(x + 30, 132, t)).join('')],
    'DOM-IMMUNO': [V, () => range(9, (i) => { const a = (i / 9) * 6.283 + 0.2, q = 38 + rnd() * 12; return line(`M${r(64 + 12 * Math.cos(a))} ${r(70 + 12 * Math.sin(a))}Q${r(64 + 28 * Math.cos(a + 0.3))} ${r(70 + 28 * Math.sin(a + 0.3))} ${r(64 + q * Math.cos(a))} ${r(70 + q * Math.sin(a))}`, V, 2.2); }).join('') + ring(64, 70, 14, V, 2, 0.4) + shape('M130 48l6 10l12 -2l-4 12l10 8l-12 4l0 12l-11 -5l-10 7l-1 -12l-12 -4l10 -8l-3 -12l11 2z', R, 0.3) + cap(64, 138, 'microglial cell') + cap(134, 112, 'debris')],
    'DOM-VASC': [R, () => shape('M4 54Q84 40 164 54V96Q84 110 4 96Z', R, 0.16) + range(7, (i) => `<ellipse cx="${20 + i * 22}" cy="${75 + (i % 2 ? 7 : -6)}" rx="7" ry="4.5" fill="${R}" fill-opacity=".85"/>`).join('') + range(5, (i) => shape(`M${10 + i * 32} ${44 - (i % 3) * 1.4}h24v7h-24z`, G, 0.5, 1)).join('') + line('M56 38L44 14M56 38L64 12M56 38L82 20', G, 2) + dot(56, 34, 7, G) + cap(118, 26, 'astrocyte endfeet') + cap(84, 128, 'capillary')],
    'DOM-CP': [V, () => line('M84 40V116M58 116H110', L, 2.4) + `<g transform="rotate(-9 84 44)">${line('M28 44H140', '#cbd5e1', 2.6)}${line('M28 44L14 82M28 44L42 82M140 44L126 82M140 44L154 82', L, 1.4)}${shape('M8 82h40q-4 14 -20 14t-20 -14z', B, 0.4)}${shape('M120 82h40q-4 14 -20 14t-20 -14z', R, 0.4)}</g>` + text(20, 128, 'E', { size: 15, weight: 700, fill: B }) + text(140, 100, 'I', { size: 15, weight: 700, fill: R }) + cap(84, 138, 'balance in a model')],
    'DOM-MOD': [A, () => shape(brain, B, 0.1) + line('M92 106Q98 82 74 62Q58 50 40 62M92 106Q104 74 98 46M92 106Q120 90 128 66M92 106Q86 86 58 84', A, 2) + dot(92, 107, 6, A) + [[40, 62], [98, 46], [128, 66], [58, 84]].map(([x, y]) => ring(x, y, 7, A, 1, 0.25)).join('') + cap(84, 138, 'brainstem to cortex')],
    'DOM-CIRC': [C, () => { const X = range(97, (i) => 14 + (i * 140) / 96); return `<rect x="${14 + 140 / 4}" y="22" width="35" height="92" fill="#1e293b"/><rect x="${14 + 105}" y="22" width="35" height="92" fill="#1e293b"/>` + line(poly(X, X.map((x) => 68 - 32 * Math.sin(((x - 14) / 70) * 6.283))), A, 2.4) + line(poly(X, X.map((x) => 68 - 32 * Math.sin(((x - 14) / 70) * 6.283 - 1.7))), C, 2.4) + cap(84, 132, 'two clock signals over 48 hours'); }],
    'DOM-COMP': [G, () => [[22, 8, 'mouse'], [66, 17, 'macaque'], [128, 32, 'human']].map(([x, q, t]) => `<g transform="translate(${x - q * 1.15} ${96 - q * 1.9}) scale(${q / 72})"><path d="${brain}" fill="${G}" fill-opacity=".2" stroke="${G}" stroke-width="${r(130 / q)}"/>${q > 15 ? line('M52 50Q70 64 60 90M92 40Q84 66 104 92M118 56Q112 72 126 90', G, 90 / q) : ''}</g>` + cap(x, 122, t)).join('')],
    'DOM-TECH': [B, () => shape('M4 78Q40 66 84 78T164 78V116H4Z', L, 0.15) + shape('M78 14h12v72l-6 14l-6 -14z', B, 0.25) + range(8, (i) => dot(84, 24 + i * 8.4, 2, A)).join('') + spikes({ x: 100, y: 26, w: 62, h: 34 }, G) + cap(84, 134, 'probe in tissue and its signal')],
    'DOM-LEARN': [A, () => { const p = range(7, (i) => [84 + 48 * Math.cos((i / 7) * 6.283 - 1.57), 70 + 48 * Math.sin((i / 7) * 6.283 - 1.57)]), on = new Set([0, 2, 3, 5]); return p.flatMap((a, i) => p.slice(i + 1).map((b, j) => line(`M${r(a[0])} ${r(a[1])}L${r(b[0])} ${r(b[1])}`, on.has(i) && on.has(i + j + 1) ? A : L, on.has(i) && on.has(i + j + 1) ? 3 : 0.8))).join('') + p.map(([x, y], i) => dot(x, y, 8, on.has(i) ? A : '#334155')).join('') + cap(84, 142, 'a stored pattern'); }],
    'DOM-THEORY': [V, () => { const xs = late.map((i) => fhn.series.v[i]), ys = late.map((i) => fhn.series.w[i]); const sx = (v) => 14 + ((v + 2.4) / 4.8) * 140, sy = (v) => 116 - ((v + 0.7) / 2.4) * 98; const n = range(60, (i) => -2.4 + (i * 4.8) / 59).map((v) => [v, v - v ** 3 / 3 + 0.5]).filter(([, w]) => w > -0.7 && w < 1.7); return line(poly(n.map((q) => sx(q[0])), n.map((q) => sy(q[1]))), L, 1.6, 'stroke-dasharray="5 4"') + line(poly(xs.map(sx), ys.map(sy)), V, 2.4) + cap(84, 134, 'limit cycle, FitzHugh–Nagumo'); }],
  };
  const { items } = JSON.parse(readFileSync(join(ROOT, 'registries/explanation-coverage/explanation-coverage.json'), 'utf8'));
  for (const [id, [c, draw]] of Object.entries(DOMAIN)) {
    const e = items.find((i) => i.id === id); if (!e) throw new Error(id);
    const t = para(18, 34, e.canonicalName, 264, { size: 15, weight: 600, fill: '#f1f5f9', lead: 20 }), d = para(18, t.y + 8, e.shortDefinition, 264, { size: 11.5, fill: '#cbd5e1', lead: 16 });
    if (d.y > 216) throw new Error(`${id}: text too long`);
    put(`domains/${id.toLowerCase()}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 240" width="480" height="240" role="img" aria-label="${esc(`${e.canonicalName}. ${e.shortDefinition}`)}"><rect width="480" height="240" rx="10" fill="#0a0e17"/><rect width="480" height="4" fill="${c}"/>${t.svg}${d.svg}${text(18, 224, `${id} · ${e.primaryScale}`, { size: 10, mono: true, fill: c })}<g transform="translate(298 44)">${draw()}</g></svg>\n`);
  }

  /** 160 × 90 pictures. The page prints the title, so they carry no text. */
  const STEP = {
    '01-overview': [B, range(9, (i) => ring(80, 45, 4 + i * 4.6, i % 3 === 0 ? B : i % 3 === 1 ? V : G, 1.3)).join('') + dot(80, 45, 2.5, A) + dot(80 + 22.4, 45, 2.5, B) + dot(80 - 36, 45 - 5, 2.5, G)],
    '02-brain': [B, `<g transform="translate(25 -10) scale(.68)">${shape(brain, B, 0.18, 2.6)}${line('M58 36Q66 60 48 84M96 32Q88 58 104 80M124 44Q112 62 128 82M30 78Q60 92 96 84', B, 2)}</g>` + shape('M88 62h12l-2 20h-7z', V)],
    '03-neuron': [C, `<g transform="rotate(90 80 45)">${neuron(80, 46, 0.86, C)}</g>`],
    '04-hodgkin-huxley': [A, line('M14 78H146M14 78V12', L, 1.2) + spikes({ x: 16, y: 14, w: 128, h: 60 }, A)],
    '05-synapse': [G, shape('M44 6h72q0 34 -36 34t-36 -34z', B) + range(4, (i) => ring(62 + i * 12, 20 + (i % 2) * 6, 4.5, C, 1.4, 0.3)).join('') + range(8, (i) => dot(58 + i * 6.4, 47 + (i % 3) * 3, 1.8, A)).join('') + shape('M40 88q0 -28 40 -28t40 28z', G) + range(4, (i) => `<rect x="${59 + i * 13}" y="57" width="6" height="10" rx="2" fill="${G}"/>`).join('')],
    '06-circuit-twin': [V, range(5, (i) => ring(20 + i * 30, 45, 9, [B, C, V, G, A][i], 1.8, 0.25) + (i < 4 ? line(`M${31 + i * 30} 45h7M${35 + i * 30} 42l3 3l-3 3`, L, 1.4) : '')).join('') + line('M20 58V70H140V58', L, 1.2, 'stroke-dasharray="4 3"')],
    '07-signals': [C, (() => { const X = range(140, (i) => 12 + i * 0.98); return line(poly(X, X.map((x, i) => 24 - 10 * Math.sin(i * 0.42) * Math.exp(-(((i - 70) / 40) ** 2)) - 2 * Math.sin(i * 1.7))), C, 1.8); })() + range(16, (i) => `<rect x="${14 + i * 8.4}" y="${r(82 - 32 * Math.exp(-(((i - 6) / 1.7) ** 2)) - 14 / (i + 1.4))}" width="6" height="${r(32 * Math.exp(-(((i - 6) / 1.7) ** 2)) + 14 / (i + 1.4))}" fill="${B}" fill-opacity=".75"/>`).join('')],
    '08-knowledge': [B, (() => { const p = [[80, 44, 8, A], [38, 24, 5, B], [30, 62, 5, G], [66, 74, 4, V], [112, 72, 5, C], [130, 36, 5, B], [98, 16, 4, V], [58, 14, 3, G], [146, 64, 3, G]]; return [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 7], [1, 2], [4, 8], [5, 8], [6, 7], [5, 6]].map(([a, b]) => line(`M${p[a][0]} ${p[a][1]}L${p[b][0]} ${p[b][1]}`, L, 1.2)).join('') + p.map(([x, y, q, c]) => dot(x, y, q, c)).join(''); })()],
  };
  const NAMES = ['Nine nested scales', 'The brain from the side', 'A neuron', 'Action potentials of the Hodgkin–Huxley model', 'A chemical synapse', 'Five linked model stages', 'A signal and its spectrum', 'A network of linked records'];
  Object.entries(STEP).forEach(([f, [c, s]], i) => put(`guided-path/step-${f}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" width="160" height="90" role="img" aria-label="${NAMES[i]}"><rect width="160" height="90" rx="8" fill="#0a0e17"/><rect width="160" height="3" fill="${c}"/>${s}</svg>\n`));

  const PERSONA = {
    'student-undergrad': [B, 'Student', line('M60 24L100 42L60 60L20 42Z', B, 3) + line('M38 51V70Q60 84 82 70V51M94 45V66', B, 3)],
    'self-learner': [C, 'Self-learner', line('M60 32Q44 22 24 26V72Q44 68 60 78Q76 68 96 72V26Q76 22 60 32ZM60 32V78', C, 3)],
    'comp-neuroscientist': [V, 'Modeller', line('M24 24V76H98', L, 2) + spikes({ x: 28, y: 28, w: 66, h: 42 }, V)],
    'eeg-biomedical': [A, 'Signal analyst', range(3, (k) => { const X = range(80, (i) => 22 + i); return line(poly(X, X.map((x, i) => 32 + k * 19 - 7 * Math.sin(i * [0.25, 0.55, 0.95][k]))), [A, G, B][k], 2.6); }).join('')],
    'course-instructor': [G, 'Teacher', line('M22 24H98V68H22ZM60 68V80M44 80H76', G, 3) + line('M32 56L46 42L58 50L86 34', A, 2.6)],
  };
  for (const [f, [c, t, s]] of Object.entries(PERSONA)) put(`journeys/persona-${f}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="${t}"><rect x="1" y="1" width="118" height="118" rx="16" fill="#0f172a" stroke="${c}" stroke-width="1.5"/>${s}${text(60, 104, t, { size: 12, weight: 600, fill: '#f1f5f9', anchor: 'middle' })}</svg>\n`);
});
// The five journeys keep their drawing; only the wording changes.
for (const f of readdirSync(join(ASSETS, 'illustrations/journeys')).filter((n) => n.startsWith('journey-'))) {
  const p = join(ASSETS, 'illustrations/journeys', f); let s = readFileSync(p, 'utf8');
  for (const [a, b] of [['End-to-end validated workflow mapped to USER_JOURNEYS.md', 'Five steps, each on its own page'], ['Zero-install browser execution · 100% client-side deterministic reproducibility', 'Runs in the browser. The same seed gives the same result.'], [/CORTEXIA STEP (\d)\/5/g, 'Step $1 of 5'], ['Verify VAL-* Oracle', 'Validate Model'], ['Zero-Phase filtfilt', 'Filter Signal'], ['Click CA1 (UCES)', 'Read About CA1'], ['Grade Bundle JSON', 'Collect Results'], ['Save .cortexia.json', 'Export the Run']]) s = s.replace(a, b);
  writeFileSync(p, s);
}
console.log('30 pictures');
