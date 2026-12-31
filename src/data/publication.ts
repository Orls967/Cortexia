import type { ModelDefinition, ModelOutput } from '../kernels/core/types';
import type { ExperimentRunRecord } from '../stores/researchStore';

export interface PublicationInput {
  title: string; author: string; question: string; conclusion: string; limits: string; date: string; link: string; reference: string;
  run: ExperimentRunRecord; model: ModelDefinition; output: ModelOutput | null;
}
type Rows = [string, string][];
const NO_UNIT = /^(1|-|dimensionless)$/;

const num = (v: number) => (!Number.isFinite(v) ? '–' : Math.abs(v) >= 1e5 || (v !== 0 && Math.abs(v) < 1e-3) ? v.toExponential(2) : String(Number(v.toPrecision(4))));
/** "meanRateEHz" → "mean rate E (Hz)" */
export const metricLabel = (key: string) => {
  const unit = /(Hz|Mv|Ms|Pct|Deg)$/.exec(key)?.[1], names: Record<string, string> = { Hz: 'Hz', Mv: 'mV', Ms: 'ms', Pct: '%', Deg: '°' };
  const words = (unit ? key.slice(0, -unit.length) : key).replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([A-Z])([A-Z][a-z])/g, '$1 $2').replace(/_/g, ' ').split(' ').map((w) => (/^[A-Z][a-z]/.test(w) ? w.toLowerCase() : w)).join(' ');
  return `${words.charAt(0).toUpperCase()}${words.slice(1)}${unit ? ` (${names[unit]})` : ''}`;
};

export function setupRows({ run, model }: PublicationInput): Rows {
  const c = run.config, s = c.stimulus, rows: Rows = [['Model', `${model.name} (${model.id})`], ['Solver', c.solver.replace('SOLVER-', '')], ['Time step', `${num(c.dtMs)} ms`], ['Duration', `${num(c.durationMs)} ms`], ['Seed', String(c.seed)]];
  rows.push(['Stimulus', s.kind === 'none' ? 'none' : `${s.kind}, amplitude ${num(s.amplitude)}${s.startMs ? `, from ${num(s.startMs)} ms` : ''}`]);
  for (const [k, v] of Object.entries(c.params)) { const p = model.params.find((q) => q.key === k); rows.push([k, `${num(v)}${p?.unit && !NO_UNIT.test(p.unit) ? ` ${p.unit}` : ''}`]); }
  return rows;
}
export const resultRows = ({ run, model }: PublicationInput): Rows => Object.entries(run.metrics).filter(([, v]) => Number.isFinite(v)).map(([k, v]) => { const m = model.metrics.find((q) => q.key === k); return [m ? `${m.label}${m.unit && !NO_UNIT.test(m.unit) ? ` (${m.unit})` : ''}` : metricLabel(k), num(v)]; });

const html = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const TEX: Record<string, string> = { '\\': '\\textbackslash{}', '{': '\\{', '}': '\\}', '_': '\\_', '#': '\\#', '%': '\\%', '&': '\\&', $: '\\$', '^': '\\^{}', '~': '\\textasciitilde{}', '°': '\\textdegree{}', '–': '--', 'µ': '\\textmu{}', '→': '$\\to$', '−': '$-$', 'η': '$\\eta$', 'χ': '$\\chi$', 'Δ': '$\\Delta$', 'α': '$\\alpha$', 'β': '$\\beta$', 'τ': '$\\tau$', 'σ': '$\\sigma$', '₁': '$_1$', '⁺': '$^+$', '²': '$^2$', '≠': '$\\neq$', '≈': '$\\approx$', '×': '$\\times$' };
const tex = (s: string) => s.replace(/[\\{}_#%&$^~°–µ→−ηχΔαβτσ₁⁺²≠≈×]/g, (c) => TEX[c]!);
const md = (s: string) => s.replace(/\|/g, '\\|');
const table = {
  md: (h: [string, string], r: Rows) => `| ${h[0]} | ${h[1]} |\n|---|---|\n${r.map(([a, b]) => `| ${md(a)} | ${md(b)} |`).join('\n')}`,
  tex: (h: [string, string], r: Rows) => `\\begin{center}\\begin{tabular}{ll}\\toprule ${h[0]} & ${h[1]} \\\\ \\midrule\n${r.map(([a, b]) => `${tex(a)} & ${tex(b)} \\\\`).join('\n')}\n\\bottomrule\\end{tabular}\\end{center}`,
  html: (h: [string, string], r: Rows) => `<table><thead><tr><th>${h[0]}</th><th>${h[1]}</th></tr></thead><tbody>${r.map(([a, b]) => `<tr><td>${html(a)}</td><td>${html(b)}</td></tr>`).join('')}</tbody></table>`,
};

interface Series { label: string; xLabel: string; x: ArrayLike<number>; y: ArrayLike<number> }
/** Up to three time series of a run, in the order of the model's own charts. */
export function runSeries({ model, output }: PublicationInput): Series[] {
  if (!output || output.t.length < 2) return [];
  const refs = model.views.flatMap((v) => (v.kind === 'traces' ? v.series : [])).filter((s, i, all) => all.findIndex((q) => q.key === s.key) === i);
  return refs.filter((s) => output.series[s.key]?.length === output.t.length).slice(0, 3).map((s) => ({ label: `${s.label}${s.unit && !NO_UNIT.test(s.unit) ? ` (${s.unit})` : ''}`, xLabel: model.timeUnit ?? 'Time (ms)', x: output.t, y: output.series[s.key]! }));
}

function ticks(lo: number, hi: number, n: number): number[] {
  const raw = (hi - lo) / n, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 5, 10].map((k) => k * mag).find((k) => k >= raw)!, out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-6; v += step) out.push(Number(v.toPrecision(10)));
  return out;
}
const r1 = (v: number) => Math.round(v * 100) / 100;

