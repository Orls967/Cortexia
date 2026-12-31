import { create } from 'zustand';
import { Rng } from '../kernels/core/prng';
import { getModel } from '../kernels/models';
import { configWith } from '../kernels/core/config';
import { syntheticConnectome68 } from '../kernels/models/graphs';
import type { AnalyticsResultMap } from '../workers/protocol';
import { submitAnalyticsJob } from '../workers/pools';
import type { DataItem } from '../data/importData';

export interface ImportedDatasetMeta {
  id: string;
  title: string;
  kind: 'timeseries' | 'spikes' | 'matrix';
  provenance: 'SYNTHETIC_BENCHMARK' | 'USER_IMPORTED_CSV' | 'USER_IMPORTED_JSON';
  license: string;
  samplingRateHz: number;
  units: string;
  channelNames: string[];
  channelUnits?: string[];
  /** Share of the strongest links used for the network values. */
  keepPercent?: number;
  sampleCount: number;
  notes: string;
}

export interface ImportedDatasetPayload {
  channels?: Float64Array[];
  triggers?: Float64Array;
  /** Time of the first sample in seconds. */
  startS?: number;
  spikes?: { times: Float64Array; ids: Uint32Array; nNeurons: number; durationMs: number; triggersMs?: Float64Array; lfp?: Float64Array; lfpFs?: number };
  matrix?: { weights: Float64Array; n: number; labels: string[] };
}

// Non-reactive BufferRegistry (FRONTEND_ARCHITECTURE §3): keeps large TypedArrays out of Zustand diffs.
const bufferRegistry = new Map<string, ImportedDatasetPayload>();
export function getDatasetPayload(id: string): ImportedDatasetPayload | undefined {
  return bufferRegistry.get(id);
}

