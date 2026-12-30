// Draws derivation cards, causal diagrams and receptor/channel pharmacology cards from the content files and the registries.
// Usage: node scripts/assets/gen-cards.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, ROOT } from './kernels.mjs';
import { DERIVATIONS } from './content-derivations.mjs';
import { LOOPS } from './content-loops.mjs';
import { PHARMA } from './content-pharmacology.mjs';
import { figure, para, plot, r, text, textWidth, wrap, SERIES } from './svg.mjs';

const items = (p) => { const d = JSON.parse(readFileSync(join(ROOT, 'registries', p), 'utf8')); return Array.isArray(d) ? d : d.items; };
const put = (p, s) => writeFileSync(join(ASSETS, p), s);
const expectAll = (dir, made) => { const have = new Set(readdirSync(join(ASSETS, dir))); const extra = made.filter((f) => !have.has(f)), missing = [...have].filter((f) => !made.includes(f)); if (extra.length || missing.length) throw new Error(`${dir}: unknown ${extra}, not generated ${missing}`); };

// ---- derivations ----
{
  const eq = new Set(items('equations/equations.json').map((e) => e.id));
  for (const [slug, id, title, steps, result] of DERIVATIONS) {
    if (!eq.has(id)) throw new Error(`${slug}: ${id} is not in the registry`);
    const W = 720, FS = 13.5, blocks = steps.map(([h, f, e]) => ({ h, f: wrap(f, FS, W - 118, true), e: wrap(e, 11.5, W - 118) })), res = wrap(result, FS, W - 84, true, true);
    const hOf = (b) => 34 + b.f.length * 20 + b.e.length * 16 + 12, bodyH = blocks.reduce((a, b) => a + hOf(b), 0) + 44 + res.length * 20;
    put(`diagrams/derivations/${slug}.svg`, figure({ w: W, id, title, bodyH }, (b, T) => {
      let y = b.y, s = '';
      blocks.forEach((q, i) => {
        s += `<circle cx="${b.x + 16}" cy="${r(y + 16)}" r="12" fill="${T.accent}" fill-opacity="0.16" stroke="${T.accent}"/>` + text(b.x + 16, y + 20, String(i + 1), { size: 11.5, weight: 700, fill: T.accent, anchor: 'middle' });
        if (i < blocks.length - 1) s += `<line x1="${b.x + 16}" x2="${b.x + 16}" y1="${r(y + 30)}" y2="${r(y + hOf(q))}" stroke="${T.strong}"/>`;
        s += text(b.x + 42, y + 20, q.h, { size: 12.5, weight: 600, fill: T.text }); let z = y + 42;
        for (const l of q.f) { s += text(b.x + 42, z, l, { size: FS, mono: true, fill: '#fcd34d' }); z += 20; }
        for (const l of q.e) { s += text(b.x + 42, z, l, { size: 11.5, fill: T.muted }); z += 16; }
        y += hOf(q);
      });
      s += `<rect x="${b.x}" y="${r(y + 4)}" width="${b.w}" height="${28 + res.length * 20}" rx="8" fill="#10b981" fill-opacity="0.08" stroke="#10b981" stroke-opacity="0.6"/>` + text(b.x + 14, y + 22, 'Result', { size: 10.5, weight: 600, fill: '#6ee7b7' });
      res.forEach((l, i) => { s += text(b.x + 14, y + 42 + i * 20, l, { size: FS, mono: true, weight: 600, fill: T.text }); });
      return s;
    }));
  }
  expectAll('diagrams/derivations', DERIVATIONS.map(([s]) => `${s}.svg`));
}

