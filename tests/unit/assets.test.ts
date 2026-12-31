// The files in public/assets: every file is used, names only entries that exist, and the stored runs still match the kernels.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
// @ts-expect-error plain script without types
import { auditAssets } from '../../scripts/audit-assets.mjs';
import type { RunConfig } from '../../src/kernels/core/types';
import { getModel, MODELS } from '../../src/kernels/models';

const ROOT = join(import.meta.dirname, '..', '..'), ASSETS = join(ROOT, 'public', 'assets');
const walk = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const files = walk(ASSETS);

describe('asset files', () => {
  it('every file has a place in the app', () => {
    const r = auditAssets();
    expect(r.problems).toEqual([]);
    expect(r.used).toBe(r.total);
  });

  it('file names differ by more than upper and lower case', () => {
    expect(new Set(files.map((f) => f.toLowerCase())).size).toBe(files.length);
  });

  it('JSON files parse', () => {
    const bad = files.filter((f) => /\.(json|geojson|ipynb)$/.test(f)).filter((f) => { try { JSON.parse(readFileSync(f, 'utf8')); return false; } catch { return true; } });
    expect(bad).toEqual([]);
  });

  it('files name only entries that exist in the registries', () => {
    const ids = new Set(walk(join(ROOT, 'registries')).filter((f) => f.endsWith('.json')).flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/"([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+)"/g)].map((m) => m[1]!)));
    const unknown = files
      // Requirement cards quote the original wording, which has example ids. Flashcards have ids of their own.
      .filter((f) => /\.(json|csv|tsv|svg|txt|md|html|tex|bib|ipynb|xml|py|m)$/.test(f) && !/docs-media\/requirements|flashcards\/json/.test(f))
      .flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/\b(?:MODEL|ANALYTIC|DSET|VAL)-[A-Z0-9]+(?:-[A-Z0-9]+)*\b|\bEXP-\d+\b|\bEQ-\d+\b/g)].filter((m) => !ids.has(m[0])).map((m) => `${f.slice(ASSETS.length + 1)}: ${m[0]}`));
    expect([...new Set(unknown)]).toEqual([]);
  });
});

interface Golden { modelId: string; config: RunConfig; sampleIndex: number[]; time: number[]; series: Record<string, (number | null)[]>; spikeCount?: number; metrics: Record<string, number | null> }

describe('stored runs of the 28 models', () => {
  const golden = files.filter((f) => f.includes('golden-outputs/')).map((f) => JSON.parse(readFileSync(f, 'utf8')) as Golden);
  /** Stored values have 7 digits. */
  const near = (a: number | undefined, b: number | null | undefined) => (Number.isFinite(b) ? Math.abs(a! - b!) <= 1e-5 * Math.max(1, Math.abs(b!)) : !Number.isFinite(a));

  it('there is one for each model', () => { expect(golden.map((g) => g.modelId).sort()).toEqual(MODELS.map((m) => m.id).sort()); });

  for (const g of golden) {
    it(`${g.modelId} gives the stored values`, () => {
      const out = getModel(g.modelId)!.run(g.config);
      const off: string[] = [];
      g.sampleIndex.forEach((i, k) => {
        if (!near(out.t[i], g.time[k])) off.push(`t[${i}]`);
        for (const [name, v] of Object.entries(g.series)) if (!near(out.series[name]?.[i], v[k])) off.push(`${name}[${i}] = ${out.series[name]?.[i]}, stored ${v[k]}`);
      });
      for (const [name, v] of Object.entries(g.metrics)) if (!near(out.metrics[name], v)) off.push(`${name} = ${out.metrics[name]}, stored ${v}`);
      expect(off.slice(0, 5)).toEqual([]);
      if (g.spikeCount !== undefined) expect(out.spikes?.times.length).toBe(g.spikeCount);
    });
  }
});