function buildBuiltinSyntheticDatasets(): ImportedDatasetMeta[] {
  const metas: ImportedDatasetMeta[] = [];

  // DSET-019: Synthetic EEG chirp + 10 Hz alpha + 40 Hz gamma burst benchmark
  {
    const fs = 500;
    const durationS = 8;
    const n = fs * durationS;
    const rng = new Rng(19);
    const ch0 = new Float64Array(n);
    const ch1 = new Float64Array(n);
    const ch2 = new Float64Array(n);
    const triggers = new Float64Array([1.0 * fs, 2.5 * fs, 4.0 * fs, 5.5 * fs, 7.0 * fs]);
    for (let i = 0; i < n; i++) {
      const t = i / fs;
      const gammaEnv = Math.exp(-0.5 * ((t - 2.65) / 0.25) ** 2) + Math.exp(-0.5 * ((t - 5.65) / 0.25) ** 2);
      const chirpF = 3 + 3.5 * t;
      let erp = 0;
      for (const tr of triggers) {
        const dt = t - tr / fs;
        if (dt >= 0 && dt < 0.6) erp += 18 * Math.sin(2 * Math.PI * 5 * dt) * Math.exp(-dt / 0.14);
      }
      ch0[i] = 22 * Math.sin(2 * Math.PI * 10 * t) + 12 * gammaEnv * Math.sin(2 * Math.PI * 40 * t) + erp + 4.5 * rng.normal();
      ch1[i] = 15 * Math.sin(2 * Math.PI * 10 * t + 0.6) + 10 * Math.sin(2 * Math.PI * chirpF * t) + 0.6 * erp + 4.0 * rng.normal();
      ch2[i] = 18 * Math.sin(2 * Math.PI * 6 * t) + 8 * gammaEnv * Math.sin(2 * Math.PI * 42 * t) + 5.0 * rng.normal();
    }
    bufferRegistry.set('DSET-019', { channels: [ch0, ch1, ch2], triggers });
    metas.push({
      id: 'DSET-019',
      title: 'Synthetic EEG Spectral & Evoked Benchmark (Alpha + Gamma Burst + Chirp)',
      kind: 'timeseries',
      provenance: 'SYNTHETIC_BENCHMARK',
      license: 'CC0-1.0',
      samplingRateHz: fs,
      units: 'uV',
      channelNames: ['Occipital-Oz (synthetic)', 'Frontal-Fz (synthetic)', 'Central-Cz (synthetic)'],
      sampleCount: n,
      notes: 'SYNTHETIC_BENCHMARK: generated analytically for filter, Welch PSD, STFT, Morlet wavelet, and ERP validation.',
    });
  }

  // DSET-020: Synthetic balanced E/I network spike train benchmark (MODEL-021)
  {
    const brunel = getModel('MODEL-021');
    const out = brunel.run(configWith(brunel, { durationMs: 1200, seed: 42 }));
    const sp = out.spikes!;
    bufferRegistry.set('DSET-020', {
      spikes: {
        times: sp.times,
        ids: sp.ids,
        nNeurons: sp.n,
        durationMs: 1200,
        ...(out.series.rate_E ? { lfp: out.series.rate_E, lfpFs: 1000 / Math.max(0.1, out.t[1]! - out.t[0]!) } : {}),
      },
    });
    metas.push({
      id: 'DSET-020',
      title: 'Synthetic Balanced E/I Spiking Network Benchmark (MODEL-021)',
      kind: 'spikes',
      provenance: 'SYNTHETIC_BENCHMARK',
      license: 'CC0-1.0',
      samplingRateHz: 1000,
      units: 'ms (spike timestamps)',
      channelNames: [`E/I Population (${sp.n} neurons)`],
      sampleCount: sp.times.length,
      notes: 'SYNTHETIC_BENCHMARK: simulated spike trains from Brunel (2000) AI regime for raster, ISI, Fano, PSTH, CCG, and synchrony analysis.',
    });
  }

  // DSET-021: Synthetic 68-region connectome benchmark graph
  {
    const g = syntheticConnectome68(42);
    bufferRegistry.set('DSET-021', {
      matrix: {
        weights: g.weights,
        n: g.n,
        labels: g.labels ?? Array.from({ length: g.n }, (_, i) => `R${i + 1}`),
      },
    });
    metas.push({
      id: 'DSET-021',
      title: 'Synthetic 68-Region Cortical Structural Graph (Desikan–Killiany Labels)',
      kind: 'matrix',
      provenance: 'SYNTHETIC_BENCHMARK',
      license: 'CC0-1.0',
      samplingRateHz: 1,
      units: 'coupling weight (a.u.)',
      channelNames: g.labels ?? [],
      sampleCount: g.n * g.n,
      notes: 'SYNTHETIC_BENCHMARK: synthetic exponential-distance graph on Desikan–Killiany labels; not measured tractography.',
    });
  }

  return metas;
}

/** Turns opened data into a dataset of the workspaces. Other kinds (tables, notes, setups) are handled by the import panel. */
export function toDataset(item: DataItem): { meta: ImportedDatasetMeta; payload: ImportedDatasetPayload } | null {
  const base = { id: `USER-${Date.now().toString(36).toUpperCase()}-${(serial += 1)}`, title: item.title, provenance: 'USER_IMPORTED_CSV' as const, license: 'USER_SUPPLIED', notes: item.notes.join(' ') };
  if (item.kind === 'signal') {
    return { meta: { ...base, kind: 'timeseries', samplingRateHz: item.fs, units: item.units[0] ?? 'a.u.', channelUnits: item.units, channelNames: item.names, sampleCount: item.channels[0]!.length }, payload: { channels: item.channels, startS: item.startS, ...(item.triggers ? { triggers: item.triggers } : {}) } };
  }
  if (item.kind === 'spikes') {
    return {
      meta: { ...base, kind: 'spikes', samplingRateHz: 1000, units: 'ms', channelNames: item.units, sampleCount: item.times.length },
      payload: { spikes: { times: item.times, ids: item.ids, nNeurons: item.units.length, durationMs: item.durationMs, ...(item.triggersMs ? { triggersMs: item.triggersMs } : {}), ...(item.stimulus && item.stimulusFs ? { lfp: item.stimulus, lfpFs: item.stimulusFs } : {}) } },
    };
  }
  if (item.kind === 'matrix') {
    const links = item.weights.reduce((k, v) => k + (v > 0 ? 1 : 0), 0) / (item.n * (item.n - 1));
    return { meta: { ...base, kind: 'matrix', samplingRateHz: 1, units: 'weight', channelNames: item.labels, sampleCount: item.n * item.n, keepPercent: item.n >= 20 && links > 0.2 ? 15 : 100 }, payload: { matrix: { weights: item.weights, n: item.n, labels: item.labels } } };
  }
  return null;
}
let serial = 0;

