// Everything for the Learn page except the wall charts: quizzes, flashcards (JSON and Anki), lesson plans, problem sets with calculated answers, quick sheets, worksheets.
// Usage: node scripts/assets/gen-learn.mjs   (after `npm run data`; prints the worksheets to PDF as well)
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { readGlossary } from '../glossary.mjs';
import { METHODS } from './content-analytics.mjs';
import { MODELS as SAY } from './content-models.mjs';
import { ASSETS, ROOT, withKernels } from './kernels.mjs';
import { TRACKS, usePresets } from './learn/problems.mjs';
import { QUIZZES } from './learn/quizzes.mjs';
import { TOPICS, TWINS } from './learn/topics.mjs';
import { WORKSHEETS } from './learn/worksheets.mjs';
import { random } from './random.mjs';
import { esc, para, r, text, textWidth, wrap } from './svg.mjs';

const SITE = 'https://orls967.github.io/Cortexia/', index = JSON.parse(readFileSync(join(ROOT, 'public/data/index.json'), 'utf8')).entities, byId = new Map(index.map((e) => [e[0], e])), all = [...TOPICS, ...TWINS];
const save = (path, data) => { const f = join(ASSETS, path); mkdirSync(join(f, '..'), { recursive: true }); writeFileSync(f, typeof data === 'string' ? data : `${JSON.stringify(data, null, 1)}\n`); };
const need = (id) => { if (!byId.has(id)) throw new Error(`unknown entry ${id}`); return id; };

/* Quizzes: the answers are mixed so that every position is right equally often. */
const LEVELS = ['easy', 'easy', 'medium', 'medium', 'hard', 'hard']; let at = 0; const places = [];
{ const rand = random(12).u, pool = Array.from({ length: 90 }, (_, i) => i % 4); for (let i = 89; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; } places.push(...pool); }
for (const t of all) {
  const qs = QUIZZES[t.id]; if (qs?.length !== 6) throw new Error(`${t.id} needs 6 questions`);
  save(`quizzes/quiz-${t.id}.json`, { schemaVersion: '2.0.0', quizId: `QUIZ-${t.id.toUpperCase()}`, topicId: t.id, title: t.title, passingScore: 0.7, questions: qs.map(([stem, right, wrong, why, linked, refs], i) => {
    const place = places[at++], options = [...wrong]; options.splice(place, 0, right); if (new Set(options).size !== 4) throw new Error(stem);
    return { id: `Q-${t.id.toUpperCase()}-${i + 1}`, difficulty: LEVELS[i], stem, options, correctIndex: place, rationale: why, linkedEntities: linked.map(need), references: refs.map(need) };
  }) });
}

