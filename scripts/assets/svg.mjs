// Small SVG chart kit for generated library figures. Text is measured and wrapped, so titles are never clipped.
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const DARK = { bg: '#0a0e17', panel: '#0f172a', line: '#1e293b', strong: '#334155', text: '#f1f5f9', sub: '#cbd5e1', muted: '#94a3b8', accent: '#38bdf8' };
export const LIGHT = { bg: '#ffffff', panel: '#ffffff', line: '#e2e8f0', strong: '#475569', text: '#0f172a', sub: '#334155', muted: '#475569', accent: '#0369a1' };
// Okabe-Ito order used by the app charts; the light variants keep contrast on white.
export const SERIES = { dark: ['#38bdf8', '#f59e0b', '#10b981', '#e879f9', '#f43f5e', '#a3e635', '#94a3b8', '#fb923c'], light: ['#0072b2', '#d55e00', '#007a5a', '#9b3f7d', '#b91c1c', '#4d7c0f', '#475569', '#92400e'] };
const DASH = ['', '6 3', '2 3', '8 3 2 3', '4 2', '1 3', '', '6 3'];
const SANS = "Inter, -apple-system, 'Segoe UI', Roboto, sans-serif", MONO = "'JetBrains Mono', ui-monospace, Menlo, monospace";

export const textWidth = (s, size, mono = false, bold = false) => { let w = 0; for (const c of String(s)) w += mono ? 0.602 : /[ilj.,;:'|!()[\]]/.test(c) ? 0.3 : /[mwMW@%]/.test(c) ? 0.88 : /[A-Z0-9]/.test(c) ? 0.66 : 0.555; return w * size * (bold ? 1.06 : 1); };
export function wrap(s, size, max, mono = false, bold = false) {
  const out = []; let line = '';
  for (const word of String(s).split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && textWidth(next, size, mono, bold) > max) { out.push(line); line = word; } else line = next;
  }
  if (line) out.push(line);
  return out;
}
export function text(x, y, s, o = {}) {
  const { size = 12, fill = DARK.text, weight = 400, mono = false, anchor = 'start', rotate, italic } = o;
  return `<text x="${r(x)}" y="${r(y)}" fill="${fill}" font-family="${mono ? MONO : SANS}" font-size="${size}"${weight !== 400 ? ` font-weight="${weight}"` : ''}${italic ? ' font-style="italic"' : ''}${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}${rotate ? ` transform="rotate(${rotate} ${r(x)} ${r(y)})"` : ''}>${esc(s)}</text>`;
}
/** Wrapped paragraph. Returns the markup and the y position after the last line. */
export function para(x, y, s, max, o = {}) {
  const size = o.size ?? 12, lead = o.lead ?? size * 1.42;
  const lines = wrap(s, size, max, o.mono, (o.weight ?? 400) >= 600);
  return { svg: lines.map((l, i) => text(x, y + i * lead, l, o)).join(''), y: y + lines.length * lead, lines: lines.length };
}
export const r = (v) => Math.round(v * 10) / 10;
export const num = (v, d = 3) => { if (!Number.isFinite(v)) return 'n/a'; if (v === 0) return '0'; const a = Math.abs(v); return a >= 1e5 || a < 1e-3 ? v.toExponential(1).replace('e+', 'e') : String(+v.toPrecision(d)); };

export function niceTicks(lo, hi, n = 5) {
  if (!(hi > lo)) return [lo];
  const raw = (hi - lo) / n, mag = 10 ** Math.floor(Math.log10(raw)), f = raw / mag, step = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * mag;
  const out = []; for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-6 ? 0 : +v.toPrecision(12));
  return out;
}
export function extent(arrays, pad = 0.05) {
  let lo = Infinity, hi = -Infinity;
  for (const a of arrays) for (const v of a) if (Number.isFinite(v)) { if (v < lo) lo = v; if (v > hi) hi = v; }
  if (lo > hi) return [0, 1];
  if (hi - lo < 1e-9 * Math.max(1, Math.abs(hi))) { const d = Math.abs(hi) * 0.1 || 0.5; return [lo - d, hi + d]; }
  const d = (hi - lo) * pad; return [lo - d, hi + d];
}

