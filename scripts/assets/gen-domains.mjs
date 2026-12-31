// Posters of the 12 research fields: definition, structures and cells, models and sources, all from the registry.
// The registry gives every field the same two experiments and datasets, so these say nothing about a field and are left out.
// Usage: npm run data && node scripts/assets/gen-domains.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { boxes } from './boxes.mjs';
import { ASSETS, ROOT } from './kernels.mjs';
import { figure, text, wrap } from './svg.mjs';

const json = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
const entries = new Map(json('public/data/index.json').entities.map(([id, name, , , def]) => [id, { name, def }]));
const domains = []; (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (String(o.id).startsWith('DOM-') && o.relationships) domains.push(o); else Object.values(o).forEach(walk); } })(json('registries/explanation-coverage/explanation-coverage.json'));
if (domains.length !== 12) throw new Error(`${domains.length} fields`);
const { C, box, T } = boxes(), W = 1000, GAP = 20, CW = (W - 32 - 2 * GAP) / 3;
const KINDS = [['In the brain', /^(ANAT|CELL)-/, C.violet], ['Models to try', /^MODEL-/, C.blue], ['Sources', /^REF-/, C.amber]];
const STATUS = { ESTABLISHED: 'established knowledge', ACTIVE_RESEARCH: 'active research', THEORETICAL_MODEL: 'theory' };

for (const d of domains) {
  const file = join(ASSETS, `posters/domains/poster-${d.id.toLowerCase()}.svg`); if (!existsSync(file)) throw new Error(file);
  const cols = KINDS.map(([title, re, col]) => ({ title, col, items: d.relationships.filter((r) => re.test(r.targetId)).map((r) => {
    const e = entries.get(r.targetId); if (!e) throw new Error(`${d.id}: ${r.targetId} is not in the index`);
    const def = re.source.includes('REF') ? '' : e.def, h = 12 + 15 * wrap(e.name, 12, CW - 20, false, true).length + (def ? 13.5 * wrap(def, 10.5, CW - 20).length + 6 : 2);
    return { name: e.name, def, h };
  }) }));
  if (cols.reduce((s, c) => s + c.items.length, 0) !== d.relationships.length) throw new Error(`${d.id}: a link has no column`);
  const bodyH = 24 + Math.max(...cols.map((c) => c.items.reduce((s, i) => s + i.h + 10, 0)));
  writeFileSync(file, figure({ w: W, id: d.id, title: d.canonicalName, subtitle: `${d.shortDefinition} Scale ${d.primaryScale}, ${STATUS[d.epistemicStatus]}.`, bodyH, note: 'Links of this field in the Cortexia registry. Open the entry in the app for the full text.' }, (b) => cols.map((c, k) => {
    const x = b.x + k * ((b.w - 2 * GAP) / 3 + GAP); let y = b.y + 24;
    return text(x, b.y + 10, c.title, { size: 13, weight: 700, fill: T.text }) + c.items.map((i) => { const s = box(x, y, (b.w - 2 * GAP) / 3, i.h, i.name, i.def ? [i.def] : [], c.col); y += i.h + 10; return s; }).join('');
  }).join('')));
  console.log(d.id, bodyH);
}