await withKernels(async (K) => {
  const M = (id) => K.MODELS.find((m) => m.id === id), preset = (id, p) => { const q = M(id).presets.find((x) => x.id === p); if (!q) throw new Error(`${id} has no preset ${p}`); return q; };

  /* Flashcards. A definition that gives away the name is not turned around. */
  const plainName = (n) => n.replace(/\s*\([^)]*\)/g, '').replace(/ — .*$/, '').trim(), leaks = (name, back) => plainName(name).toLowerCase().split(/[\s/&-]+/).filter((w) => w.length > 4).some((w) => back.toLowerCase().includes(w.slice(0, 6)));
  const entry = (id, i, ask, turn) => { const e = byId.get(need(id)), name = plainName(e[1]), back = e[4]; return turn && i % 2 && !leaks(e[1], back) ? { front: `${turn} ${back}`, back: name, entityId: id } : { front: ask(name), back, entityId: id }; };
  const ids = (re) => index.map((e) => e[0]).filter((id) => re.test(id)), spread = (list, n) => (list.length <= n ? list : Array.from({ length: n }, (_, i) => list[Math.floor((i * list.length) / n)]));
  const mech = (a, b) => ids(/^MECH-/).filter((id) => { const n = Number(id.slice(5)); return n >= a && n <= b; }), what = (n) => `What is this: ${n}?`;
  const glossary = readGlossary(ROOT);
  const EXTRA = {
    'mod-01': () => glossary.slice(0, 14).map((g) => ({ front: `What does “${g.term}” mean?`, back: g.text })),
    'mod-02': () => ['FRONTAL-LOBE', 'PARIETAL-LOBE', 'TEMPORAL-LOBE', 'OCCIPITAL-LOBE', 'INSULAR-LOBE', 'PRECENTRAL-GYRUS', 'POSTCENTRAL-GYRUS', 'HIPPOCAMPUS', 'AMYGDALA', 'THALAMUS', 'HYPOTHALAMUS', 'STRIATUM', 'SUBSTANTIA-NIGRA', 'CEREBELLUM', 'PONS', 'MEDULLA-OBLONGATA', 'FORNIX'].map((s, i) => entry(`ANAT-${s}`, i, (n) => `What is the ${n}?`, 'Which structure is this?')),
    'mod-03': () => ids(/^CELL-(?!COMP)/).filter((id) => !/L6|CA3|D2$/.test(id)).slice(0, 18).map((id, i) => entry(id, i, (n) => `How do you recognise this cell: ${n}?`, 'Which cell is this?')),
    'mod-04': () => [...spread(ids(/^MOL-CH-/), 7), ...spread(ids(/^MOL-REC-/), 5), ...ids(/^MOL-NT-/).slice(0, 6)].map((id, i) => entry(id, i, (n) => `What does it do: ${n}?`, 'Which molecule is this?')),
    'mod-05': () => mech(19, 36).map((id, i) => entry(id, i, what, 'Which process is this?')),
    'mod-06': () => spread(ids(/^CIRC-/), 17).map((id, i) => entry(id, i, (n) => `What does this circuit do: ${n}?`, 'Which circuit is this?')),
    'mod-07': () => [...mech(1, 14), ...mech(43, 46)].map((id, i) => entry(id, i, what, 'Which process is this?')),
    'mod-08': () => K.MODELS.slice(0, 17).map((m, i) => { const s = SAY[Number(m.id.slice(6))].say; return i % 2 && !leaks(m.name, s) ? { front: `Which model is this? ${s}`, back: m.name, entityId: m.id } : { front: `What is the idea of the model “${m.name}”?`, back: s, entityId: m.id }; }),
    'mod-09': () => ids(/^SYS-/).map((id, i) => entry(id, i, (n) => `What does it do: ${n}?`, 'Which system is this?')),
    'mod-10': () => [...ids(/^COG-/), 'SYS-REWARD', 'SYS-MEMORY-CONSOLIDATION', 'SYS-DEFAULT-MODE', 'MECH-037', 'MECH-050', 'MECH-052'].map((id, i) => entry(id, i, what, 'Which function or process is this?')),
    'mod-11': () => Object.entries(METHODS).filter(([n]) => ![2, 8, 14, 20, 21, 22, 25, 26].includes(Number(n))).map(([n, m]) => ({ front: `What does this method do: ${m.title}?`, back: `${m.say} It needs: ${m.needs}`, entityId: `ANALYTIC-${String(n).padStart(3, '0')}` })),
    'mod-12': () => glossary.filter((g) => /model|solver|seed|stiff|converg|connectiv|twin|provenance|synthetic|valid|parameter|state variable|epistemic|surrogate|determin|null|fixed point|bifurc/i.test(g.term)).slice(0, 14).map((g) => ({ front: `What does “${g.term}” mean?`, back: g.text })),
  };
  const twin = {}, short = (v) => (Math.abs(v) < 1e-9 ? 0 : +v.toPrecision(3));
  for (const [id, f] of [['twin-exp-040', 'excitability'], ['twin-exp-041', 'plasticity'], ['twin-exp-042', 'oscillations']]) twin[id] = Object.values(await K.load(`/src/kernels/twin/${f}.ts`)).find((x) => x?.stages && x.run);
  for (const t of all) {
    let cards;
    if (t.terms) cards = [...t.terms.map(([en, idn, meaning, artinya]) => ({ front: `What does “${en}” mean?`, back: meaning, hint: `Indonesian: ${idn}. ${artinya}` })), ...EXTRA[t.id]()];
    else {
      const d = twin[t.id], old = JSON.parse(readFileSync(join(ASSETS, `flashcards/json/deck-${t.id}.json`), 'utf8')).cards.map((c) => c.entityId).filter((id) => byId.has(id) && !id.startsWith('EXP-') && !id.startsWith('MODEL-')), rec = await d.run(Object.fromEntries(d.params.map((p) => [p.key, p.default])), 42);
      cards = [...d.stages.map((s) => ({ front: `Stage ${s.index}, “${s.title}”: what goes in and what comes out?`, back: `In: ${s.input}. Out: ${s.output}.` })), { front: 'What is the difference between a mechanistic and a conceptual link?', back: 'Mechanistic: the numbers of one stage feed the next model. Conceptual: a stated assumption translates between the stages.' },
        ...rec.comparisons.filter((c) => Math.abs(c.intervention - c.baseline) > 1e-6).slice(0, 6).map((c) => ({ front: `“${c.label}” with the given settings: does it rise or fall after the change?`, back: `It ${c.intervention >= c.baseline ? 'rises' : 'falls'} from ${short(c.baseline)} to ${short(c.intervention)}${c.unit ? ` ${c.unit}` : ''}.` })), ...[...new Set(old)].slice(0, 8).map((id) => entry(id, 0, what))];
    }
    cards = cards.map((c, i) => ({ cardId: `FC-${t.id.toUpperCase()}-${String(i + 1).padStart(2, '0')}`, front: c.front.replace(/\s+/g, ' '), back: c.back.replace(/\s+/g, ' ').replace(/([^.!?)])$/, '$1.'), ...(c.hint ? { hint: c.hint } : {}), ...(c.entityId ? { entityId: c.entityId } : {}) }));
    if (cards.length < 14 || cards.some((c) => c.back.length < 4)) throw new Error(`${t.id}: ${cards.length} cards`);
    save(`flashcards/json/deck-${t.id}.json`, { schemaVersion: '2.0.0', deckId: `DECK-${t.id.toUpperCase()}`, topicId: t.id, title: t.title, cards });
    save(`flashcards/anki-tsv/deck-${t.id}.tsv`, `#separator:tab\n#html:false\n#deck:Cortexia::${t.title}\n#tags column:4\n${cards.map((c) => [c.front, c.back, c.hint ?? '', `cortexia ${t.id}`].join('\t')).join('\n')}\n`);
  }

  /* Problem sets with calculated answers. */
  usePresets((id, p) => preset(id, p).params ?? {});
  const cache = new Map(), run = (id, o) => { const k = id + JSON.stringify(o); if (!cache.has(k)) { const out = M(id).run(typeof o === 'string' ? K.presetConfig(M(id), preset(id, o)) : K.configWith(M(id), o)); cache.set(k, out.metrics); } return cache.get(k); };
  for (const [track, s] of Object.entries(TRACKS)) for (const level of ['undergrad', 'graduate', 'research']) {
    save(`curriculum/problem-sets/pset-${track}-${level}.json`, { schemaVersion: '2.0.0', problemSetId: `PSET-${track.toUpperCase()}-${level.toUpperCase()}`, track, trackTitle: s.title, level, topicId: `mod-${String(s.topic).padStart(2, '0')}`, linkedModels: s.models.map(need), problems: s[level].map((p, i) => {
      const o = { number: i + 1, task: p.q, ...(p.m ? { modelId: p.m } : {}), ...(p.p ? { preset: preset(p.m, p.p).label } : {}) }; if (p.check) return { ...o, goodAnswer: p.check };
      const v = p.a(run); if (!Number.isFinite(v)) throw new Error(`${track} ${level} ${i + 1}: no answer`);
      return { ...o, answer: +v.toPrecision(4), unit: p.u, tolerance: +(p.abs ?? Math.max(Math.abs(v) * (p.tol ?? 2) / 100, p.tol === 0 ? 0 : 0.005 * Math.abs(v))).toPrecision(3), solution: p.how };
    }) });
  }
});

