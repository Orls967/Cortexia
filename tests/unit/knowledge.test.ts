import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COMPILED } from '../../src/data/datasetOrigin';
import { nodeIcon, relationFile, relationIcon } from '../../src/data/graphWords';
import { fillTemplate, metricLabel, plotSvg, resultRows, setupRows, type PublicationInput } from '../../src/data/publication';
import { configWith, presetConfig } from '../../src/kernels/core/config';
import { getModel } from '../../src/kernels/models';
import { VALIDATION_CASES } from '../../src/kernels/validation/cases';
import { useResearchStore } from '../../src/stores/researchStore';

const A = 'public/assets/', read = (p: string) => readFileSync(p, 'utf8'), json = <T>(p: string) => JSON.parse(read(p)) as T;
const files = (d: string) => readdirSync(A + d);
interface Kg { relTypes: string[]; categories: string[]; nodes: [string, string, number, string][]; edges: number[][] }
const kg = json<Kg>('public/data/kg.json');
const ids = new Set(json<{ entities: [string][] }>('public/data/index.json').entities.map((e) => e[0]));

describe('knowledge library files', () => {
  it('exports the whole graph in every format', () => {
    const count = (f: string, re: RegExp) => read(`${A}exports/kg-and-bib/${f}`).match(re)?.length ?? 0;
    expect(count('cortexia-kg.graphml', /<node /g)).toBe(kg.nodes.length);
    expect(count('cortexia-kg.graphml', /<edge /g)).toBe(kg.edges.length);
    expect(count('cortexia-kg.gexf', /<node /g)).toBe(kg.nodes.length);
    expect(count('cortexia-kg.gexf', /<edge /g)).toBe(kg.edges.length);
    expect(read(`${A}exports/kg-and-bib/cortexia-kg-edges.csv`).trim().split('\n')).toHaveLength(kg.edges.length + 1);
  });

  it('has an icon for every kind of entry and link, and lists every link once', () => {
    for (const c of kg.categories) expect(read(A + nodeIcon(c))).toContain('<svg');
    let total = 0;
    for (const t of kg.relTypes) { expect(read(A + relationIcon(t))).toContain('<svg'); total += json<{ edges: unknown[] }>(`${A}${relationFile(t)}.json`).edges.length; }
    expect(total).toBe(kg.edges.length);
  });

  it('says correctly which datasets come from publications', () => {
    for (const f of files('samples/datasets-preview')) {
      const id = f.slice(8, -5).toUpperCase(), { origin } = json<{ origin: string }>(`${A}samples/datasets-preview/${f}`);
      expect(COMPILED.has(id), id).toBe(/^(Reference table compiled|Gene list)/.test(origin));
    }
  });

  it('has a glossary card for every term', () => {
    const terms = json<{ term: string; card: string }[]>('public/data/glossary.json');
    expect(terms.length).toBeGreaterThan(30);
    for (const t of terms) expect(read(A + t.card), t.term).toContain('<svg');
  });

  it('describes interface contracts whose entries exist', () => {
    const list = files('config/uces-contracts').map((f) => json<{ uiEntityClass: string; targetRegistryPrefix: string; tiers: { inspector: boolean } }>(`${A}config/uces-contracts/${f}`));
    expect(list).toHaveLength(17);
    for (const c of list) { expect(c.tiers.inspector, c.uiEntityClass).toBe(true); expect([...ids].some((id) => id.startsWith(c.targetRegistryPrefix)), c.targetRegistryPrefix).toBe(true); }
  });

  it('stores the validation results that the kernels give now', () => {
    for (const vc of VALIDATION_CASES) {
      const spec = json<{ checks: { label: string; passed: boolean; measured: string }[] }>(`${A}validation/specs/${vc.id.toLowerCase()}.spec.json`), now = vc.run();
      expect(spec.checks.map((c) => [c.label, c.passed]), vc.id).toEqual(now.checks.map((c) => [c.label, c.passed]));
    }
  }, 120_000);
});

describe('starter runs and worksheets', () => {
  for (const f of [...files('samples/bundles').map((x) => `samples/bundles/${x}`), ...files('samples/notebooks').filter((x) => x.endsWith('.json')).map((x) => `samples/notebooks/${x}`)]) {
    it(`opens ${f.split('/').pop()}`, () => {
      const got = useResearchStore.getState().importBundleJson(read(A + f)), raw = json<{ notebooks: { linkedEntityIds?: string[] }[]; runs: { modelId: string }[] }>(A + f);
      expect(got.importedNotebooks).toBeGreaterThan(0);
      for (const id of raw.notebooks.flatMap((n) => n.linkedEntityIds ?? [])) expect(ids.has(id), id).toBe(true);
      for (const r of raw.runs) expect(() => getModel(r.modelId)).not.toThrow();
    });
  }
});

describe('publication templates', () => {
  const model = getModel('MODEL-001')!, config = presetConfig(model, model.presets[0]!), output = model.run(configWith(model, { ...config, durationMs: 60 }));
  const input: PublicationInput = {
    title: 'Sodium & potassium: 50% <less>', author: 'A. Reader', question: 'Does it fire?', conclusion: 'It fires_once.', limits: 'One point in space.', date: '2027-01-01', link: 'https://example.org/lab', reference: 'Hodgkin (1952).', model, output,
    run: { runId: 'RUN-1', createdAt: '2027-01-01T00:00:00Z', modelId: model.id, modelName: model.name, config, metrics: output.metrics } as unknown as PublicationInput['run'],
  };
  const text = files('templates/publication').filter((f) => /\.(md|qmd|Rmd|tex|html)$/.test(f));

  it('fills every text template completely', () => {
    expect(text).toHaveLength(7);
    for (const f of text) {
      const out = fillTemplate(f, read(`${A}templates/publication/${f}`), input, 'body{}');
      expect(out, f).not.toMatch(/\{\{[A-Z]+\}\}/);
      expect(out, f).toContain('Does it fire?');
      for (const [label] of resultRows(input).slice(0, 2)) if (/^[\w ]+$/.test(label)) expect(out, f).toContain(label);
    }
  });

  it('escapes text for LaTeX and HTML', () => {
    const tex = fillTemplate('a.tex', '{{TITLE}} {{CONCLUSION}}', input), html = fillTemplate('a.html', '{{TITLE}}', input);
    expect(tex).toBe('Sodium \\& potassium: 50\\% <less> It fires\\_once.');
    expect(html).toBe('Sodium &amp; potassium: 50% &lt;less&gt;');
  });

  it('keeps the peak of a spike when it draws a long trace', () => {
    const x = Float64Array.from({ length: 20_000 }, (_, i) => i), y = Float64Array.from(x, (v) => (v === 12_345 ? 100 : 0));
    const svg = plotSvg({ label: 'V', xLabel: 'Time (ms)', x, y }, [0, 0, 500, 200], 8, '#000', '#00f'), ys = [...svg.split('stroke-linejoin')[0]!.matchAll(/[ML]([\d.]+) ([\d.]+)(?=L|")/g)].map((m) => Number(m[2]));
    expect(Math.max(...ys) - Math.min(...ys)).toBeGreaterThan(100);
    expect(svg).not.toContain('NaN');
  });

  it('writes settings and results in words', () => {
    expect(metricLabel('meanRateEHz')).toBe('Mean rate E (Hz)');
    expect(setupRows(input).find((r) => r[0] === 'Time step')?.[1]).toMatch(/ms$/);
  });
});