/** Keeps the strongest positive links. Negative links have no meaning for paths and groups. */
export function keepStrongest(weights: Float64Array, n: number, percent: number): Float64Array {
  const w = weights.map((v) => Math.max(0, v));
  if (percent >= 100) return w;
  const limit = Float64Array.from(w.filter((v) => v > 0)).sort().reverse()[Math.max(0, Math.round((percent / 100) * n * (n - 1)) - 1)];
  return limit === undefined ? w : w.map((v) => (v >= limit ? v : 0));
}

export interface SignalOptions {
  filterMode: 'none' | 'lowpass' | 'highpass' | 'bandpass' | 'notch';
  lowHz: number;
  highHz: number;
  order: 2 | 4;
  useFir: boolean;
  demean: boolean;
  detrend: boolean;
  window: 'hann' | 'hamming' | 'rect';
  welchSegLen: number;
  stftWinLen: number;
  waveletCycles: number;
}

/** Makes the settings possible for this recording: cut-offs below half the sampling rate, windows not longer than the signal. */
export function fitSignalOptions(o: SignalOptions, fs: number, n: number): { options: SignalOptions; waveletFreqs: number[]; note: string } {
  const top = 0.45 * fs, power2 = (k: number) => 2 ** Math.floor(Math.log2(Math.max(8, Math.min(k, n)))), high = Math.min(o.highHz, top), low = o.lowHz > 0 && o.lowHz < high ? o.lowHz : high / 50;
  const uses = { low: o.filterMode === 'bandpass' || o.filterMode === 'highpass', high: o.filterMode !== 'none' && o.filterMode !== 'highpass' }, moved = (uses.high && high !== o.highHz) || (uses.low && low !== o.lowHz);
  const from = Math.max(fs > 20 ? 2 : 0, (3 * fs) / n), to = Math.min(top, Math.max(59.5, from * 12)), waveletFreqs = Array.from({ length: 24 }, (_, i) => from + ((to - from) * i) / 23).filter((f) => f > 0 && f < fs / 2);
  return { options: { ...o, lowHz: low, highHz: high, welchSegLen: power2(o.welchSegLen), stftWinLen: power2(o.stftWinLen) }, waveletFreqs, note: moved ? `Cut-offs changed to ${Number(low.toPrecision(3))} and ${Number(high.toPrecision(3))} Hz: this recording has ${fs} samples per second.` : '' };
}

const initialMetas = buildBuiltinSyntheticDatasets();

interface AnalyticsState {
  datasets: ImportedDatasetMeta[];
  activeDatasetId: string;
  activeChannelIdx: number;
  spikeDatasetId: string;
  matrixDatasetId: string;
  keepPercent: number;
  signalNote: string;
  statsInput: { x: string; y: string; from: string };
  signalResult: AnalyticsResultMap['signalSuite'] | null;
  erpResult: AnalyticsResultMap['erp'] | null;
  spikeResult: AnalyticsResultMap['spikeSuite'] | null;
  networkResult: AnalyticsResultMap['networkSuite'] | null;
  statsResult: AnalyticsResultMap['statsSuite'] | null;
  jobStatus: 'IDLE' | 'RUNNING' | 'COMPLETED' | 'ERROR';
  progress: number;
  errorMessage: string | null;