// ---- causal diagrams ----
{
  const POS = '#10b981', NEG = '#f43f5e', made = [];
  const node = (cx, cy, label, T, ghost) => { const l = wrap(label, 12, ghost ? 104 : 124, false, true), w = Math.max(...l.map((q) => textWidth(q, 12, false, true))) + 26, h = l.length * 16 + 16; return { w, h, cx, cy, svg: `<rect x="${r(cx - w / 2)}" y="${r(cy - h / 2)}" width="${r(w)}" height="${h}" rx="9" fill="${ghost ? T.bg : '#111c33'}" stroke="${ghost ? T.strong : T.accent}"${ghost ? ' stroke-dasharray="4 3"' : ' stroke-opacity="0.7"'}/>` + l.map((q, i) => text(cx, cy - (l.length - 1) * 8 + 4 + i * 16, q, { size: 12, weight: ghost ? 400 : 600, anchor: 'middle', fill: ghost ? T.sub : T.text })).join('') }; };
  // Point where the ray from the node centre towards (x, y) leaves the box.
  const edge = (n, x, y, pad = 5) => { const dx = x - n.cx, dy = y - n.cy, k = Math.min((n.w / 2 + pad) / (Math.abs(dx) || 1e-9), (n.h / 2 + pad) / (Math.abs(dy) || 1e-9)); return [n.cx + dx * k, n.cy + dy * k]; };
  const link = (a, b, sign, bend, dashed) => {
    const mx = (a.cx + b.cx) / 2, my = (a.cy + b.cy) / 2, dx = b.cx - a.cx, dy = b.cy - a.cy, len = Math.hypot(dx, dy) || 1, qx = mx + (dy / len) * bend, qy = my - (dx / len) * bend;
    const [x1, y1] = edge(a, qx, qy), [x2, y2] = edge(b, qx, qy, 9), c = sign === '+' ? POS : NEG, ang = Math.atan2(y2 - qy, x2 - qx), hx = x2 + Math.cos(ang) * 4, hy = y2 + Math.sin(ang) * 4;
    const tx = 0.25 * x1 + 0.5 * qx + 0.25 * x2, ty = 0.25 * y1 + 0.5 * qy + 0.25 * y2;
    return `<path d="M${r(x1)} ${r(y1)}Q${r(qx)} ${r(qy)} ${r(x2)} ${r(y2)}" fill="none" stroke="${c}" stroke-width="2"${dashed ? ' stroke-dasharray="5 4"' : ''}/><path d="M${r(hx)} ${r(hy)}L${r(hx - 10 * Math.cos(ang - 0.45))} ${r(hy - 10 * Math.sin(ang - 0.45))}L${r(hx - 10 * Math.cos(ang + 0.45))} ${r(hy - 10 * Math.sin(ang + 0.45))}Z" fill="${c}"/><circle cx="${r(tx)}" cy="${r(ty)}" r="9" fill="#0a0e17" stroke="${c}"/>` + text(tx, ty + 4.5, sign === '+' ? '+' : '−', { size: 13, weight: 700, anchor: 'middle', fill: c });
  };
  for (const m of items('mechanisms/physiological-mechanisms.json')) {
    const d = LOOPS[Number(m.id.slice(-3))], labels = d.items.filter((_, i) => i % 2 === 0), signs = d.items.filter((_, i) => i % 2 === 1), n = labels.length;
    const neg = signs.filter((q) => q === '-').length, kind = d.closed ? (neg % 2 ? 'Balancing loop' : 'Reinforcing loop') : 'No feedback loop', W = 840;
    const key = d.closed ? (neg % 2 ? 'An odd number of negative links makes the loop balance itself.' : 'An even number of negative links makes a change grow.') : 'The effect runs in one direction.';
    const cy0 = d.closed ? (n === 2 ? 120 : 160) : 96, H = d.closed ? (n === 2 ? 240 : 320) : d.drive || d.out ? 230 : 180, slug = `cld-${m.id.toLowerCase()}.svg`; made.push(slug);
    put(`diagrams/causal-loops/${slug}`, figure({ w: W, id: m.id, title: m.canonicalName, subtitle: m.shortDefinition, bodyH: H, note: `${kind}. ${d.note ?? key} Green plus: both change in the same direction. Red minus: opposite directions.` }, (b, T) => {
      const cx = b.x + b.w / 2, cy = b.y + cy0; let pts;
      if (!d.closed) pts = labels.map((_, i) => [b.x + 92 + (i * (b.w - 184)) / (n - 1), cy]);
      else {
        // Rotate the circle so that the driven node faces left, or the node with an output faces right.
        const at0 = d.drive ? d.drive[2] : d.out ? d.out[0] : 0, a0 = d.drive ? Math.PI : d.out ? 0 : n === 2 ? Math.PI : -Math.PI / 2;
        pts = labels.map((_, i) => { const a = a0 + ((i - at0) * 2 * Math.PI) / n; return [cx + Math.cos(a) * 150, cy + Math.sin(a) * (n === 2 ? 0 : 118)]; });
      }
      const N = labels.map((l, i) => node(pts[i][0], pts[i][1], l, T)); let s = '';
      for (let i = 0; i < n - (d.closed ? 0 : 1); i++) s += link(N[i], N[(i + 1) % n], signs[i], d.closed ? (n === 2 ? 75 : 30) : 0);
      const same = d.drive && d.out && d.drive[2] === d.out[0], Lx = b.x + 70, Rx = b.x + b.w - 70;
      if (d.drive) { const t = N[d.drive[2]], g = d.closed ? node(Lx, t.cy - (same ? 62 : 0), d.drive[0], T, true) : node(t.cx, cy + 96, d.drive[0], T, true); s += link(g, t, d.drive[1], 0, true) + g.svg; }
      if (d.out) { const t = N[d.out[0]], g = node(same ? Lx : Rx, t.cy + (same ? 62 : 0), d.out[2], T, true); s += link(t, g, d.out[1], 0, true) + g.svg; }
      s += N.map((q) => q.svg).join('');
      if (d.closed) s += text(cx, cy + (n === 2 ? 5 : 2), neg % 2 ? 'B' : 'R', { size: 26, weight: 700, anchor: 'middle', fill: neg % 2 ? '#7dd3fc' : '#fcd34d' });
      return s;
    }));
  }
  expectAll('diagrams/causal-loops', made);
}

