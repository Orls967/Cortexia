// Fails when a file in public/assets/ has no consumer, when an index entry points to a missing file, or when a page never shows its library.
// Run after `npm run data`. Used by CI and by tests/unit/assets.test.ts.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listAssetFiles } from './asset-index.mjs';
import { CODE_CONSUMERS, PLACEMENTS, PLACEMENT_BY_DIR } from './asset-placements.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sources = [];
const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(tsx?|css)$/.test(e.name)) sources.push(readFileSync(p, 'utf8')); } };
walk(join(root, 'src'));
const code = sources.join('\n');

export function auditAssets() {
  const problems = [];
  const files = listAssetFiles(join(root, 'public', 'assets'));
  const used = new Map();
  const mark = (f, by) => used.set(f, [...(used.get(f) ?? []), by]);
  const mounted = (page) => new RegExp(`<VisualLibrary[^>]*\\bpage="${page}"`, 's').test(code);

  for (const page of new Set(PLACEMENTS.flatMap((p) => p.pages))) {
    const file = join(root, 'public', 'data', 'assets', `page-${page}.json`);
    if (!existsSync(file)) { problems.push(`page-${page}.json is missing: run npm run data`); continue; }
    if (!mounted(page)) { problems.push(`no component renders <VisualLibrary page="${page}">`); continue; }
    for (const c of JSON.parse(readFileSync(file, 'utf8'))) for (const [name] of c.files) mark(`${c.dir}/${name}`, `page:${page}`);
  }
  for (const [dir, consumer] of Object.entries(CODE_CONSUMERS)) {
    const path = join(root, consumer);
    const text = existsSync(path) ? readFileSync(path, 'utf8') : '';
    if (!text.includes(`${dir}/`)) { problems.push(`${consumer} should load ${dir}/ but does not mention it`); continue; }
    for (const f of files.filter((x) => x.startsWith(`${dir}/`))) {
      // Fonts are listed one by one in CSS, so each file name must appear. A decoder folder is loaded as a whole.
      if (dir === 'fonts' && !text.includes(f.split('/').pop())) problems.push(`${consumer} does not use ${f}`);
      else mark(f, consumer);
    }
  }
  const known = new Set(files);
  for (const f of used.keys()) if (!known.has(f)) problems.push(`index points to a missing file: ${f}`);
  const orphans = files.filter((f) => !used.has(f));
  for (const f of orphans.slice(0, 20)) problems.push(`no consumer: ${f}`);
  const ghost = PLACEMENTS.filter((p) => !files.some((f) => f.slice(0, f.lastIndexOf('/')) === p.dir));
  for (const g of ghost) problems.push(`placement for an empty folder: ${g.dir}`);
  const unplaced = files.filter((f) => !PLACEMENT_BY_DIR.has(f.slice(0, f.lastIndexOf('/'))));
  return { total: files.length, used: files.length - orphans.length, orphans, unplaced, problems };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = auditAssets();
  console.log(`[audit-assets] ${r.used} of ${r.total} files have a consumer, ${r.orphans.length} do not.`);
  for (const p of r.problems) console.error(`  - ${p}`);
  process.exit(r.problems.length ? 1 : 0);
}
