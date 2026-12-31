// Reads the setup files of the Lab: experiments, stimulus protocols, presets and perturbations. Unknown keys are dropped and wrong values are refused.
import { defaultConfig } from '../kernels/core/config';
import type { RunConfig, StimulusConfig, StimulusKind } from '../kernels/core/types';
import { getModel, MODELS } from '../kernels/models';

export interface LabRun { label: string; modelId: string; config: RunConfig }
export interface LabFile { title: string; note: string; runs: LabRun[] }

const KINDS: StimulusKind[] = ['none', 'step', 'pulse-train', 'ramp', 'sine', 'chirp', 'burst-train', 'ou-noise', 'poisson'];
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const text = (v: unknown, fallback: string) => (typeof v === 'string' ? v : fallback);

function numbers<T extends object>(base: T, from: unknown, what: string): T {
  const out = { ...base } as Record<string, unknown>;
  if (!isObj(from)) return base;
  for (const [k, v] of Object.entries(from)) {
    if (!(k in out) || typeof out[k] !== 'number') continue;
    if (typeof v !== 'number' || !Number.isFinite(v)) throw new Error(`${what} “${k}” is not a number.`);
    out[k] = v;
  }
  return out as T;
}

export function readRunConfig(modelId: unknown, raw: unknown): { modelId: string; config: RunConfig } {
  if (typeof modelId !== 'string' || !MODELS.some((m) => m.id === modelId)) throw new Error(`Unknown model: ${String(modelId)}.`);
  if (!isObj(raw)) throw new Error('The file has no settings for the model.');
  const model = getModel(modelId), base = defaultConfig(model);
  const params = numbers(Object.fromEntries(model.params.map((p) => [p.key, base.params[p.key] ?? p.default])), raw.params, 'Parameter');
  const initial = numbers(base.initial, raw.initial, 'Start value');
  const s = isObj(raw.stimulus) ? raw.stimulus : {};
  const stimulus: StimulusConfig = numbers(typeof s.endFrequencyHz === 'number' ? { ...base.stimulus, endFrequencyHz: 0 } : base.stimulus, s, 'Stimulus value');
  if (s.kind !== undefined) {
    if (!KINDS.includes(s.kind as StimulusKind)) throw new Error(`Unknown stimulus: ${String(s.kind)}.`);
    stimulus.kind = s.kind as StimulusKind;
  }
  const run = numbers({ dtMs: base.dtMs, durationMs: base.durationMs, seed: base.seed }, raw, 'Setting');
  const solver = model.solvers.find((x) => x === raw.solver) ?? base.solver;
  return { modelId, config: { ...base, params, initial, stimulus, ...run, solver } };
}

/** Accepts every setup format of the platform. Throws an error with a readable message for anything else. */
export function readLabFile(json: unknown): LabFile {
  if (!isObj(json)) throw new Error('This is not a CORTEXIA setup file.');
  const title = text(json.title, text(json.label, 'Setup'));
  if (json.format === 'cortexia-experiment' && Array.isArray(json.runs)) {
    return { title, note: text(json.question, ''), runs: json.runs.map((r: unknown, i) => { if (!isObj(r)) throw new Error('A run in this file is damaged.'); return { label: text(r.label, `Run ${i + 1}`), ...readRunConfig(r.modelId, r.config) }; }) };
  }
  if (json.format === 'cortexia-workspace-preset') return { title, note: text(json.description, ''), runs: [{ label: title, ...readRunConfig(json.modelId, json.config ?? json.numerical) }] };
  if (json.format === 'cortexia-perturbation') {
    return { title, note: text(json.explanation, ''), runs: [{ label: 'Normal', ...readRunConfig(json.targetModelId, json.controlConfig) }, { label: 'Changed', ...readRunConfig(json.targetModelId, json.perturbedConfig) }] };
  }
  throw new Error('This is not a CORTEXIA setup file. Expected an experiment, a preset or a perturbation.');
}

/** The current setup in the format of the preset files, so it can be imported again. */
export function toPresetFile(modelId: string, config: RunConfig): string {
  const m = getModel(modelId);
  return JSON.stringify({ format: 'cortexia-workspace-preset', schemaVersion: '1.1.0', modelId, modelName: m.name, presetId: 'custom', label: `${m.name}, own setup`, description: '', config }, null, 1);
}

export function saveFile(name: string, content: string, type = 'application/json') {
  const url = URL.createObjectURL(new Blob([content], { type })), a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export const presetFileStem = (modelId: string, presetId: string) => `preset-${modelId}-${presetId}`.toLowerCase().replaceAll('_', '-');
export const presetThumb = (modelId: string, presetId: string) => `presets/thumbnails/${modelId.toLowerCase()}--${presetId.toLowerCase().replaceAll('_', '-')}.svg`;
