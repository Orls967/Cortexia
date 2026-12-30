// illustrations/digital-twin/twin-exp0xx-*.svg: the stages of each Digital Twin, read from src/kernels/twin/pipelines.ts.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, withKernels } from './kernels.mjs';
import { arrow } from './plates.mjs';
import { DARK as T, figure, para, text, wrap } from './svg.mjs';

const FILES = { 'EXP-040': 'twin-exp040-excitability-ping', 'EXP-041': 'twin-exp041-stdp-recall', 'EXP-042': 'twin-exp042-connectome-plv' };
const C = { MECHANISTIC: '#10b981', CONCEPTUAL: '#f59e0b' };
await withKernels(async (K) => {
  const { TWINS } = await K.load('/src/kernels/twin/pipelines.ts');
  for (const t of TWINS) {
    const W = 1000, n = t.stages.length, gap = 26, w = (W - 40 - gap * (n - 1)) / n;
    const rows = t.stages.map((s) => ({ s, out: wrap(s.output, 12, w - 24), title: wrap(s.title, 14, w - 24, false, true), src: wrap(s.input, 12, w - 24) }));
    const h = 96 + Math.max(...rows.map((x) => x.title.length * 18 + (x.out.length + x.src.length) * 16));
    writeFileSync(join(ASSETS, 'illustrations/digital-twin', `${FILES[t.id]}.svg`), figure({ w: W, id: t.id, title: t.title.replaceAll('->', '→'), subtitle: 'Each box hands its result to the next one.', note: 'Green: calculated from the box before. Orange, dashed: an interpretation, not a calculation.', bodyH: h + 12, label: `${t.id}: ${t.stages.map((s) => s.title).join(', then ')}` }, ({ y: y0 }) => rows.map(({ s, out, title, src }, i) => {
      const x = 20 + i * (w + gap), c = C[s.coupling];
      let y = y0 + 24, b = `<rect x="${x}" y="${y0}" width="${w}" height="${h}" rx="10" fill="${T.panel}" stroke="${c}" stroke-width="1.6"${s.coupling === 'CONCEPTUAL' ? ' stroke-dasharray="6 5"' : ''}/>${text(x + 12, y, `${s.index} · ${s.tier}`, { size: 12, fill: c, weight: 600 })}`;
      y += 24; b += para(x + 12, y, s.title, w - 24, { size: 14, weight: 600, lead: 18 }).svg; y += title.length * 18 + 4;
      for (const [k, v, l] of [['In', s.input, src], ['Out', s.output, out]]) { b += text(x + 12, y, k, { size: 11, fill: T.muted }); y += 16; b += para(x + 12, y, v, w - 24, { size: 12, fill: T.sub, lead: 16 }).svg; y += l.length * 16 + 4; }
      return b + (i ? arrow([[x - gap + 2, y0 + h / 2], [x - 3, y0 + h / 2]], c) : '');
    }).join('')));
  }
  console.log(TWINS.length, 'pipelines');
});
