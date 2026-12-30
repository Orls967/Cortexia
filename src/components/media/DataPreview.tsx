import { useMemo } from 'react';
import { assetUrl, extOf, loadAssetText } from '../../data/assets';
import { HeatmapCanvas } from '../charts/HeatmapCanvas';
import { TraceCanvasPlot } from '../charts/TraceCanvasPlot';
import { useLoaded } from './useLoaded';

interface Parsed { header: string[]; rows: string[][]; matrix: Float64Array | null; labels: string[]; trace: { x: Float64Array; cols: { name: string; data: Float64Array }[] } | null }

export function parseTable(text: string, sep: string): Parsed {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.split(sep));
  const first = lines[0] ?? [];
  const numericFirst = first.every((c) => c.trim() !== '' && Number.isFinite(Number(c)));
  const header = numericFirst ? first.map((_, i) => `c${i}`) : first;
  const rows = numericFirst ? lines : lines.slice(1);
  const n = rows.length;
  // Square numeric table, with or without a label column: show it as a matrix.
  const labelled = n > 0 && !Number.isFinite(Number(rows[0]![0]));
  const cols = (rows[0]?.length ?? 0) - (labelled ? 1 : 0);
  if (n >= 8 && cols === n) {
    const m = new Float64Array(n * n);
    rows.forEach((r, i) => { for (let j = 0; j < n; j++) m[i * n + j] = Number(r[j + (labelled ? 1 : 0)]); });
    return { header, rows, matrix: m, labels: labelled ? rows.map((r) => r[0]!) : [], trace: null };
  }
  // First column is time (or another increasing axis): show it as traces.
  const x = Float64Array.from(rows, (r) => Number(r[0]));
  const rising = n > 20 && x.every((v, i) => i === 0 || v > x[i - 1]!);
  if (rising) {
    const plotted = header.slice(1, 9).map((name, j) => ({ name, data: Float64Array.from(rows, (r) => Number(r[j + 1])) })).filter((c) => c.data.some((v) => Number.isFinite(v)));
    if (plotted.length) return { header, rows, matrix: null, labels: [], trace: { x, cols: plotted } };
  }
  return { header, rows, matrix: null, labels: [], trace: null };
}

export function TablePreview({ path, title }: { path: string; title: string }) {
  const { data, error } = useLoaded(path, () => loadAssetText(path));
  const parsed = useMemo(() => (data === null ? null : parseTable(data, extOf(path) === 'tsv' ? '\t' : ',')), [data, path]);
  if (error) return <div className="cx-banner cx-banner-rose">{error}</div>;
  if (!parsed) return <div className="cx-banner" role="status">Loading {title}…</div>;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {parsed.trace && <TraceCanvasPlot title={title} x={parsed.trace.x} xLabel={parsed.header[0] ?? 'x'} series={parsed.trace.cols.map((c) => ({ key: c.name, label: c.name, data: c.data }))} height={230} />}
      {parsed.matrix && <HeatmapCanvas title={title} rows={parsed.rows.length} cols={parsed.rows.length} data={parsed.matrix} xLabel="Column" yLabel="Row" {...(parsed.labels.length ? { rowLabels: parsed.labels, colLabels: parsed.labels } : {})} height={340} />}
      {!parsed.matrix && (
        <div className="cx-scroll-box" tabIndex={0} role="region" aria-label={`${title}, table`}>
          <table className="cx-table tabular">
            <thead><tr>{parsed.header.slice(0, 12).map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
            <tbody>{parsed.rows.slice(0, 40).map((r, i) => <tr key={i}>{r.slice(0, 12).map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      <div className="cx-note">{parsed.rows.length} rows × {parsed.header.length} columns{parsed.rows.length > 40 && !parsed.matrix ? ', first 40 rows shown' : ''}. Download the file for the full table.</div>
    </div>
  );
}

export function TextPreview({ path, title }: { path: string; title: string }) {
  const { data, error } = useLoaded(path, () => loadAssetText(path));
  const shown = useMemo(() => {
    if (data === null) return '';
    if (/json|webmanifest|ipynb|gexf$/.test(extOf(path))) {
      try { return JSON.stringify(JSON.parse(data), null, 2).replace(/\[\s+((?:-?[\d.e+-]+,\s+)*-?[\d.e+-]+)\s+\]/g, (_, v: string) => `[${v.replace(/\s+/g, ' ')}]`); } catch { return data; }
    }
    return data;
  }, [data, path]);
  if (error) return <div className="cx-banner cx-banner-rose">{error}</div>;
  if (data === null) return <div className="cx-banner" role="status">Loading {title}…</div>;
  const cut = shown.length > 14000;
  return (
    <>
      <pre className="cx-code" tabIndex={0} role="region" aria-label={`${title}, file contents`}>{cut ? `${shown.slice(0, 14000)}\n…` : shown}</pre>
      {cut && <div className="cx-note">Long file: the first part is shown. <a href={assetUrl(path)} target="_blank" rel="noreferrer">Open the full file</a>.</div>}
    </>
  );
}
