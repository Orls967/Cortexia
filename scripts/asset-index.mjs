// Turns public/assets/ plus the placement table into the runtime asset index used by the visual libraries and entity panels.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { PLACEMENTS, PLACEMENT_BY_DIR } from './asset-placements.mjs';

export function listAssetFiles(root) {
  const out = [];
  const walk = (dir) => {
    for (const e of readdirSync(join(root, dir), { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
      if (e.name === '.DS_Store') continue;
      const p = dir ? `${dir}/${e.name}` : e.name;
      if (e.isDirectory()) walk(p); else out.push(p);
    }
  };
  if (existsSync(root)) walk('');
  return out;
}

/** Finds the registry ID that a file name carries: mol_ch_nav1-1, cell-2d-purkinje, eq-001.sym, ref-abbott-1999.csl ... */
export function idResolver(ids) {
  const norm = ids.map((id) => [id.toLowerCase(), id]).sort((a, b) => b[0].length - a[0].length);
  return (path) => {
    const stem = path.split('/').pop().split('.')[0].toLowerCase().replace(/_/g, '-').replace('cell-2d-', 'cell-').replace(/^exp0/, 'exp-0');
    for (const [low, id] of norm) {
      const at = stem.indexOf(low);
      if (at < 0) continue;
      const before = at === 0 || stem[at - 1] === '-';
      const next = stem[at + low.length];
      if (before && (next === undefined || next === '-')) return id;
    }
    return null;
  };
}

export function buildAssetIndex(root, ids) {
  const files = listAssetFiles(root);
  const resolve = idResolver(ids);
  const byDir = new Map();
  const unplaced = [];
  for (const f of files) {
    const dir = f.slice(0, f.lastIndexOf('/'));
    if (!PLACEMENT_BY_DIR.has(dir)) { unplaced.push(f); continue; }
    if (!byDir.has(dir)) byDir.set(dir, []);
    byDir.get(dir).push(f);
  }
  const pages = {};
  const entities = {};
  const unresolved = [];
  for (const p of PLACEMENTS) {
    const list = byDir.get(p.dir) ?? [];
    for (const page of p.pages) {
      (pages[page] ??= []).push({
        dir: p.dir, group: p.group, title: p.title, ...(p.synthetic ? { synthetic: true } : {}),
        files: list.map((f) => [f.slice(p.dir.length + 1), resolve(f) ?? 0]),
      });
    }
    if (!p.slot) continue;
    for (const f of list) {
      const id = resolve(f);
      if (!id) { unresolved.push(f); continue; }
      (entities[id] ??= []).push([p.slot, f, p.synthetic ? 1 : 0]);
    }
  }
  const bytes = files.reduce((s, f) => s + statSync(join(root, f)).size, 0);
  return { files, pages, entities, unplaced, unresolved, bytes };
}

/** Text alternatives and names that ship with the library, keyed by registry ID. */
export function loadAltText(root) {
  const alt = {};
  const dir = join(root, 'accessibility');
  if (!existsSync(dir)) return alt;
  for (const f of readdirSync(dir).filter((n) => n.endsWith('.json'))) {
    for (const e of JSON.parse(readFileSync(join(dir, f), 'utf8')).entries ?? []) {
      const text = e.longDescription ?? e.clearSpeakSpoken ?? e.altText;
      if (typeof e.id === 'string' && text && !e.id.startsWith('{')) alt[e.id] = text;
    }
  }
  return alt;
}
