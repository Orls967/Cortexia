// Boxes, arrows, bar lists and tables for diagrams, on a dark or a white page.
import { DARK, LIGHT, r, text, textWidth, wrap } from './svg.mjs';

const COLORS = { dark: { blue: '#38bdf8', green: '#10b981', amber: '#f59e0b', red: '#f43f5e', violet: '#a78bfa', grey: '#94a3b8' }, light: { blue: '#0369a1', green: '#047857', amber: '#b45309', red: '#be123c', violet: '#6d28d9', grey: '#475569' } };
export function boxes(light = false) {
  const T = light ? LIGHT : DARK, C = light ? COLORS.light : COLORS.dark;
  /** Titled box with wrapped lines. Fails when the text does not fit, so nothing is cut off silently. */
  const box = (x, y, w, h, title, lines = [], col = C.blue) => {
    let s = `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="7" fill="${T.panel === '#ffffff' ? '#f8fafc' : T.panel}" stroke="${col}" stroke-opacity="0.75"/>`, ty = y + 18;
    for (const l of wrap(title, 12, w - 20, false, true)) { s += text(x + 10, ty, l, { size: 12, weight: 700, fill: T.text }); ty += 15; }
    for (const p of [lines].flat()) { for (const l of wrap(p, 10.5, w - 20)) { s += text(x + 10, ty + 1, l, { size: 10.5, fill: T.sub }); ty += 13.5; } ty += 2; }
    for (const l of [title, ...[lines].flat()].join(' ').split(/\s+/)) if (textWidth(l, 10.5) > w - 16) throw new Error(`"${l}" is wider than its box (${Math.round(w)} px)`);
    if (ty - 12 > y + h) throw new Error(`"${title}" needs ${Math.ceil(ty - 10 - y)} px, has ${h}`);
    return s;
  };
  const arrow = (x1, y1, x2, y2, label, col = C.grey, dash) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${r(x2 - 8 * Math.cos(a + d))},${r(y2 - 8 * Math.sin(a + d))}`;
    return `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2 - 5 * Math.cos(a))}" y2="${r(y2 - 5 * Math.sin(a))}" stroke="${col}" stroke-width="1.6"${dash ? ' stroke-dasharray="5 4"' : ''}/><polygon points="${r(x2)},${r(y2)} ${p(0.42)} ${p(-0.42)}" fill="${col}"/>` + (label ? text((x1 + x2) / 2, (y1 + y2) / 2 - 6, label, { size: 10, fill: T.sub, anchor: 'middle' }) : '');
  };
  /** Boxes in one row joined by arrows. */
  const row = (b, y, h, items, col = C.blue, gap = 26) => { const w = (b.w - gap * (items.length - 1)) / items.length; return items.map(([t, l, c], i) => box(b.x + i * (w + gap), y, w, h, t, l, c ?? col) + (i ? arrow(b.x + i * (w + gap) - gap + 2, y + h / 2, b.x + i * (w + gap) - 2, y + h / 2) : '')).join(''); };
  /** Horizontal bars with value labels. */
  const bars = (b, items, unit, max = Math.max(...items.map((i) => i[1]))) => { const h = b.h / items.length, L = Math.max(...items.map((i) => textWidth(i[0], 11))) + 12, W = b.w - L - 90; return items.map(([n, v, c, note], i) => { const y = b.y + i * h; return text(b.x + L - 8, y + h / 2 + 4, n, { size: 11, anchor: 'end' }) + `<rect x="${b.x + L}" y="${r(y + h * 0.18)}" width="${r(Math.max(2, (v / max) * W))}" height="${r(h * 0.64)}" rx="3" fill="${c ?? C.blue}"/>` + text(b.x + L + (v / max) * W + 7, y + h / 2 + 4, note ?? `${v} ${unit}`, { size: 11, mono: true, fill: T.sub }); }).join(''); };
  /** Rows of a table. */
  const rows = (b, head, list, cols) => { const h = b.h / (list.length + 1); return [head, ...list].map((c, i) => c.map((v, k) => text(b.x + cols[k] * b.w + 8, b.y + h * (i + 0.62), wrap(v, 11, (((cols[k + 1] ?? 1) - cols[k]) * b.w) - 12)[0], { size: 11, weight: i ? 400 : 700, fill: i ? (k ? T.sub : T.text) : C.blue })).join('') + `<line x1="${b.x}" x2="${b.x + b.w}" y1="${r(b.y + h * (i + 1))}" y2="${r(b.y + h * (i + 1))}" stroke="${T.line}"/>`).join(''); };
  return { T, C, box, arrow, row, bars, rows };
}