  selectDataset: (id: string, channelIdx?: number) => void;
  /** Adds opened data and makes it the active dataset of its workspace. Returns the workspace, or null when there is none for this kind. */
  addItem: (item: DataItem) => 'signals' | 'spikes' | 'networks' | null;
  attachEvents: (onsetS: number[]) => number;
  setKeepPercent: (percent: number) => void;
  setStatsInput: (x: string, y: string, from?: string) => void;
  runSignalSuite: (opts: SignalOptions) => Promise<void>;
  runSpikeSuite: (opts: { binMs: number; unitA: number; unitB: number }) => Promise<void>;
  runNetworkSuite: (opts: { seed: number; computeSmallWorld: boolean; computeLesion: boolean }) => Promise<void>;
  runStatsSuite: (x: Float64Array, y?: Float64Array, polyDegree?: number) => Promise<void>;
}

export const useAnalyticsStore = create<AnalyticsState>((set, get) => ({
  datasets: initialMetas,
  activeDatasetId: 'DSET-019',
  activeChannelIdx: 0,
  spikeDatasetId: 'DSET-020',
  matrixDatasetId: 'DSET-021',
  keepPercent: 100,
  signalNote: '',
  statsInput: { x: '12.1, 14.3, 13.8, 15.2, 11.9, 14.7, 13.5, 16.0', y: '8.4, 9.1, 7.9, 10.2, 8.8, 9.6, 7.5, 9.0', from: '' },
  signalResult: null,
  erpResult: null,
  spikeResult: null,
  networkResult: null,
  statsResult: null,
  jobStatus: 'IDLE',
  progress: 0,
  errorMessage: null,

  selectDataset: (id, ch = 0) => {
    const d = get().datasets.find((q) => q.id === id);
    if (!d) return;
    if (d.kind === 'spikes') set({ spikeDatasetId: id, spikeResult: null, errorMessage: null });
    else if (d.kind === 'matrix') set({ matrixDatasetId: id, keepPercent: d.keepPercent ?? 100, networkResult: null, errorMessage: null });
    else set({ activeDatasetId: id, activeChannelIdx: ch, signalResult: null, erpResult: null, signalNote: '', errorMessage: null });
  },

  addItem: (item) => {
    const d = toDataset(item);
    if (!d) return null;
    bufferRegistry.set(d.meta.id, d.payload);
    set((s) => ({ datasets: [d.meta, ...s.datasets] }));
    get().selectDataset(d.meta.id);
    return d.meta.kind === 'timeseries' ? 'signals' : d.meta.kind === 'spikes' ? 'spikes' : 'networks';
  },

  attachEvents: (onsetS) => {
    const s = get(), meta = s.datasets.find((d) => d.id === s.activeDatasetId), p = meta && bufferRegistry.get(meta.id);
    if (!meta || !p?.channels) return 0;
    const triggers = Float64Array.from(onsetS.map((t) => Math.round((t - (p.startS ?? 0)) * meta.samplingRateHz)).filter((i) => i >= 0 && i < meta.sampleCount));
    if (triggers.length) { bufferRegistry.set(meta.id, { ...p, triggers }); set({ signalResult: null, erpResult: null }); }
    return triggers.length;
  },

  setKeepPercent: (percent) => set({ keepPercent: Math.min(100, Math.max(1, percent || 1)), networkResult: null }),
  setStatsInput: (x, y, from = '') => set({ statsInput: { x, y, from }, statsResult: null }),

  runSignalSuite: async (opts) => {
    const s = get();
    const meta = s.datasets.find((d) => d.id === s.activeDatasetId && d.kind === 'timeseries')
      ?? s.datasets.find((d) => d.kind === 'timeseries');
    if (!meta) return;
    const payload = bufferRegistry.get(meta.id);
    const ch = payload?.channels?.[Math.min(s.activeChannelIdx, (payload?.channels?.length ?? 1) - 1)];
    if (!ch) return;
    set({ jobStatus: 'RUNNING', progress: 0, errorMessage: null });
    const { options, waveletFreqs, note } = fitSignalOptions(opts, meta.samplingRateHz, ch.length), current = () => get().activeDatasetId === s.activeDatasetId && get().activeChannelIdx === s.activeChannelIdx;
    try {
      const { result } = await submitAnalyticsJob<'signalSuite'>(
        { kind: 'signalSuite', signal: Float64Array.from(ch), fs: meta.samplingRateHz, waveletFreqs, ...options },
        (f) => set({ progress: f }),
      ).promise;
      let erpResult: AnalyticsResultMap['erp'] | null = null;
      if (payload?.triggers && payload.triggers.length > 0) {
        const erp = await submitAnalyticsJob<'erp'>({
          kind: 'erp',
          signal: Float64Array.from(result.filtered),
          fs: meta.samplingRateHz,
          triggers: Float64Array.from(payload.triggers),
          preMs: 150,
          postMs: 500,
        }).promise;
        erpResult = erp.result;
      }
      set({ ...(current() ? { signalResult: result, erpResult, signalNote: note } : {}), jobStatus: 'COMPLETED', progress: 1 });
    } catch (e) {
      set({ jobStatus: 'ERROR', errorMessage: e instanceof Error ? e.message : String(e) });
    }
  },

  runSpikeSuite: async ({ binMs, unitA, unitB }) => {
    const id = get().spikeDatasetId, payload = bufferRegistry.get(id);
    if (!payload?.spikes) return;
    set({ jobStatus: 'RUNNING', progress: 0, errorMessage: null });
    try {
      const sp = payload.spikes;
      const { result } = await submitAnalyticsJob<'spikeSuite'>(
        {
          kind: 'spikeSuite',
          times: Float64Array.from(sp.times),
          ids: Uint32Array.from(sp.ids),
          nNeurons: sp.nNeurons,
          durationMs: sp.durationMs,
          binMs,
          unitA,
          unitB,
          ...(sp.triggersMs ? { triggersMs: Float64Array.from(sp.triggersMs) } : {}),
          ...(sp.lfp ? { lfp: Float64Array.from(sp.lfp), lfpFs: sp.lfpFs } : {}),
        },
        (f) => set({ progress: f }),
      ).promise;
      set({ ...(get().spikeDatasetId === id ? { spikeResult: result } : {}), jobStatus: 'COMPLETED', progress: 1 });
    } catch (e) {
      set({ jobStatus: 'ERROR', errorMessage: e instanceof Error ? e.message : String(e) });
    }
  },

  runNetworkSuite: async ({ seed, computeSmallWorld, computeLesion }) => {
    const id = get().matrixDatasetId, keep = get().keepPercent, payload = bufferRegistry.get(id);
    if (!payload?.matrix) return;
    set({ jobStatus: 'RUNNING', progress: 0, errorMessage: null });
    try {
      const { result } = await submitAnalyticsJob<'networkSuite'>(
        {
          kind: 'networkSuite',
          weights: keepStrongest(payload.matrix.weights, payload.matrix.n, keep),
          n: payload.matrix.n,
          seed,
          computeSmallWorld,
          computeLesion,
        },
        (f) => set({ progress: f }),
      ).promise;
      set({ ...(get().matrixDatasetId === id && get().keepPercent === keep ? { networkResult: result } : {}), jobStatus: 'COMPLETED', progress: 1 });
    } catch (e) {
      set({ jobStatus: 'ERROR', errorMessage: e instanceof Error ? e.message : String(e) });
    }
  },

  runStatsSuite: async (x, y, polyDegree = 1) => {
    set({ jobStatus: 'RUNNING', progress: 0.2, errorMessage: null });
    try {
      const { result } = await submitAnalyticsJob<'statsSuite'>({
        kind: 'statsSuite',
        x: Float64Array.from(x),
        ...(y ? { y: Float64Array.from(y) } : {}),
        polyDegree,
        bootstrapSeed: 42,
      }).promise;
      set({ statsResult: result, jobStatus: 'COMPLETED', progress: 1 });
    } catch (e) {
      set({ jobStatus: 'ERROR', errorMessage: e instanceof Error ? e.message : String(e) });
    }
  },
}));