/** A line chart as SVG. Each pixel column keeps its lowest and highest value, so spikes are never lost. */
export function plotSvg(s: Series, [x, y, w, h]: number[], size: number, ink: string, line: string): string {
  const n = s.x.length, x0 = s.x[0]!, x1 = s.x[n - 1]!; let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < n; i++) { const v = s.y[i]!; if (Number.isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }
  if (!Number.isFinite(lo) || !(x1 > x0)) return '';
  if (hi - lo < 1e-9) { lo -= 0.5; hi += 0.5; }
  const pad = 0.06 * (hi - lo), a = lo - pad, b = hi + pad, L = x! + size * 4.6, T = y! + size * 0.6, W = w! - size * 5, H = h! - size * 3.8, X = (v: number) => L + ((v - x0) / (x1 - x0)) * W, Y = (v: number) => T + H - ((v - a) / (b - a)) * H;
  const cols = 700, pts: string[] = [];
  for (let c = 0; c < cols; c++) {
    const i0 = Math.floor((c / cols) * n), i1 = Math.max(i0 + 1, Math.floor(((c + 1) / cols) * n)); let mi = i0, ma = i0;
    for (let i = i0; i < i1 && i < n; i++) { if (s.y[i]! < s.y[mi]!) mi = i; if (s.y[i]! > s.y[ma]!) ma = i; }
    for (const i of mi === ma ? [mi] : [Math.min(mi, ma), Math.max(mi, ma)]) if (Number.isFinite(s.y[i]!)) pts.push(`${r1(X(s.x[i]!))} ${r1(Y(s.y[i]!))}`);
  }
  const F = `font-family="Helvetica, Arial, sans-serif" font-size="${size}" fill="${ink}"`;
  return `<g><path d="M${r1(L)} ${r1(T)}V${r1(T + H)}H${r1(L + W)}" fill="none" stroke="${ink}" stroke-width="${r1(size / 10)}"/>${ticks(x0, x1, 5).map((v) => `<path d="M${r1(X(v))} ${r1(T + H)}v${r1(size * 0.4)}" stroke="${ink}" stroke-width="${r1(size / 10)}"/><text x="${r1(X(v))}" y="${r1(T + H + size * 1.5)}" text-anchor="middle" ${F}>${num(v)}</text>`).join('')}${ticks(a, b, 4).map((v) => `<path d="M${r1(L)} ${r1(Y(v))}h${r1(-size * 0.4)}" stroke="${ink}" stroke-width="${r1(size / 10)}"/><text x="${r1(L - size * 0.6)}" y="${r1(Y(v) + size * 0.35)}" text-anchor="end" ${F}>${num(v)}</text>`).join('')}<text x="${r1(L + W / 2)}" y="${r1(T + H + size * 2.9)}" text-anchor="middle" ${F}>${html(s.xLabel)}</text><text transform="translate(${r1(x! + size)} ${r1(T + H / 2)}) rotate(-90)" text-anchor="middle" ${F}>${html(s.label)}</text><path d="M${pts.join('L')}" fill="none" stroke="${line}" stroke-width="${r1(size / 6)}" stroke-linejoin="round"/></g>`;
}