/* Lesson plans. */
const LINK = (t) => ({ worksheet: `worksheets/${t.sheet}.pdf`, quiz: `quizzes/quiz-${t.id}.json`, cards: `flashcards/json/deck-${t.id}.json`, chart: `posters/wall-charts/${t.chart}.svg`, problems: `curriculum/problem-sets/pset-${t.track}-undergrad.json` });
TOPICS.forEach((t, i) => save(`curriculum/syllabi/syllabus-${t.id}.json`, { schemaVersion: '2.0.0', topicId: t.id, week: i + 1, title: t.title, page: t.route, minutes: t.lesson.reduce((s, l) => s + l[2], 0), goals: t.goals, lesson: t.lesson.map(([activity, to, minutes]) => ({ activity, minutes, ...(to.startsWith('/') ? { page: to } : to ? { file: LINK(t)[to] } : {}) })),
  before: i ? `Topic ${i}: ${TOPICS[i - 1].title}` : 'No earlier knowledge is needed.', models: t.models.map(need), files: { quiz: LINK(t).quiz, flashcards: LINK(t).cards, anki: `flashcards/anki-tsv/deck-${t.id}.tsv`, quickSheet: `cheatsheets/bilingual/sheet-${t.id}-en-id.svg`, worksheet: LINK(t).worksheet, wallChart: LINK(t).chart, ...(t.track ? { problemSets: ['undergrad', 'graduate', 'research'].map((l) => `curriculum/problem-sets/pset-${t.track}-${l}.json`) } : {}) } }));

