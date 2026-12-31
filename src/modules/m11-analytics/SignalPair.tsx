import { useMemo, useState } from 'react';
import { CurvePlot } from '../../components/charts/CurvePlot';
import { butterworthFilter } from '../../kernels/analytics/filters';
import { coherence, phaseLockingValue } from '../../kernels/analytics/spikes';

const BANDS = [['Theta, 4 to 8 Hz', 4, 8], ['Alpha, 8 to 13 Hz', 8, 13], ['Beta, 13 to 30 Hz', 13, 30], ['Gamma, 30 to 60 Hz', 30, 60]] as const;
const MAX = 20000;

function compare(a: Float64Array, b: Float64Array, fs: number, band: number) {
  const x = a.subarray(0, MAX), y = b.subarray(0, MAX), [, f1, f2] = BANDS[band]!, usable = f2 < 0.45 * fs && x.length > (6 * fs) / f1, c = coherence(x, y, fs, 2 ** Math.round(Math.log2(Math.max(16, Math.min(fs, x.length / 4)))));
  const cut = (s: Float64Array) => butterworthFilter(s, fs, { kind: 'bandpass', f1, f2, order: 4 });
  return { c, lock: usable ? phaseLockingValue(cut(x), cut(y)) : null };
}

/** Agreement of two channels: per frequency (coherence) and in one band (phase locking). */
export function SignalPair({ channels, names, fs, active }: { channels: Float64Array[]; names: string[]; fs: number; active: number }) {
  const [other, setOther] = useState(active === 1 ? 0 : 1), [band, setBand] = useState(1);
  const b = other === active || other >= channels.length ? (active + 1) % channels.length : other, xs = channels[active], ys = channels[b];
  const r = useMemo(() => (xs && ys ? compare(xs, ys, fs, band) : null), [xs, ys, fs, band]);
  if (!r) return null;
  return (
    <section className="cx-card cx-atlas" aria-labelledby="pair-title">
      <h2 id="pair-title">Do two channels swing together?</h2>
      <div className="cx-studio-selects">
        <label>{names[active]} with<select className="cx-select" value={b} onChange={(e) => setOther(Number(e.target.value))}>{names.map((n, i) => (i === active ? null : <option key={i} value={i}>{n}</option>))}</select></label>
        <label>Rhythm<select className="cx-select" value={band} onChange={(e) => setBand(Number(e.target.value))}>{BANDS.map(([n], i) => <option key={n} value={i}>{n}</option>)}</select></label>
      </div>
      <p>{r.lock ? <>Phase locking in this rhythm: <strong className="tabular">{r.lock.plv.toFixed(2)}</strong> (0 is random, 1 is fixed), mean phase difference <strong className="tabular">{((r.lock.meanPhaseDiff * 180) / Math.PI).toFixed(0)}°</strong>.</> : 'This recording is too short or has too few samples per second for this rhythm.'}</p>
      <CurvePlot title={`Coherence, ${r.c.segments} pieces`} xLabel="frequency (Hz)" yLabel="coherence" curves={[{ key: 'coh', label: 'Coherence', curve: { x: r.c.freq, y: r.c.coherence } }]} />
      <p className="cx-note">Two electrodes that pick up the same source also agree. Few pieces give high values by chance. Raw channels are compared, before your filter.</p>
    </section>
  );
}
