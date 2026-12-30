import { useEffect, useMemo, useState } from 'react';
import { TraceCanvasPlot } from '../../components/charts/TraceCanvasPlot';
import { formatNum } from '../../components/charts/palette';
import { AssetIcon } from '../../components/media/AssetIcon';
import { parseTable } from '../../components/media/DataPreview';
import { useLoaded } from '../../components/media/useLoaded';
import { loadAssetText } from '../../data/assets';
import { presetFileStem } from '../../data/labFiles';
import type { ModelDefinition, ModelOutput } from '../../kernels/core/types';

const icon = (n: string) => <AssetIcon path={`icons/lab-toolbar/tb-${n}.svg`} size={14} />;

function overlay(data: ReturnType<typeof parseTable>, k: string, output: ModelOutput) {
  const at = data.header.indexOf(k), n = output.t.length, y = output.series[k]!, tEnd = output.t[n - 1]!, x = new Float64Array(n), old = new Float64Array(n);
  const rt = data.rows.map((r) => Number(r[0])), rv = data.rows.map((r) => Number(r[at]));
  let j = 0, worst = 0, sq = 0, m = 0;
  for (let i = 0; i < n; i++) {
    const t = output.t[i]!;
    x[i] = t;
    while (j < rt.length - 2 && rt[j + 1]! < t) j++;
    const f = (t - rt[j]!) / (rt[j + 1]! - rt[j]! || 1);
    old[i] = t > rt.at(-1)! + 1e-6 ? NaN : rv[j]! + (rv[j + 1]! - rv[j]!) * Math.min(1, Math.max(0, f));
  }
  // Compare at the stored sample times, where the reference is exact.
  let q = 0;
  rt.forEach((t, i) => { if (t > tEnd) return; while (q < n - 2 && output.t[q + 1]! < t) q++; const f = (t - output.t[q]!) / (output.t[q + 1]! - output.t[q]! || 1), v = y[q]! + (y[q + 1]! - y[q]!) * Math.min(1, Math.max(0, f)), e = Math.abs(v - rv[i]!); worst = Math.max(worst, e); sq += e * e; m++; });
  return { x, old, y, worst, rms: Math.sqrt(sq / Math.max(1, m)) };
}

/** Lays the run over the stored run of a preset, so a change of a parameter shows directly. */
function Compare({ model, output, preset }: { model: ModelDefinition; output: ModelOutput; preset: string | null }) {
  const [picked, setPicked] = useState<string | null>(null);
  const ref = picked ?? preset ?? model.presets[0]?.id ?? '', path = `samples/preset-traces/${presetFileStem(model.id, ref)}.trace.csv`;
  const { data, error } = useLoaded(path, () => loadAssetText(path).then((t) => parseTable(t, ',')));
  const names = (data?.header ?? []).slice(1).filter((h) => output.series[h]);
  const [key, setKey] = useState('');
  const k = names.includes(key) ? key : names[0];
  const res = data && k ? overlay(data, k, output) : null;
  return (
    <div className="cx-atlas">
      <div className="cx-library-groups">
        <label className="cx-chooser">Compare with<select className="cx-select" value={ref} onChange={(e) => setPicked(e.target.value)}>{model.presets.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}</select></label>
        {names.length > 1 && <label className="cx-chooser">Curve<select className="cx-select" value={k ?? ''} onChange={(e) => setKey(e.target.value)}>{names.map((n) => <option key={n} value={n}>{n}</option>)}</select></label>}
      </div>
      {error && <div className="cx-banner cx-banner-rose">{error}</div>}
      {data && !k && <div className="cx-banner">This model stores its spikes, not a curve over time, so there is nothing to lay over it.</div>}
      {res && k && (
        <>
          <TraceCanvasPlot title={`${k}: your run and the stored preset`} x={res.x} xLabel={`time (${model.timeUnit ?? 'ms'})`} series={[{ key: 'now', label: 'Your run', data: res.y }, { key: 'ref', label: 'Stored preset', data: res.old, dashed: true }]} height={210} />
          <p aria-live="polite">Typical difference <strong className="tabular">{formatNum(res.rms)}</strong>, largest <strong className="tabular">{formatNum(res.worst)}</strong>.</p>
        </>
      )}
    </div>
  );
}