function rowsSvg(rows: Rows, [x, y, w, h]: number[], size: number, ink: string): string {
  // Long lists continue in more columns; the text becomes smaller only when that is not enough.
  let q = size, cols = 1;
  while (rows.length * q * 1.55 > h! * cols) { if (cols < 3 && w! / (cols + 1) > size * 17) cols++; else q *= 0.92; }
  const per = Math.ceil(rows.length / cols), cw = w! / cols, F = `font-family="Helvetica, Arial, sans-serif" font-size="${r1(q)}" fill="${ink}"`;
  return `<g>${rows.map(([a, b], i) => { const cx = x! + Math.floor(i / per) * cw, cy = y! + ((i % per) + 1) * q * 1.5; return `<text x="${r1(cx)}" y="${r1(cy)}" ${F}>${html(a)}</text><text x="${r1(cx + cw - q * 1.2)}" y="${r1(cy)}" text-anchor="end" ${F}>${html(b)}</text>`; }).join('')}</g>`;
}
function textSvg(s: string, [x, y, w, h]: number[], size: number, ink: string): string {
  let q = size, lines: string[] = [];
  for (; q > size * 0.4; q *= 0.92) {
    lines = ['']; for (const word of s.split(/\s+/)) { const t = `${lines.at(-1)} ${word}`.trim(); if (t.length * q * 0.52 > w!) lines.push(word); else lines[lines.length - 1] = t; }
    if (lines.length * q * 1.4 <= h!) break;
  }
  return `<g>${lines.map((l, i) => `<text x="${r1(x!)}" y="${r1(y! + (i + 1) * q * 1.35)}" font-family="Helvetica, Arial, sans-serif" font-size="${r1(q)}" fill="${ink}">${html(l)}</text>`).join('')}</g>`;
}

function fillSvg(svg: string, p: PublicationInput): string {
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml'), dark = doc.querySelector('svg > rect')?.getAttribute('fill') === '#0a0e17', ink = dark ? '#f1f5f9' : '#111827', line = dark ? '#38bdf8' : '#0f4c75', series = runSeries(p);
  for (const g of Array.from(doc.querySelectorAll('[data-slot]'))) {
    const slot = g.getAttribute('data-slot')!, box = g.getAttribute('data-box')!.split(' ').map(Number), size = Number(g.getAttribute('data-size')), plot = /^plot-(\d)$/.exec(slot), s = plot ? series[Number(plot[1]) - 1] : undefined;
    const body = s ? plotSvg(s, box, size, ink, line) : slot === 'setup' ? rowsSvg(setupRows(p), box, size, ink) : slot === 'results' ? rowsSvg(resultRows(p), box, size, ink) : slot === 'text-question' && p.question ? textSvg(p.question, box, size, ink) : slot === 'text-conclusion' && p.conclusion ? textSvg(p.conclusion, box, size, ink) : slot === 'text-limits' && p.limits ? textSvg(p.limits, box, size, ink) : '';
    if (!body) continue;
    const part = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${body}</svg>`, 'image/svg+xml').documentElement;
    g.replaceChildren(...Array.from(part.childNodes).map((n) => doc.importNode(n, true)));
  }
  // The title shrinks until it fits on one line of the poster.
  const width = Number(doc.documentElement.getAttribute('viewBox')?.split(' ')[2] ?? 0);
  for (const t of Array.from(doc.querySelectorAll('text'))) if (t.textContent === '{{TITLE}}') { const size = Number(t.getAttribute('font-size')), need = p.title.length * size * 0.56, room = width - 2 * Number(t.getAttribute('x')); if (need > room) t.setAttribute('font-size', String(Math.floor((size * room) / need))); }
  return new XMLSerializer().serializeToString(doc);
}

/** Fills a publication template with one run. SVG, Markdown, LaTeX and HTML each get their own tables and escaping. */
export function fillTemplate(file: string, template: string, p: PublicationInput, css = ''): string {
  const kind = file.endsWith('.svg') ? 'svg' : file.endsWith('.tex') ? 'tex' : file.endsWith('.html') ? 'html' : 'md';
  const esc = kind === 'tex' ? tex : kind === 'md' ? (s: string) => s : html, base = kind === 'svg' ? fillSvg(template, p) : template, t = kind === 'svg' ? null : table[kind];
  const yaml = /\.(qmd|Rmd)$/.test(file), series = kind === 'html' ? runSeries(p) : [];
  const values: Record<string, string> = {
    TITLE: esc(p.title), AUTHOR: esc(p.author || 'Your name'), DATE: esc(p.date), LINK: kind === 'tex' ? p.link : esc(p.link), REFERENCE: esc(p.reference),
    QUESTION: esc(p.question || 'What did you want to find out? Write one sentence.'), CONCLUSION: esc(p.conclusion || 'Say what the main number means, in words and with its unit.'), NOTES: esc(p.limits),
    SETUP: t ? t(['Setting', 'Value'], setupRows(p)) : '', RESULTS: t ? t(['Result', 'Value'], resultRows(p)) : '',
    FIGURE: series[0] ? `<svg viewBox="0 0 900 340" role="img" aria-label="${html(series[0].label)} over time">${plotSvg(series[0], [0, 0, 900, 340], 16, '#f1f5f9', '#38bdf8')}</svg>` : '',
  };
  let out = base.replace(/\{\{([A-Z]+)\}\}/g, (m, k: string) => values[k] ?? m);
  if (yaml) out = out.replace(/^title: .*$/m, () => `title: ${JSON.stringify(p.title)}`).replace(/^author: .*$/m, () => `author: ${JSON.stringify(p.author || 'Your name')}`);
  if (kind === 'html' && css) out = out.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>\n${css}</style>`);
  return out;
}
