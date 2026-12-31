// Draws a neuron from its SWC file as SVG.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS } from './kernels.mjs';
import { r } from './svg.mjs';

export const CELL_COLORS = { 1: '#f59e0b', 2: '#06b6d4', 3: '#a855f7', 4: '#f43f5e', 5: '#34d399' };
/** Colors for white paper. */
export const CELL_COLORS_PRINT = { 1: '#b45309', 2: '#0e7490', 3: '#7e22ce', 4: '#be123c', 5: '#047857' };
export const swc = (slug) => readFileSync(join(ASSETS, `models/swc/cell-${slug.toLowerCase()}.swc`), 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.trim().split(/\s+/).map(Number));
/** Tree seen from the front (or from above for the flat ganglion cell), fitted into w x h. */
export function drawing(rows, slug, x, y, w, h, thick = 1, COL = CELL_COLORS, scale = 0) {
  const top = slug === 'RETINAL-GANGLION', f = (q) => (top ? [q[2], q[4], q[3]] : [q[2], -q[3], q[4]]), by = new Map(rows.map((q) => [q[0], q])), P = rows.map(f), R0 = rows[0][5], xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs, P[0][0] - R0), x1 = Math.max(...xs, P[0][0] + R0), y0 = Math.min(...ys, P[0][1] - R0), y1 = Math.max(...ys, P[0][1] + R0);
  const k = scale || Math.min(w / (x1 - x0), h / (y1 - y0)), ox = x + (w - (x1 - x0) * k) / 2 - x0 * k, oy = y + (h - (y1 - y0) * k) / 2 - y0 * k, at = (q) => { const p = f(q); return [ox + p[0] * k, oy + p[1] * k]; };
  const g = {}; for (const q of rows) { const p = by.get(q[6]); if (!p) continue; const a = at(p), b = at(q), s = `M${r(a[0])} ${r(a[1])}L${r(b[0])} ${r(b[1])}`, wd = Math.max(1.1, Math.min(9, q[5] * 2 * k * thick)).toFixed(1); ((g[q[1]] ??= {})[wd] ??= []).push(s); }
  let svg = ''; for (const t of [2, 5, 3, 4]) for (const [wd, d] of Object.entries(g[t] ?? {})) svg += `<path d="${d.join('')}" fill="none" stroke="${COL[t]}" stroke-width="${wd}" stroke-linecap="round"/>`;
  const c = at(rows[0]), sr = Math.max(4, rows[0][5] * k); if (rows[0][1] === 1) svg += slug.includes('PYRAMIDAL') ? `<path d="M${r(c[0])} ${r(c[1] - sr * 1.35)}L${r(c[0] + sr * 1.1)} ${r(c[1] + sr * 0.8)}Q${r(c[0])} ${r(c[1] + sr * 1.25)} ${r(c[0] - sr * 1.1)} ${r(c[1] + sr * 0.8)}Z" fill="${COL[1]}" stroke="${COL[1]}" stroke-linejoin="round" stroke-width="2"/>` : `<circle cx="${r(c[0])}" cy="${r(c[1])}" r="${r(sr)}" fill="${COL[1]}"/>`;
  return { svg, k, c, types: Object.keys(g).map(Number) };
}
