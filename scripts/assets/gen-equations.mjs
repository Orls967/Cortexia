// The 108 equations: cards with the typeset formula as outlines, MathML, variable tables and one LaTeX document. Everything comes from the registry.
// Usage: node scripts/assets/gen-equations.mjs
/* global document, getComputedStyle, NodeFilter -- used inside page.evaluate */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import katex from 'katex';
import { ASSETS, ROOT } from './kernels.mjs';
import { launch } from './png.mjs';
import { DARK as T, esc, figure, r, text, wrap } from './svg.mjs';

const dist = join(ROOT, 'node_modules/katex/dist'), reg = JSON.parse(readFileSync(join(ROOT, 'public/data/reg/equations.json'), 'utf8')), eqs = Array.isArray(reg) ? reg : Object.values(reg)[0];
// Glyph outlines of the KaTeX fonts, read with Python fontTools: { font: { em, up, down, g: { char: [path, yMin, yMax] } } }, y upwards in font units.
const OUTLINES = `
import glob, json, os, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
out = {}
for f in glob.glob(os.path.join(sys.argv[1], '*.ttf')):
    t = TTFont(f); gs = t.getGlyphSet(); g = {}
    for code, name in t.getBestCmap().items():
        b = BoundsPen(gs); gs[name].draw(b)
        if b.bounds is None: continue
        p = SVGPathPen(gs); gs[name].draw(p); g[chr(code)] = [p.getCommands(), b.bounds[1], b.bounds[3]]
    out[os.path.basename(f)[:-4]] = dict(em=t['head'].unitsPerEm, up=t['hhea'].ascent, down=-t['hhea'].descent, g=g)
json.dump(out, sys.stdout)
`;
const fonts = new Map(Object.entries(JSON.parse(execFileSync('python3', ['-c', OUTLINES, join(dist, 'fonts')], { maxBuffer: 1 << 28, encoding: 'utf8' }))));
const fontOf = (family, weight, style) => { const base = family.replace(/["']/g, '').split(',')[0].trim(), bold = +weight >= 600, it = style === 'italic', names = [`${base}-${bold && it ? 'BoldItalic' : bold ? 'Bold' : it ? 'Italic' : 'Regular'}`, `${base}-Regular`, 'KaTeX_Main-Regular']; return fonts.get(names.find((n) => fonts.has(n))); };

const GREEK = 'alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi rho sigma tau phi chi psi omega pi Delta Gamma Theta Lambda Sigma Phi Psi Omega'.split(' ');
/** Registry symbols such as "tau_m" or "g_Na" as LaTeX. */
export function symbolTex(s) {
  const greek = (w) => (GREEK.includes(w) ? `\\${w}` : w === 'inf' ? '\\infty' : w.length > 1 && /^[A-Za-z]+$/.test(w) ? `\\mathrm{${w}}` : w), special = { 'Delta_t': '\\Delta t', '2e_0': '2e_0', '2m': '2m', 'k_1..4': 'k_{1\\ldots4}', '[Mg2+]_out': '[\\mathrm{Mg}^{2+}]_{\\mathrm{out}}', 'A_3^+': 'A_3^{+}', 'r_bar_i': '\\bar{r}_i', 'W_tilde': '\\tilde{W}', 'sigma_V^2': '\\sigma_V^{2}' };
  if (special[s]) return special[s];
  const m = /^([A-Za-z]+)((?:_[^()^[\]]+)?)(\^.+)?(\(.*\)|\[.*\])?$/.exec(s); if (!m) return `\\text{${s.replace(/([_#%&$])/g, '\\$1').replace(/\^/g, '\\^{}')}}`;
  const sub = m[2] ? m[2].slice(1).split(/_|,/).map(greek).join(',') : ''; return `${greek(m[1])}${sub ? `_{${sub}}` : ''}${m[3] ? `^{${m[3].slice(1)}}` : ''}${m[4] ? m[4].replace(/([A-Za-z]{2,})/g, (w) => greek(w)) : ''}`;
}

const missing = new Set(), browser = await launch(), page = await browser.newPage({ viewport: { width: 2400, height: 1200 } });
await page.goto(`file://${dist}/katex.min.css`); await page.setContent(`<style>${readFileSync(join(dist, 'katex.min.css'), 'utf8').replace(/url\(fonts\/([^)]+)\)/g, (_, f) => `url(data:font/${f.split('.').pop()};base64,${readFileSync(join(dist, 'fonts', f)).toString('base64')})`)}body{margin:40px;color:#fff}.katex-display{display:inline-block!important;margin:0}</style><div id=o style="display:inline-block"></div>`);
/** Typesets LaTeX and returns outlines: { w, h, base, draw(x, y, scale, colour) } measured in px at 20 px font size. */
async function typeset(tex, display = true) {
  const html = katex.renderToString(tex, { displayMode: display, throwOnError: true, output: 'html', strict: false });
  const d = await page.evaluate(async (h) => {
    const o = document.getElementById('o'); o.style.fontSize = `${20 / 1.21}px`; o.innerHTML = h; await document.fonts.ready; await Promise.all([...o.querySelectorAll('span')].slice(0, 400).map((e) => { const s = getComputedStyle(e); return document.fonts.load(`${s.fontStyle} ${s.fontWeight} 20px ${s.fontFamily}`).catch(() => 0); }));
    const box = o.querySelector('.katex-html').getBoundingClientRect(), glyphs = [], right = [], rules = [], svgs = [], walk = document.createTreeWalker(o.querySelector('.katex-html'), NodeFilter.SHOW_TEXT); let n;
    while ((n = walk.nextNode())) { const s = getComputedStyle(n.parentElement); let i = 0; for (const c of n.data) { const g = document.createRange(); g.setStart(n, i); g.setEnd(n, i + c.length); i += c.length; if (/[\s\u200b]/.test(c)) continue; const b = g.getBoundingClientRect(); right.push(b.right - box.left); glyphs.push([c, b.left - box.left, b.top - box.top, b.height, s.fontFamily, s.fontWeight, s.fontStyle, parseFloat(s.fontSize)]); } }
    for (const e of o.querySelectorAll('.katex-html *')) { const s = getComputedStyle(e), b = e.getBoundingClientRect(); for (const side of ['Bottom', 'Top']) { const w = parseFloat(s[`border${side}Width`]); if (w > 0 && b.width > 0) rules.push([b.left - box.left, (side === 'Bottom' ? b.bottom - w : b.top) - box.top, b.width, w]); } const l = parseFloat(s.borderLeftWidth) + parseFloat(s.borderRightWidth); if (l > 0 && b.height > 0 && !/nulldelimiter/.test(e.className)) rules.push([b.left - box.left, b.top - box.top, l, b.height]); }
    for (const v of o.querySelectorAll('.katex-html svg')) { const b = v.getBoundingClientRect(), c = v.parentElement.getBoundingClientRect(); svgs.push([c.left - box.left, c.top - box.top, c.width, c.height, b.left - c.left, b.top - c.top, b.width, b.height, v.getAttribute('viewBox'), v.getAttribute('preserveAspectRatio'), v.innerHTML]); }
    const xs = [...glyphs.map((g) => g[1]), ...rules.map((q) => q[0]), 0], xe = [...right, ...rules.map((q) => q[0] + q[2]), ...svgs.map((q) => q[0] + q[2])]; return { glyphs, rules, svgs, x0: Math.min(...xs), x1: Math.max(...xe) };
  }, html);
  let path = '', glyphs = '', y0 = Infinity, y1 = -Infinity; const see = (a, b) => { y0 = Math.min(y0, a); y1 = Math.max(y1, b); };
  for (const [c, x, top, h, fam, wt, st, size] of d.glyphs) {
    const f = fontOf(fam, wt, st), g = f.g[c] ?? fonts.get('KaTeX_Main-Regular').g[c]; if (!g) { missing.add(`${c} in ${fam}`); continue; }
    const base = top + (f.up / (f.up + f.down)) * h, q = size / f.em; see(base - g[2] * q, base - g[1] * q); glyphs += `<path transform="matrix(${q.toFixed(5)} 0 0 ${(-q).toFixed(5)} ${r(x)} ${base.toFixed(2)})" d="${g[0]}"/>`;
  }
  for (const [x, y, w, h] of d.rules) { see(y, y + h); path += `M${r(x)} ${r(y)}h${r(w)}v${r(Math.max(h, 0.8))}h${r(-w)}z`; }
  for (const s of d.svgs) see(s[1], s[1] + Math.min(s[3], 200));
  const inner = `${glyphs}<path d="${path}"/>${d.svgs.map(([x, y, w, h, dx, dy, vw, vh, vb, par, g]) => `<svg x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}"><svg x="${r(dx)}" y="${r(dy)}" width="${r(vw)}" height="${r(vh)}" viewBox="${vb}"${par ? ` preserveAspectRatio="${par}"` : ''}>${g}</svg></svg>`).join('')}`;
  return { w: d.x1 - d.x0, h: y1 - y0, draw: (x, y, k, color) => `<g transform="translate(${r(x - d.x0 * k)} ${r(y - y0 * k)}) scale(${k.toFixed(4)})" fill="${color}">${inner}</g>` };
}

const pad = (e) => e.id.toLowerCase(), W = 760; let worst = ['', 9];
for (const e of eqs) {
  // Formulas with a wide gap become several lines when they do not fit.
  let parts = [await typeset(e.latex)]; if (parts[0].w > 690 && /\\q?quad/.test(e.latex) && !/\\begin/.test(e.latex)) { const bits = e.latex.split(/,?\s*\\q?quad(?:\s*\\q?quad)*/).map((s) => s.trim()).filter(Boolean); try { const p = []; for (const b of bits) p.push(await typeset(b)); parts = p; } catch { /* the formula cannot be split */ } }
  const k = Math.min(1.25, 690 / Math.max(...parts.map((p) => p.w))), fh = parts.reduce((s, p) => s + p.h * k + 16, 0) + 20; if (k < worst[1]) worst = [e.id, k];
  const vars = []; for (const v of e.variables) vars.push([await typeset(symbolTex(v.symbol), false), v]);
  const cols = vars.length > 3 ? 2 : 1, cw = 712 / cols, rows = Math.ceil(vars.length / cols), lines = vars.map(([, v]) => wrap(`${v.meaning}${v.unit && !/^(1|-|dimensionless)$/i.test(v.unit) && !v.meaning.endsWith(`${v.unit})`) ? ` (${v.unit})` : ''}`, 12.5, cw - 100)), rh = Array.from({ length: rows }, (_, i) => Math.max(...Array.from({ length: cols }, (_, c) => (lines[i + c * rows]?.length ?? 0) * 16.5 + 9)));
  writeFileSync(join(ASSETS, `cards/equations/${pad(e)}.svg`), figure({ w: W, id: e.id, title: e.name, subtitle: e.description, bodyH: fh + 22 + rh.reduce((a, b) => a + b, 0), note: e.relatedModelIds.length ? `Used in ${e.relatedModelIds.slice(0, 8).join(', ')}${e.relatedModelIds.length > 8 ? ' and others' : ''}.` : '', label: `${e.name}. ${e.description}` }, ({ y }) => {
    let s = `<rect x="24" y="${r(y)}" width="712" height="${r(fh)}" rx="8" fill="${T.panel}" stroke="#1e293b"/>`, yy = y + 18; for (const p of parts) { s += p.draw(W / 2 - (p.w * k) / 2, yy, k, '#f8fafc'); yy += p.h * k + 16; }
    yy = y + fh + 26; for (let i = 0; i < rows; i++) { for (let c = 0; c < cols; c++) { const j = i + c * rows; if (!vars[j]) continue; const [g] = vars[j], q = Math.min(0.72, 74 / g.w), x = 24 + c * cw; s += g.draw(x, yy - 4 - (g.h * q) / 2, q, '#7dd3fc') + lines[j].map((l, m) => text(x + 88, yy + m * 16.5, l, { size: 12.5, fill: T.sub })).join(''); } yy += rh[i]; }
    return s; }));
  const mml = katex.renderToString(e.latex, { displayMode: true, output: 'mathml', throwOnError: true, strict: false }).replace(/^<span class="katex">/, '').replace(/<\/span>$/, '').replace('<math ', `<math alttext="${esc(`${e.name}: ${e.description}`)}" `);
  writeFileSync(join(ASSETS, `exports/mathml/${pad(e)}.mml`), `<?xml version="1.0" encoding="UTF-8"?>\n${mml}\n`);
  writeFileSync(join(ASSETS, `equations/symbolic/${pad(e)}.sym.json`), `${JSON.stringify({ schemaVersion: '1.1.0', equationId: e.id, name: e.name, domain: e.domain, latex: e.latex, description: e.description, mathmlPath: `exports/mathml/${pad(e)}.mml`, dimensionalCheck: { lhsUnit: e.lhsUnit, rhsUnit: e.rhsUnit, consistent: e.lhsUnit === e.rhsUnit }, variables: e.variables.map((v) => ({ symbol: v.symbol, latex: symbolTex(v.symbol), meaning: v.meaning, unit: v.unit })), relatedModelIds: e.relatedModelIds, references: e.references }, null, 1)}\n`);
}
const texText = (s) => s.replace(/\\/g, '\\textbackslash{}').replace(/([_#%&$])/g, '\\$1').replace(/\^/g, '\\^{}').replace(/~/g, '\\textasciitilde{}').replace(/[^ -~]/g, (c) => ({ '–': '--', '—': '---', '’': "'", 'α': '$\\alpha$', 'β': '$\\beta$', 'γ': '$\\gamma$', 'σ': '$\\sigma$', 'τ': '$\\tau$', 'χ': '$\\chi$', 'μ': '$\\mu$', 'µ': '$\\mu$', 'Δ': '$\\Delta$', '²': '$^2$', '⁺': '$^+$', '→': '$\\to$', '≠': '$\\neq$', '≈': '$\\approx$', '±': '$\\pm$', '≥': '$\\geq$', '≤': '$\\leq$', '×': '$\\times$', '·': '$\\cdot$', '°': '$^\\circ$' })[c] ?? c);
const byDomain = Map.groupBy(eqs, (e) => e.domain);
writeFileSync(join(ASSETS, 'exports/kg-and-bib/cortexia-equations-all-108.tex'), `\\documentclass[11pt,a4paper]{article}\n\\usepackage[utf8]{inputenc}\n\\usepackage[T1]{fontenc}\n\\usepackage{amsmath,amssymb,mathtools,geometry}\n\\geometry{margin=2.2cm}\n\\title{CORTEXIA: the ${eqs.length} equations}\n\\author{}\n\\date{}\n\\begin{document}\n\\maketitle\n\\tableofcontents\n${[...byDomain].map(([d, list]) => `\n\\section{${texText(d)}}\n${list.map((e) => `\\subsection*{${texText(e.name)} (${e.id})}\n${texText(e.description)}\n\\[ ${e.latex} \\]\n${e.variables.map((v) => `$${symbolTex(v.symbol)}$: ${texText(v.meaning)}${v.unit ? ` [${texText(v.unit)}]` : ''}`).join('; ')}.\n`).join('\n')}`).join('')}\\end{document}\n`);
await browser.close(); console.log('equations', eqs.length, 'smallest scale', worst, 'missing glyphs', [...missing]);