/** Keeps the visible shape of a long trace: first, min, max and last sample of each pixel column. */
export function thin(xs, ys, x0, x1, cols) {
  const pts = []; let bin = -1, b = null;
  const flush = () => { if (!b) return; for (const i of [...new Set([b.f, ...(b.lo < b.hi ? [b.lo, b.hi] : [b.hi, b.lo]), b.l])]) pts.push([xs[i], ys[i]]); };
  for (let i = 0; i < xs.length; i++) {
    if (!Number.isFinite(xs[i]) || !Number.isFinite(ys[i])) { flush(); b = null; bin = -1; if (pts.length && pts[pts.length - 1]) pts.push(null); continue; }
    const k = Math.floor(((xs[i] - x0) / (x1 - x0 || 1)) * cols);
    if (!b || k !== bin) { flush(); bin = k; b = { f: i, l: i, lo: i, hi: i }; } else { b.l = i; if (ys[i] < ys[b.lo]) b.lo = i; if (ys[i] > ys[b.hi]) b.hi = i; }
  }
  flush(); return pts;
}
const pathOf = (pts, sx, sy) => { let d = '', pen = false; for (const p of pts) { if (!p) { pen = false; continue; } d += `${pen ? 'L' : 'M'}${r(sx(p[0]))} ${r(sy(p[1]))}`; pen = true; } return d; };

let clip = 0;
/**
 * One plot. curves: [{label, x, y, points?, dashed?, color?, width?}]; raster: {times, ids, n, groups}; matrix: {rows, cols, data, diverging}.
 * box: {x, y, w, h}. Returns SVG markup.
 */
