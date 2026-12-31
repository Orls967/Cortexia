import { useState } from 'react';
import { CurvePlot } from '../../components/charts/CurvePlot';
import { HeatmapCanvas } from '../../components/charts/HeatmapCanvas';
import { RasterCanvasPlot } from '../../components/charts/RasterCanvasPlot';
import { useLoaded } from '../../components/media/useLoaded';
import { ViewTabs } from '../../components/ui/ViewTabs';
import { loadAssetJson } from '../../data/assets';

type Cell = string | number | null;
export type PreviewView =
  | { type: 'table'; title: string; columns: string[]; rows: Cell[][] }
  | { type: 'traces'; title: string; xLabel: string; yLabel: string; x: number[]; series: { name: string; values: number[] }[] }
  | { type: 'points'; title: string; xLabel: string; yLabel: string; points: [number, number][] }
  | { type: 'spikes'; title: string; xLabel: string; durationMs: number; trains: { name: string; times: number[] }[] }
  | { type: 'matrix'; title: string; size: number; labels?: string[]; values: number[] }
  | { type: 'morphology'; title: string; columns: string[]; source: string; points: number[][] };
export interface PreviewFile { title: string; origin: string; views: PreviewView[] }

const f64 = (v: number[]) => Float64Array.from(v);
const PART: Record<number, [string, string]> = { 1: ['Cell body', '#f59e0b'], 2: ['Axon', '#94a3b8'], 3: ['Lower dendrites', '#10b981'], 4: ['Upper dendrites', '#38bdf8'], 7: ['Glial branches', '#e879f9'] };

function Morphology({ view }: { view: Extract<PreviewView, { type: 'morphology' }> }) {
  const [turn, setTurn] = useState(0);
  const a = (turn * Math.PI) / 180, P = view.points.map((p) => ({ id: p[0]!, type: p[1]!, x: p[2]! * Math.cos(a) + p[4]! * Math.sin(a), y: -p[3]!, r: p[5]!, parent: p[6]! }));
  const byId = new Map(P.map((p) => [p.id, p]));
  const reach = Math.max(...view.points.map((p) => Math.hypot(p[2]!, p[4]!))) + 10, y0 = Math.min(...P.map((p) => p.y)) - 15, y1 = Math.max(...P.map((p) => p.y)) + 15, unit = (y1 - y0) / 420;
  const kinds = [...new Set(P.map((p) => p.type))];
  return (
    <div>
      <svg viewBox={`${-reach} ${y0} ${reach * 2} ${y1 - y0}`} className="cx-kg-map" style={{ maxHeight: 420 }} role="img" aria-label={`${view.title}, ${P.length} points`}>
        {P.map((p) => { const q = byId.get(p.parent), color = PART[p.type]?.[1] ?? '#e879f9'; return q ? <line key={p.id} x1={q.x} y1={q.y} x2={p.x} y2={p.y} stroke={color} strokeWidth={Math.max(unit, p.r * 2)} strokeLinecap="round" /> : <circle key={p.id} cx={p.x} cy={p.y} r={p.r} fill={color} />; })}
      </svg>
      <label className="cx-chooser">Turn the cell<input type="range" min={0} max={360} step={5} value={turn} onChange={(e) => setTurn(Number(e.target.value))} /></label>
      <p className="cx-note">{kinds.map((k, i) => <span key={k}>{i > 0 && ', '}<span aria-hidden="true" style={{ color: PART[k]?.[1] ?? '#e879f9' }}>●</span> {PART[k]?.[0] ?? 'Glial branches'}</span>)}</p>
    </div>
  );
}

function View({ view }: { view: PreviewView }) {
  if (view.type === 'traces') return <CurvePlot title={view.title} xLabel={view.xLabel} yLabel={view.yLabel} curves={view.series.map((s) => ({ key: s.name, label: s.name, curve: { x: f64(view.x), y: f64(s.values) } }))} height={280} />;
  if (view.type === 'points') return <CurvePlot title={view.title} xLabel={view.xLabel} yLabel={view.yLabel} curves={[{ key: 'p', label: 'one pair', points: true, curve: { x: f64(view.points.map((p) => p[0])), y: f64(view.points.map((p) => p[1])) } }]} height={280} />;
  if (view.type === 'spikes') return <RasterCanvasPlot title={view.title} spikes={{ times: f64(view.trains.flatMap((t) => t.times)), ids: Uint32Array.from(view.trains.flatMap((t, i) => t.times.map(() => i))), n: view.trains.length }} height={240} />;
  if (view.type === 'matrix') return <HeatmapCanvas title={view.title} rows={view.size} cols={view.size} data={f64(view.values)} {...(view.labels ? { rowLabels: view.labels, colLabels: view.labels } : {})} height={400} />;
  if (view.type === 'morphology') return <Morphology view={view} />;
  return (
    <div className="cx-scroll-box" tabIndex={0} role="region" aria-label={view.title}>
      <table className="cx-table">
        <thead><tr>{view.columns.map((c) => <th key={c}>{c.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase()}</th>)}</tr></thead>
        <tbody>{view.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

/** The values of one dataset as an interactive chart, table, network matrix or cell shape. */
export function DatasetPreview({ datasetId }: { datasetId: string }) {
  const path = `samples/datasets-preview/preview-${datasetId.toLowerCase()}.json`;
  const { data, error } = useLoaded(path, () => loadAssetJson<PreviewFile>(path));
  const [at, setAt] = useState('0');
  if (error) return <div className="cx-banner cx-banner-rose">{error}</div>;
  if (!data) return <div className="cx-banner" role="status">Loading…</div>;
  return (
    <div className="cx-atlas">
      {data.views.length > 1 && <ViewTabs label="Part of the dataset" tabs={data.views.map((v, i) => [String(i), v.title] as const)} value={at} onChange={setAt} />}
      <View key={at} view={data.views[Number(at)] ?? data.views[0]!} />
      <p className="cx-note"><strong>Where these numbers come from:</strong> {data.origin}</p>
    </div>
  );
}
