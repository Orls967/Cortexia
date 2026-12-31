import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readDataFile, splitUnit, type DataItem, type DataKind } from '../../src/data/importData';

const dir = join(process.cwd(), 'public/assets/samples'), open = (f: string) => readDataFile(readFileSync(join(dir, f), 'utf8'), f.slice(f.lastIndexOf('/') + 1));
const as = <K extends DataKind>(i: DataItem | undefined, kind: K) => { if (i?.kind !== kind) throw new Error(`expected ${kind}, got ${i?.kind}`); return i as Extract<DataItem, { kind: K }>; };
const VALID: Record<string, DataKind> = {
  'valid-1ch-spike-1khz.csv': 'signal', 'valid-32ch-eeg-mini-epoch.csv': 'signal', 'valid-adjacency-list-16node.json': 'matrix', 'valid-bids-channels-mirror.json': 'table', 'valid-commented-header-eeg.csv': 'signal', 'valid-erp-epoch-tensor-10trial.json': 'signal', 'valid-fi-curve-summary.csv': 'table', 'valid-irregular-timestamps.csv': 'signal',
  'valid-microvolt-negative-erp.csv': 'signal', 'valid-psychometric-rt-trials.csv': 'table', 'valid-sorted-multiunit-clusters.json': 'table', 'valid-sparse-spike-events.csv': 'spikes', 'valid-sweep-grid-5x5.json': 'grid', 'valid-uces-annotation-note.json': 'note', 'valid-user-session.cortexia.json': 'setup', 'valid-weighted-directed-connectome.json': 'matrix',
};
const INVALID: Record<string, RegExp> = {
  'invalid-cyclic-tree.swc': /loop/, 'invalid-empty-header.csv': /names of the columns/, 'invalid-envelope-exceeded-snn.cortexia.json': /limited to|solver steps|at least/, 'invalid-missing-modelid.cortexia.json': /Unknown model/, 'invalid-nan-voltage.csv': /not numbers/, 'invalid-negative-dt.cortexia.json': /must be positive/, 'invalid-non-square-matrix.json': /square/, 'invalid-ragged-columns.csv': /Row 3 has 2 columns, expected 3/,
};

describe('importer', () => {
  it('covers every test file', () => { expect([...Object.keys(VALID), ...Object.keys(INVALID)].sort()).toEqual(readdirSync(join(dir, 'importer-fixtures')).sort()); });
  for (const [f, kind] of Object.entries(VALID)) it(`opens ${f}`, () => { const items = open(`importer-fixtures/${f}`); expect(items).toHaveLength(1); expect(items[0]!.kind).toBe(kind); });
  for (const [f, message] of Object.entries(INVALID)) it(`refuses ${f}`, () => { expect(() => open(`importer-fixtures/${f}`)).toThrow(message); });

  it('reads sampling rate and units from the file', () => {
    const a = as(open('csv/sample-eeg-alpha-eyes-closed-open.csv')[0], 'signal'); expect(a.fs).toBe(256); expect(a.units).toEqual(['uV', 'uV']); expect(a.names[0]).toBe('O1 eyes closed');
    expect(as(open('csv/sample-patchclamp-hh-ap-train.csv')[0], 'signal').fs).toBe(10000);
    expect(as(open('recordings/rec-ephys-hh-voltage-clamp-steps.csv')[0], 'signal').units[0]).toBe('uA/cm2');
    expect(splitUnit('Cz_uV')).toEqual({ name: 'Cz', unit: 'uV' }); expect(splitUnit('V')).toEqual({ name: 'V', unit: '' });
  });
  it('resamples uneven time steps and says so', () => {
    const n = 200, u = (i: number) => (i + 0.4 * Math.sin(i * 7.3)) / 100, text = `time_s,x\n${Array.from({ length: n }, (_, i) => `${u(i * 1.3).toFixed(6)},${Math.sin(2 * Math.PI * u(i * 1.3)).toFixed(6)}`).join('\n')}`;
    const s = as(readDataFile(text, 'a.csv')[0], 'signal'); s.channels[0]!.forEach((v, i) => expect(v).toBeCloseTo(Math.sin(2 * Math.PI * (s.startS + i / s.fs)), 1));
    expect(as(open('importer-fixtures/valid-irregular-timestamps.csv')[0], 'signal').notes.join(' ')).toMatch(/uneven/);
  });
  it('fills single gaps and reports them', () => { const s = as(open('csv/sample-edgecase-malformed-nan.csv')[0], 'signal'); expect(s.channels[0]!.every(Number.isFinite)).toBe(true); expect(s.notes.join(' ')).toMatch(/1 missing value/); });
  it('groups spikes by neuron', () => { const s = as(open('recordings/rec-ephys-striatal-burst-train.csv')[0], 'spikes'); expect(s.units[0]).toBe('MSN-01'); expect(s.times).toEqual(Float64Array.from(s.times).sort()); });
  it('reads events next to a signal', () => { const s = as(open('csv/sample-erp-p100-n170-synthetic.csv')[0], 'signal'); expect(s.triggers).toHaveLength(6); });
  it('opens every sample, recording, BIDS file and all 26 test signals', () => {
    for (const d of ['csv', 'recordings', 'bids', 'analytics-groundtruth']) for (const f of readdirSync(join(dir, d))) { const items = open(`${d}/${f}`); expect(items.length, f).toBeGreaterThan(0); if (/connectome.*(fc|plv|dfc)/.test(f)) expect(items[0]!.kind, f).toBe('matrix'); }
    expect(open('recordings/rec-connectome-dk68-dynamic-dfc.json')).toHaveLength(6);
  });
  it('refuses a wrong sampling rate', () => { expect(() => readDataFile('a,b\n1,2\n3,4\n5,6', 'x.csv', { fs: -1 })).toThrow(/positive/); });
});