export function plot(box, o, T = DARK) {
  const pal = T === LIGHT ? SERIES.light : SERIES.dark, small = o.small ?? false, fs = small ? 9 : 10.5;
  const L = o.bare ? 6 : small ? 40 : 54, R = o.matrix && !o.bare && !o.noBar ? 46 : 10, B = o.bare ? 6 : o.xLabel ? (small ? 28 : 36) : 20, top = o.title ? (small ? 18 : 22) : 6;
  const legend = !o.bare && (o.legend ?? (o.curves?.length ?? 0) > 1), shown = (o.curves ?? []).filter((c) => c.label);
  let legendSvg = '', legendH = 0;
  if (legend && shown.length) {
    let lx = box.x + L, ly = box.y + top + 9;
    shown.forEach((c) => {
      const w = textWidth(c.label, fs) + 28; if (lx + w > box.x + box.w - 4 && lx > box.x + L) { lx = box.x + L; ly += fs + 5; }
      const i = o.curves.indexOf(c), col = c.color ?? pal[i % 8];
      legendSvg += c.points ? `<circle cx="${r(lx + 9)}" cy="${r(ly - 3)}" r="3" fill="${col}"/>` : `<line x1="${r(lx)}" y1="${r(ly - 3)}" x2="${r(lx + 18)}" y2="${r(ly - 3)}" stroke="${col}" stroke-width="2"${(c.dashed ?? (i > 0)) && (DASH[i % 8] || c.dashed) ? ` stroke-dasharray="${DASH[i % 8] || '6 3'}"` : ''}/>`;
      legendSvg += text(lx + 23, ly, c.label, { size: fs, fill: T.sub }); lx += w + 8;
    });
    legendH = ly - (box.y + top) + 6;
  }
  const px = box.x + L, py = box.y + top + legendH, pw = box.w - L - R, ph = box.h - top - legendH - B;
  let s = o.title ? text(box.x + (o.bare ? 0 : 4), box.y + (small ? 11 : 13), wrap(o.title, small ? 10.5 : 12, box.w - 8, false, true)[0], { size: small ? 10.5 : 12, weight: 600, fill: T.text }) : '';
  s += legendSvg + `<rect x="${r(px)}" y="${r(py)}" width="${r(pw)}" height="${r(ph)}" fill="${T.panel}" stroke="${T.strong}"/>`;
  let xr, yr;
  if (o.matrix) {
    const m = o.matrix, cw = pw / m.cols, ch = ph / m.rows; let [lo, hi] = o.range ?? extent([m.data], 0);
    if (m.diverging) { const a = Math.max(Math.abs(lo), Math.abs(hi)); lo = -a; hi = a; }
    const stepC = Math.max(1, Math.ceil(m.cols / 180)), stepR = Math.max(1, Math.ceil(m.rows / 120));
    for (let i = 0; i < m.rows; i += stepR) for (let j = 0; j < m.cols; j += stepC) {
      const v = m.data[i * m.cols + j];
      const yy = m.flip ? py + ph - (Math.min(i + stepR, m.rows)) * ch : py + i * ch;
      s += `<rect x="${r(px + j * cw)}" y="${r(yy)}" width="${r(cw * stepC + 0.4)}" height="${r(ch * stepR + 0.4)}" fill="${Number.isFinite(v) ? ramp((v - lo) / (hi - lo || 1), m.diverging) : T.strong}"/>`;
    }
    if (!o.bare && !o.noBar) {
      const bx = px + pw + 8; for (let i = 0; i < 40; i++) s += `<rect x="${r(bx)}" y="${r(py + ph - ((i + 1) * ph) / 40)}" width="9" height="${r(ph / 40 + 0.5)}" fill="${ramp(i / 39, m.diverging)}"/>`;
      s += text(bx + 4, py - 4, num(hi, 2), { size: 9, fill: T.muted, anchor: 'middle', mono: true }) + text(bx + 4, py + ph + 11, num(lo, 2), { size: 9, fill: T.muted, anchor: 'middle', mono: true });
    }
    xr = o.xRange ?? [0, m.cols]; yr = o.yRange ?? (m.flip ? [0, m.rows] : [m.rows, 0]);
  } else if (o.raster) {
    const q = o.raster; xr = o.xRange ?? extent([q.times], 0); yr = [-0.5, q.n - 0.5];
    const step = Math.max(1, Math.ceil(q.times.length / 5000)); let dE = '', dI = '';
    const inh = (id) => (q.groups ?? []).some((g) => g.kind === 'I' && id >= g.from && id < g.to);
    const h = Math.max(0.9, Math.min(12, (ph / q.n) * 0.8));
    for (let i = 0; i < q.times.length; i += step) { const x = px + ((q.times[i] - xr[0]) / (xr[1] - xr[0])) * pw, y = py + ph - ((q.ids[i] + 0.5) / q.n) * ph; const seg = `M${r(x)} ${r(y - h / 2)}v${r(h)}`; if (inh(q.ids[i])) dI += seg; else dE += seg; }
    s += `<path d="${dE}" stroke="${pal[0]}" stroke-width="1"/>` + (dI ? `<path d="${dI}" stroke="${pal[1]}" stroke-width="1"/>` : '');
  } else {
    const lx = o.logX, ly = o.logY, fx = lx ? Math.log10 : (v) => v, fy = ly ? Math.log10 : (v) => v;
    const cs = o.curves.map((c) => ({ ...c, X: Array.from(c.x, (v) => (lx && !(v > 0) ? NaN : fx(v))), Y: Array.from(c.y, (v) => (ly && !(v > 0) ? NaN : fy(v))) }));
    xr = o.xRange ? o.xRange.map(fx) : extent(cs.map((c) => c.X), lx || cs.every((c) => c.points) ? 0.05 : 0); yr = o.yRange ? o.yRange.map(fy) : extent([...cs.map((c) => c.Y), ...(o.hlines ?? []).map((h) => [fy(h.y)])], 0.07);
    const sx = (v) => px + ((v - xr[0]) / (xr[1] - xr[0])) * pw, sy = (v) => py + ph - ((v - yr[0]) / (yr[1] - yr[0])) * ph, id = `c${++clip}`;
    s += `<clipPath id="${id}"><rect x="${r(px)}" y="${r(py)}" width="${r(pw)}" height="${r(ph)}"/></clipPath>`;
    if (!o.bare) for (const v of ly ? decades(yr) : niceTicks(yr[0], yr[1], small ? 3 : 4)) s += `<line x1="${r(px)}" x2="${r(px + pw)}" y1="${r(sy(v))}" y2="${r(sy(v))}" stroke="${T.line}"/>`;
    s += `<g clip-path="url(#${id})">`;
    for (const h of o.hlines ?? []) s += `<line x1="${r(px)}" x2="${r(px + pw)}" y1="${r(sy(fy(h.y)))}" y2="${r(sy(fy(h.y)))}" stroke="${h.color ?? '#f43f5e'}" stroke-dasharray="5 4"/>`;
    for (const v of o.vlines ?? []) s += `<line x1="${r(sx(fx(v.x)))}" x2="${r(sx(fx(v.x)))}" y1="${r(py)}" y2="${r(py + ph)}" stroke="${v.color ?? '#f59e0b'}" stroke-dasharray="4 3"/>`;
    cs.forEach((c, i) => {
      const col = c.color ?? pal[i % 8];
      if (c.points) { for (let k = 0; k < c.X.length; k++) if (Number.isFinite(c.X[k]) && Number.isFinite(c.Y[k])) s += `<circle cx="${r(sx(c.X[k]))}" cy="${r(sy(c.Y[k]))}" r="${c.r ?? 3}" fill="${col}"/>`; if (!c.line) return; }
      const mono = c.X.every((v, k) => k === 0 || !(v < c.X[k - 1]));
      const pts = mono ? thin(c.X, c.Y, xr[0], xr[1], Math.max(80, Math.round(pw))) : decimate(c.X, c.Y, 1600);
      const dash = c.dashed ? '6 3' : c.dashed === undefined && i > 0 && !c.points ? DASH[i % 8] : '';
      s += `<path d="${pathOf(pts, sx, sy)}" fill="none" stroke="${col}" stroke-width="${c.width ?? (small ? 1.5 : 1.8)}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
    });
    s += '</g>';
    if (o.hlines) for (const h of o.hlines) if (h.label) s += text(px + pw - 4, sy(fy(h.y)) - 4, h.label, { size: 9, fill: h.color ?? '#fda4af', anchor: 'end' });
  }
  if (!o.bare) {
    const sx = (v) => px + ((v - xr[0]) / (xr[1] - xr[0])) * pw, sy = (v) => py + ph - ((v - yr[0]) / (yr[1] - yr[0])) * ph;
    const xt = o.xTicks ?? (o.logX ? decades(xr) : niceTicks(Math.min(...xr), Math.max(...xr), Math.max(3, Math.round(pw / 80))));
    const yt = o.yTicks ?? (o.logY ? decades(yr) : niceTicks(Math.min(...yr), Math.max(...yr), small ? 3 : 4));
    for (const v of xt) { const raw = typeof v === 'object' ? v : { v, label: o.logX ? logLabel(v) : num(v, 4) }; s += `<line x1="${r(sx(raw.v))}" x2="${r(sx(raw.v))}" y1="${r(py + ph)}" y2="${r(py + ph + 3)}" stroke="${T.strong}"/>` + text(sx(raw.v), py + ph + fs + 3, raw.label, { size: fs - 1, fill: T.muted, anchor: 'middle', mono: true }); }
    for (const v of yt) { const raw = typeof v === 'object' ? v : { v, label: o.logY ? logLabel(v) : num(v, 4) }; s += text(px - 5, sy(raw.v) + 3, raw.label, { size: fs - 1, fill: T.muted, anchor: 'end', mono: true }); }
    if (o.xLabel) s += text(px + pw / 2, box.y + box.h - 3, o.xLabel, { size: fs, fill: T.sub, anchor: 'middle' });
    if (o.yLabel) s += text(box.x + 9, py + ph / 2, fit(o.yLabel, fs, ph + 20), { size: fs, fill: T.sub, anchor: 'middle', rotate: -90 });
  }
  return s;
}
const fit = (s, size, max) => { let t = s; while (textWidth(t, size) > max && t.length > 4) t = `${t.slice(0, -2).trimEnd()}…`.replace('……', '…'); return t; };
const decades = ([a, b]) => { const lo = Math.ceil(Math.min(a, b) - 1e-9), hi = Math.floor(Math.max(a, b) + 1e-9); const step = Math.max(1, Math.ceil((hi - lo) / 6)); const o = []; for (let i = lo; i <= hi; i += step) o.push(i); if (o.length > 2) return o; const q = []; for (let e = lo - 1; e <= hi + 1; e++) for (const m of [1, 2, 5]) { const v = e + Math.log10(m); if (v >= Math.min(a, b) - 1e-9 && v <= Math.max(a, b) + 1e-9) q.push(v); } return q.length > 1 ? q : niceTicks(Math.min(a, b), Math.max(a, b), 4); };
const logLabel = (e) => { const v = 10 ** e; return Number.isInteger(e) && (e < -3 || e > 4) ? `1e${e}` : num(v, 2); };
const decimate = (X, Y, n) => { const k = Math.max(1, Math.ceil(X.length / n)), o = []; for (let i = 0; i < X.length; i += k) o.push(Number.isFinite(X[i]) && Number.isFinite(Y[i]) ? [X[i], Y[i]] : null); return o; };

const VIR = ['#440154', '#482878', '#3e4989', '#31688e', '#26828e', '#1f9e89', '#35b779', '#6ece58', '#b5de2b', '#fde725'], DIV = ['#0c4a6e', '#0284c7', '#7dd3fc', '#1e293b', '#fcd34d', '#d97706', '#7c2d12'];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export function ramp(t, diverging = false) {
  const P = diverging ? DIV : VIR, u = Math.min(0.99999, Math.max(0, t)) * (P.length - 1), i = Math.floor(u), f = u - i, a = hex(P[i]), b = hex(P[i + 1]);
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(',')})`;
}

/** Complete figure: header with ID and wrapped title, a body drawn by the callback, and a wrapped footer note. */
export function figure({ w, id, title, subtitle, note, light = false, bodyH, label }, body) {
  const T = light ? LIGHT : DARK, idW = textWidth(id, 11, true, true) + 16;
  const inline = textWidth(title, 15, false, true) < w - idW - 52;
  let y, s = `<rect x="20" y="18" width="${r(idW)}" height="22" rx="5" fill="${T.accent}" fill-opacity="0.14" stroke="${T.accent}" stroke-opacity="0.5"/>` + text(28, 33, id, { size: 11, weight: 700, mono: true, fill: T.accent });
  if (inline) { s += text(32 + idW, 34, title, { size: 15, weight: 600, fill: T.text }); y = 56; }
  else { const p = para(20, 60, title, w - 40, { size: 15, weight: 600, fill: T.text, lead: 20 }); s += p.svg; y = p.y; }
  if (subtitle) { const p = para(20, y + 2, subtitle, w - 40, { size: 11.5, fill: T.sub, lead: 16 }); s += p.svg; y = p.y; }
  s += body({ x: 16, y: y + 2, w: w - 32, h: bodyH }, T); y += bodyH + 16;
  if (note) { const p = para(20, y + 4, note, w - 40, { size: 10.5, fill: T.muted, lead: 15 }); s += p.svg; y = p.y + 2; }
  const h = Math.ceil(y + 6);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label ?? `${id}: ${title}`)}"><rect width="${w}" height="${h}" rx="${light ? 0 : 12}" fill="${T.bg}"/>${s}</svg>\n`;
}