/* What the app needs before it opens a topic. */
writeFileSync(join(ROOT, 'src/data/learnTopics.ts'), `// Written by scripts/assets/gen-learn.mjs. Change scripts/assets/learn/topics.mjs and run the script again.
export interface LearnTopic { id: string; title: string; page: string; minutes: number; goal: string; worksheet: string; charts: string[]; tracks: string[] }
export const LEARN_TOPICS: LearnTopic[] = [
${[...TOPICS.map((t) => ({ id: t.id, title: t.title, page: t.route, minutes: t.lesson.reduce((a, l) => a + l[2], 0), goal: t.goals[0], worksheet: t.sheet, charts: [t.chart, t.chart2].filter(Boolean), tracks: [t.track, t.track2].filter(Boolean) })), ...TWINS.map((t) => ({ id: t.id, title: t.title, page: t.route, minutes: 45, goal: WORKSHEETS.find((w) => w.file === t.sheet).goal, worksheet: t.sheet, charts: [], tracks: [] }))].map((t) => `  ${JSON.stringify(t)},`).join('\n')}
];
`);

/* A4 pages: white for printing. */
const W = 794, H = 1123, INK = '#0f172a', BLUE = '#0369a1', page = (label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(label)}"><rect width="${W}" height="${H}" fill="#ffffff"/>${body}</svg>\n`;
const box = (x, y, w, h, fill = 'none', stroke = '#94a3b8') => `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" fill="${fill}" stroke="${stroke}"/>`, tx = (x, y, s, o = {}) => text(x, y, s, { fill: INK, ...o });
TOPICS.forEach((t, i) => {
  let s = tx(56, 74, `Topic ${i + 1} · Topik ${i + 1}`, { size: 13, weight: 600, fill: BLUE }) + tx(56, 106, t.title, { size: 26, weight: 700 }) + tx(56, 134, t.titleId, { size: 18, fill: '#475569' }), y = 176;
  s += tx(56, y, 'English', { size: 13, weight: 700, fill: BLUE }) + tx(417, y, 'Bahasa Indonesia', { size: 13, weight: 700, fill: BLUE }) + `<path d="M56 ${y + 10}H738" stroke="${INK}" stroke-width="1.5"/>`; y += 10;
  for (const [en, idn, a, b] of t.terms) {
    const h = 86; s += tx(56, y + 27, en, { size: 16, weight: 700 }) + para(56, y + 48, a, 325, { size: 13, fill: '#334155', lead: 18 }).svg + tx(417, y + 27, idn, { size: 16, weight: 700 }) + para(417, y + 48, b, 321, { size: 13, fill: '#334155', lead: 18 }).svg + `<path d="M56 ${y + h}H738" stroke="#cbd5e1"/>`;
    for (const [v, m] of [[a, 325], [b, 321]]) if (wrap(v, 13, m).length > 2) throw new Error(`too long: ${v}`); if (textWidth(idn, 16, false, true) > 325) throw new Error(idn); y += h;
  }
  y += 34; s += tx(56, y, 'You can … · Kamu bisa …', { size: 13, weight: 700, fill: BLUE }); y += 12; for (const g of t.goals) { s += box(56, y, 12, 12) + tx(78, y + 11, g, { size: 13 }); y += 24; }
  s += tx(56, 1078, `${SITE}${t.route.slice(1)}`, { size: 11, fill: '#475569' });
  if (y > 1060) throw new Error(`${t.id} sheet too long ${y}`);
  save(`cheatsheets/bilingual/sheet-${t.id}-en-id.svg`, page(`${t.title}: terms in English and Indonesian`, s));
});
for (const w of WORKSHEETS) {
  let y = 60, s = tx(56, y, `Worksheet ${w.n}`, { size: 13, weight: 600, fill: BLUE }) + tx(56, y + 32, w.title, { size: 25, weight: 700 }); y += 58; s += para(56, y, w.goal, 682, { size: 14, fill: '#334155' }).svg; y += 34;
  s += tx(56, y, 'Name', { size: 12 }) + `<path d="M96 ${y + 3}H430" stroke="${INK}"/>` + tx(450, y, 'Date', { size: 12 }) + `<path d="M486 ${y + 3}H738" stroke="${INK}"/>`; y += 24; s += tx(56, y, `Open: ${SITE}${w.route}`, { size: 12, fill: BLUE }); y += 34;
  s += tx(56, y, 'Do this', { size: 15, weight: 700 }); y += 22; w.steps.forEach((q, i) => { s += tx(56, y, `${i + 1}.`, { size: 13, weight: 700 }); const p = para(78, y, q, 660, { size: 13, fill: INK, lead: 18 }); s += p.svg; y = p.y + 6; }); y += 14;
  const n = w.cols.length, first = Math.min(190, Math.max(80, ...w.rows.map((q) => textWidth(q, 12.5) + 20))), cw = (682 - first) / (n - 1), X = (i) => 56 + (i ? first + (i - 1) * cw : 0), head = Math.max(...w.cols.map((c, i) => wrap(c, 12, (i ? cw : first) - 14, false, true).length)) * 16 + 14, rh = w.rows.length > 7 ? 30 : w.graph ? 28 : 36;
  s += box(56, y, 682, head, '#e0f2fe'); w.cols.forEach((c, i) => { s += para(X(i) + 7, y + 20, c, (i ? cw : first) - 14, { size: 12, weight: 700, fill: INK, lead: 16 }).svg; }); const top = y; y += head;
  for (const q of w.rows) { const L = wrap(q, 12.5, first - 12), h = Math.max(rh, L.length * 16 + 12); s += box(56, y, 682, h); L.forEach((l, i) => { s += tx(63, y + h / 2 + 4 + (i - (L.length - 1) / 2) * 16, l, { size: 12.5 }); }); y += h; } for (let i = 1; i < n; i++) s += `<path d="M${r(X(i))} ${r(top)}V${r(y)}" stroke="#94a3b8"/>`;
  y += 30; if (w.graph) { const gh = 210; let g = ''; for (let i = 0; i <= 20; i++) g += `M${r(110 + i * 31.4)} ${y}v${gh}`; for (let i = 0; i <= 10; i++) g += `M110 ${r(y + i * 21)}h628`; s += `<path d="${g}" stroke="#dbe4ee"/><path d="M424 ${y}v${gh}M110 ${y + gh / 2}h628" stroke="${INK}"/>` + tx(738, y + gh / 2 - 6, w.graph[0], { size: 12, anchor: 'end' }) + tx(430, y + 12, w.graph[1], { size: 12 }); y += gh + 30; }
  if (w.draw) { s += tx(56, y, w.draw, { size: 13, weight: 600 }) + box(56, y + 10, 682, 200); y += 244; }
  const room = Math.floor((1050 - y - w.ask.length * 26) / w.ask.length / 28); if (room < 2) throw new Error(`${w.file} is too long (${y})`);
  w.ask.forEach((q) => { const p = para(56, y, q, 682, { size: 13, weight: 600, fill: INK, lead: 18 }); s += p.svg; y = p.y + 12; for (let i = 0; i < Math.min(room, 5) - (p.lines > 1 ? 1 : 0); i++) { s += `<path d="M56 ${r(y)}H738" stroke="#94a3b8" stroke-dasharray="2 3"/>`; y += 28; } y += 4; });
  if (y > 1082) throw new Error(`${w.file} runs over the page (${y})`);
  save(`worksheets/${w.file}.svg`, page(`Worksheet ${w.n}: ${w.title}`, s));
}
const extra = readdirSync(join(ASSETS, 'worksheets')).filter((f) => !WORKSHEETS.some((w) => f.startsWith(w.file))); if (extra.length) throw new Error(`worksheets without content: ${extra}`);
execFileSync('node', [join(ROOT, 'scripts/assets/gen-worksheet-pdf.mjs'), '--all'], { stdio: 'inherit' });
console.log('learn files done');
process.exit(0);
