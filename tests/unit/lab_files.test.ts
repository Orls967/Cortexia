import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { presetFileStem, readLabFile, toPresetFile } from '../../src/data/labFiles';
import { defaultConfig, hasBlockingIssue, presetConfig, validateConfig } from '../../src/kernels/core/config';
import { makeStimulus } from '../../src/kernels/core/stimulus';
import { DEFAULT_STIMULUS } from '../../src/kernels/core/types';
import { getModel, MODELS } from '../../src/kernels/models';
import { parseSwc, steadyTree } from '../../src/kernels/models/cableTree';

const A = 'public/assets/', json = (p: string): unknown => JSON.parse(readFileSync(A + p, 'utf8'));

describe('setup files of the Lab', () => {
  for (const dir of ['samples/experiments', 'samples/stimuli', 'samples/biophysical-perturbations', 'presets/configs']) {
    it(`reads every file of ${dir} without losing a setting`, () => {
      const files = readdirSync(A + dir).filter((f) => f.endsWith('.json'));
      expect(files.length).toBeGreaterThan(9);
      for (const f of files) {
        const raw = json(`${dir}/${f}`) as { config?: object; runs?: { config: object }[]; controlConfig?: object; perturbedConfig?: object }, file = readLabFile(raw);
        const stored = raw.runs?.map((r) => r.config) ?? (raw.config ? [raw.config] : [raw.controlConfig, raw.perturbedConfig]);
        file.runs.forEach((r, i) => {
          expect(r.config, `${f} run ${i}`).toMatchObject(stored[i]!);
          expect(hasBlockingIssue(validateConfig(getModel(r.modelId), r.config)), `${f} run ${i}`).toBe(false);
        });
      }
    });
  }

  it('has a stored setup that equals each preset', () => {
    for (const m of MODELS) for (const p of m.presets) {
      const r = readLabFile(json(`presets/configs/${presetFileStem(m.id, p.id)}.cortexia.json`)).runs[0]!;
      expect(r.config, `${m.id} ${p.id}`).toEqual(presetConfig(m, p, r.config.seed));
    }
  });

  it('saves and reads its own files, and refuses damaged ones', () => {
    const c = defaultConfig(getModel('MODEL-001'));
    c.params.g_L = 0.42;
    c.stimulus = { ...c.stimulus, kind: 'chirp', endFrequencyHz: 55 };
    expect(readLabFile(JSON.parse(toPresetFile('MODEL-001', c))).runs[0]!.config).toEqual(c);
    expect(() => readLabFile({ format: 'other' })).toThrow(/not a CORTEXIA/);
    expect(() => readLabFile({ format: 'cortexia-workspace-preset', modelId: 'MODEL-099', config: {} })).toThrow(/Unknown model/);
    expect(() => readLabFile({ format: 'cortexia-workspace-preset', modelId: 'MODEL-001', config: { params: { g_L: 'x' } } })).toThrow(/not a number/);
  });
});

describe('new stimulus waveforms', () => {
  const s = { ...DEFAULT_STIMULUS, amplitude: 2, startMs: 0 };
  it('chirp rises from the first to the last frequency', () => {
    const f = makeStimulus({ ...s, kind: 'chirp', durationMs: 2000, frequencyHz: 2, endFrequencyHz: 20 }, 0.1, 2000, 1);
    const ups = (a: number, b: number) => { let n = 0; for (let t = a; t < b; t += 0.1) if (f(t) < 0 && f(t + 0.1) >= 0) n++; return n; };
    expect(ups(0, 2000)).toBeGreaterThanOrEqual(21); // 22 cycles in total: mean of 2 and 20 Hz times 2 s
    expect(ups(0, 2000)).toBeLessThanOrEqual(22);
    expect(ups(1500, 2000)).toBeGreaterThan(3 * ups(0, 500));
  });
  it('burst-train repeats groups of pulses', () => {
    const f = makeStimulus({ ...s, kind: 'burst-train', frequencyHz: 5, pulseCount: 4, pulseIntervalMs: 10, pulseWidthMs: 2 }, 0.1, 1000, 1);
    let n = 0;
    for (let t = 0; t < 1000; t += 0.5) if (f(t) === 2 && (t === 0 || f(t - 0.5) === 0)) n++;
    expect(n).toBe(20);
  });
  it('poisson has the requested mean rate and the same events for the same seed', () => {
    const c = { ...s, kind: 'poisson' as const, frequencyHz: 100, tauMs: 5 }, a = makeStimulus(c, 0.1, 20000, 3), b = makeStimulus(c, 0.1, 20000, 3);
    let sum = 0, n = 0;
    for (let t = 0; t < 20000; t += 0.5) { sum += a(t); n++; expect(a(t)).toBe(b(t)); }
    // Mean of shot noise: rate times area of one event = 0.1/ms × 2 × 5 ms = 1.
    expect(sum / n).toBeGreaterThan(0.9);
    expect(sum / n).toBeLessThan(1.1);
  });
});

describe('steady voltage in a branched cell', () => {
  it('equals the cosh solution in a sealed cylinder', () => {
    const r = 1, n = 100, dx = 10, rows = Array.from({ length: n + 1 }, (_, i) => `${i + 1} 3 0 ${i * dx} 0 ${i ? r : 1e-6} ${i || -1}`), { v, inputMOhm } = steadyTree(parseSwc(rows.join('\n')), 20, 150);
    const lam = Math.sqrt((r * 1e-4 / 2) * (20000 / 150)) * 1e4, L = (n * dx) / lam;
    for (let i = 0; i <= n; i += 10) expect(v[i]!).toBeCloseTo(Math.cosh(L - (i * dx) / lam) / Math.cosh(L), 6);
    const gInf = (Math.PI * (r * 1e-4) ** 2) / (150 * lam * 1e-4);
    expect(inputMOhm).toBeCloseTo(1e-6 / (gInf * Math.tanh(L)), 3);
  });
  it('works for every shape of the library', () => {
    for (const f of readdirSync(`${A}models/swc-compartments`)) {
      const t = parseSwc(readFileSync(`${A}models/swc-compartments/${f}`, 'utf8')), { v } = steadyTree(t, 20, 150);
      t.forEach((x, i) => { if (x.parent >= 0) { expect(v[i]!).toBeLessThanOrEqual(v[x.parent]!); expect(v[i]!).toBeGreaterThan(0); } });
    }
  });
});