/** Plays the run again at a readable speed and shows the value of every curve at that moment. */
function Replay({ output, unit }: { output: ModelOutput; unit: string }) {
  const n = output.t.length, keys = Object.keys(output.series);
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(false);
  const [slow, setSlow] = useState(false);
  const [loop, setLoop] = useState(true);
  const [key, setKey] = useState(keys[0] ?? '');
  const k = keys.includes(key) ? key : keys[0]!, y = output.series[k]!, at = Math.min(i, n - 1);
  useEffect(() => {
    if (!play) return;
    const step = Math.max(1, Math.round(n / (slow ? 960 : 240)));
    const id = setInterval(() => setI((v) => (v + step < n ? v + step : loop ? 0 : n - 1)), 40);
    return () => clearInterval(id);
  }, [play, slow, loop, n]);
  const ended = play && !loop && at >= n - 1;
  const g = useMemo(() => {
    let lo = Infinity, hi = -Infinity;
    for (let j = 0; j < n; j++) { const v = y[j]!; if (v < lo) lo = v; if (v > hi) hi = v; }
    // Two points per pixel column keep narrow spikes visible.
    const cols = Math.min(n, 600), out: string[] = [], py = (v: number) => (74 - ((v - lo) / (hi - lo || 1)) * 68).toFixed(1);
    for (let c = 0; c < cols; c++) { const a = Math.floor((c / cols) * n), b = Math.max(a + 1, Math.floor(((c + 1) / cols) * n)); let l = Infinity, h = -Infinity; for (let j = a; j < b; j++) { const v = y[j]!; if (v < l) l = v; if (v > h) h = v; } out.push(`${((c / (cols - 1 || 1)) * 600).toFixed(1)} ${py(l)}`, `${((c / (cols - 1 || 1)) * 600).toFixed(1)} ${py(h)}`); }
    return { d: `M${out.join('L')}`, py };
  }, [y, n]);
  const jump = Math.max(1, Math.round(n / 200)), b = (label: string, name: string, on: () => void, pressed?: boolean) => <button type="button" className={`cx-btn cx-btn-sm${pressed ? ' cx-btn-primary' : ''}`} {...(pressed === undefined ? {} : { 'aria-pressed': pressed })} onClick={on}>{icon(name)} {label}</button>;
  return (
    <div className="cx-atlas">
      <div className="cx-library-groups">
        <button type="button" className="cx-btn cx-btn-sm cx-btn-primary" onClick={() => { if (at >= n - 1) setI(0); setPlay(ended ? true : !play); }}>{play && !ended ? 'Pause' : '▶ Play'}</button>
        {b('Back', 'step-back', () => { setPlay(false); setI(Math.max(0, at - jump)); })}{b('Forward', 'step-forward', () => { setPlay(false); setI(Math.min(n - 1, at + jump)); })}
        {b('Slow', 'slowmo-025x', () => setSlow((v) => !v), slow)}{b('Loop', 'loop-toggle', () => setLoop((v) => !v), loop)}
        {keys.length > 1 && <select className="cx-select" aria-label="Curve to draw" value={k} onChange={(e) => setKey(e.target.value)}>{keys.map((x) => <option key={x} value={x}>{x}</option>)}</select>}
      </div>
      <svg viewBox="0 0 600 80" className="cx-replay" preserveAspectRatio="none" aria-hidden="true"><path d={g.d} /><line x1={(at / (n - 1)) * 600} x2={(at / (n - 1)) * 600} y1={0} y2={80} /></svg>
      <input type="range" min={0} max={n - 1} value={at} aria-label="Moment of the run" aria-valuetext={`${formatNum(output.t[at]!)} ${unit}`} onChange={(e) => { setPlay(false); setI(Number(e.target.value)); }} />
      <p className="tabular cx-replay-values"><span><b>time</b> {formatNum(output.t[at]!)} {unit}</span>{keys.map((x) => <span key={x}><b>{x}</b> {formatNum(output.series[x]![at]!)}</span>)}</p>
    </div>
  );
}

export function ResultTools({ model, output, preset }: { model: ModelDefinition; output: ModelOutput; preset: string | null }) {
  const [open, setOpen] = useState<'compare' | 'replay' | null>(null);
  if (output.t.length < 3 || !Object.keys(output.series).length) return null;
  const tab = (id: 'compare' | 'replay', name: string, label: string) => <button type="button" className={`cx-btn cx-btn-sm${open === id ? ' cx-btn-primary' : ''}`} aria-expanded={open === id} onClick={() => setOpen(open === id ? null : id)}>{icon(name)} {label}</button>;
  return (
    <div className="cx-card cx-atlas">
      <div className="cx-library-groups">{tab('replay', 'step-forward', 'Step through the run')}{tab('compare', 'overlay-compare', 'Compare with a preset')}</div>
      {open === 'compare' && <Compare key={model.id} model={model} output={output} preset={preset} />}
      {open === 'replay' && <Replay key={model.id} output={output} unit={model.timeUnit ?? 'ms'} />}
    </div>
  );
}
