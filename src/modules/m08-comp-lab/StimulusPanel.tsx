import { useMemo } from 'react';
import { makeStimulus } from '../../kernels/core/stimulus';
import type { RunConfig, StimulusConfig, StimulusKind, StimulusSpec } from '../../kernels/core/types';

const NAMES: Record<StimulusKind, string> = { none: 'None', step: 'Step', 'pulse-train': 'Pulses', ramp: 'Ramp', sine: 'Sine wave', chirp: 'Chirp (rising tone)', 'burst-train': 'Bursts', 'ou-noise': 'Coloured noise', poisson: 'Random events' };
type Field = Exclude<keyof StimulusConfig, 'kind'>;
const F: Record<Field, (unit: string, time: string) => string> = {
  amplitude: (u) => `Amplitude (${u})`, baseline: (u) => `Baseline (${u})`, startMs: (_, t) => `Start (${t})`, durationMs: (_, t) => `Length (${t})`, pulseWidthMs: (_, t) => `Pulse width (${t})`, pulseIntervalMs: (_, t) => `Pulse interval (${t})`,
  pulseCount: () => 'Pulses', laterPulseScale: () => 'Later pulses ×', frequencyHz: () => 'Frequency (Hz)', endFrequencyHz: () => 'End frequency (Hz)', sigma: (u) => `Spread (${u})`, tauMs: (_, t) => `Time constant (${t})`,
};
const FIELDS: Record<StimulusKind, Field[]> = {
  none: ['baseline'], step: ['amplitude', 'baseline', 'startMs', 'durationMs'], 'pulse-train': ['amplitude', 'startMs', 'pulseWidthMs', 'pulseIntervalMs', 'pulseCount', 'laterPulseScale'], ramp: ['amplitude', 'startMs', 'durationMs'],
  sine: ['amplitude', 'startMs', 'durationMs', 'frequencyHz'], chirp: ['amplitude', 'startMs', 'durationMs', 'frequencyHz', 'endFrequencyHz'], 'burst-train': ['amplitude', 'startMs', 'durationMs', 'pulseWidthMs', 'pulseIntervalMs', 'pulseCount', 'frequencyHz'],
  'ou-noise': ['amplitude', 'startMs', 'durationMs', 'sigma', 'tauMs'], poisson: ['amplitude', 'startMs', 'durationMs', 'frequencyHz', 'tauMs'],
};
const FOREVER = 1e8;

/** Waveform, its settings and a drawing of the current that the run will really use. */
export function StimulusPanel({ spec, config, time, onChange }: { spec: StimulusSpec; config: RunConfig; time: string; onChange: (p: Partial<StimulusConfig>) => void }) {
  const s = config.stimulus;
  const path = useMemo(() => {
    const T = config.durationMs, n = 600;
    if (!(T > 0) || !(config.dtMs > 0) || T / config.dtMs > 2e6) return null;
    const f = makeStimulus(s, config.dtMs, T, config.seed), y = Array.from({ length: n }, (_, i) => f((i / (n - 1)) * T));
    const lo = Math.min(0, ...y), hi = Math.max(0, ...y), k = 42 / (hi - lo || 1), py = (v: number) => 47 - (v - lo) * k;
    return { d: y.map((v, i) => `${i ? 'L' : 'M'}${((i / (n - 1)) * 300).toFixed(1)} ${py(v).toFixed(1)}`).join(''), zero: py(0), lo, hi };
  }, [s, config.durationMs, config.dtMs, config.seed]);
  return (
    <div className="cx-subpanel">
      <div className="cx-subhead">Stimulus: {spec.label} ({spec.unit})</div>
      <div className="cx-fields">
        <label>Waveform
          <select className="cx-select" value={s.kind} onChange={(e) => onChange({ kind: e.target.value as StimulusKind })}>{spec.kinds.map((k) => <option key={k} value={k}>{NAMES[k]}</option>)}</select>
        </label>
        {FIELDS[s.kind].map((f) => {
          const v = f === 'endFrequencyHz' ? s.endFrequencyHz ?? s.frequencyHz : s[f] ?? 0, open = f === 'durationMs' && v >= FOREVER;
          return <label key={f}>{F[f](spec.unit, time)}<input type="number" className="cx-input tabular" value={open ? '' : v} placeholder={open ? 'to the end' : undefined} onChange={(e) => onChange({ [f]: e.target.value === '' && f === 'durationMs' ? 1e9 : f === 'pulseCount' ? Math.max(0, Math.round(Number(e.target.value))) : Number(e.target.value) })} /></label>;
        })}
      </div>
      {path && (
        <svg viewBox="0 0 300 52" className="cx-stim" role="img" aria-label={`${NAMES[s.kind]} over the run, from ${path.lo.toPrecision(3)} to ${path.hi.toPrecision(3)} ${spec.unit}`} preserveAspectRatio="none">
          <line x1={0} x2={300} y1={path.zero} y2={path.zero} /><path d={path.d} />
        </svg>
      )}
    </div>
  );
}