// ---- pharmacology ----
{
  const mol = new Map(items('molecular-entities/molecular-entities.json').map((m) => [m.id, m])), made = [];
  const conc = (c) => { const [u, k] = c >= 1e-3 ? ['mM', 1e3] : c >= 1e-6 ? ['µM', 1e6] : c >= 1e-9 ? ['nM', 1e9] : ['pM', 1e12]; return `~${+(c * k).toPrecision(1)} ${u}`; };
  for (const [slug, p] of Object.entries(PHARMA)) {
    const id = `MOL-${slug.toUpperCase()}`, m = mol.get(id); if (!m) throw new Error(`unknown ${id}`);
    const file = `pharm-mol-${slug}.svg`; made.push(file);
    const lo = Math.min(...p.agents.map((a) => a[2])) / 300, hi = Math.max(...p.agents.map((a) => a[2])) * 300, x = Array.from({ length: 90 }, (_, i) => 10 ** (Math.log10(lo) + (i / 89) * Math.log10(hi / lo)));
    put(`cards/pharmacology/${file}`, figure({ w: 720, id, title: m.canonicalName, subtitle: m.ionOrLigandSpecificity.replace(/->/g, '→'), bodyH: 250, note: 'Curves are one-site occupancy, c / (c + K), drawn from the approximate value of each agent. Real values vary with subunits, species, voltage and method; check the IUPHAR/BPS Guide to Pharmacology before using them. Educational reference, not medical information.' }, (b, T) => {
      let s = plot({ x: b.x, y: b.y, w: 370, h: 246 }, { curves: p.agents.map(([l, , k]) => ({ label: l, x, y: x.map((c) => (100 * c) / (c + k)) })), logX: true, xLabel: 'concentration (mol/L)', yLabel: 'sites occupied (%)', yRange: [0, 100] }, T), y = b.y + 16; const X = b.x + 392, w = b.w - 396;
      s += text(X, y, 'Agents', { size: 11, weight: 600, fill: T.muted }); y += 20;
      p.agents.forEach(([l, act, k], i) => { s += `<circle cx="${X + 4}" cy="${y - 4}" r="4" fill="${SERIES.dark[i]}"/>` + text(X + 14, y, l, { size: 12, weight: 600, fill: T.text }) + text(X + w, y, conc(k), { size: 11, mono: true, fill: T.sub, anchor: 'end' }) + text(X + 14, y + 14, act, { size: 10.5, fill: T.muted }); y += 32; });
      y += 4; s += text(X, y, 'Where they act', { size: 11, weight: 600, fill: T.muted }); let q = para(X, y + 16, p.site, w, { size: 11, fill: T.sub, lead: 14.5 }); s += q.svg; y = q.y + 6;
      s += text(X, y, 'Effect on the neuron', { size: 11, weight: 600, fill: T.muted }); q = para(X, y + 16, p.effect, w, { size: 11, fill: T.sub, lead: 14.5 }); return s + q.svg;
    }));
  }
  expectAll('cards/pharmacology', made);
}
console.log('derivations', DERIVATIONS.length, 'causal diagrams', Object.keys(LOOPS).length, 'pharmacology', Object.keys(PHARMA).length);
