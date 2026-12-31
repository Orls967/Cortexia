import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeatmapCanvas } from '../../components/charts/HeatmapCanvas';
import { RasterCanvasPlot } from '../../components/charts/RasterCanvasPlot';
import { TraceCanvasPlot } from '../../components/charts/TraceCanvasPlot';
import { assetUrl, loadAssetText } from '../../data/assets';
import { readDataFile, type DataItem, type DataKind } from '../../data/importData';
import type { LabRun } from '../../data/labFiles';
import { useAnalyticsStore } from '../../stores/analyticsStore';
import { useLabStore } from '../../stores/labStore';

const f = (dir: string, list: [string, string][]): [string, string][] => list.map(([file, name]) => [`samples/${dir}/${file}`, name]);
const EXAMPLES: [string, [string, string][]][] = [
  ['Brain waves (EEG)', [...f('recordings', [['rec-eeg-19ch-eyes-closed-alpha.csv', 'Eyes closed: alpha waves'], ['rec-eeg-19ch-sleep-n2-spindles.csv', 'Light sleep: spindles'], ['rec-eeg-19ch-sleep-n3-slowwave.csv', 'Deep sleep: slow waves'], ['rec-eeg-19ch-rem-theta-sawtooth.csv', 'Dream sleep: sawtooth waves'], ['rec-eeg-19ch-motor-imagery-erd.csv', 'Imagined movement'], ['rec-eeg-19ch-oddball-p300-erp.csv', 'Rare tone: P300']]), ...f('csv', [['sample-eeg-alpha-eyes-closed-open.csv', 'Eyes closed and open, two channels'], ['sample-eeg-sleep-spindles-delta.csv', 'Spindles, one channel'], ['sample-eeg-theta-gamma-pac.csv', 'Gamma riding on theta'], ['sample-erp-p100-n170-synthetic.csv', 'Response to pictures, with events'], ['sample-two-channel-coherence-pair.csv', 'Two channels that swing together'], ['sample-eeg-50hz-60hz-linenoise.csv', 'Mains hum, 50 and 60 Hz']])]],
  ['Cells and local fields', [...f('recordings', [['rec-ephys-ca1-sharpwave-ripple.csv', 'Sharp-wave ripple'], ['rec-ephys-l5-current-clamp-fi.csv', 'Current steps into a pyramidal cell'], ['rec-ephys-hh-voltage-clamp-steps.csv', 'Voltage steps (Hodgkin–Huxley)'], ['rec-ephys-paired-pulse-epsc.csv', 'Two pulses at a synapse'], ['rec-ephys-striatal-burst-train.csv', 'Bursts in the striatum (spike times)'], ['rec-ephys-tetrode-8ch-waveforms.csv', 'Spikes on eight channels']]), ...f('csv', [['sample-patchclamp-hh-ap-train.csv', 'Action potentials (Hodgkin–Huxley)'], ['sample-patchclamp-ca3-bursting.csv', 'Bursting CA3 cell'], ['sample-lfp-chirp-2-to-80hz.csv', 'Wave that gets faster']])]],
  ['Networks of 68 areas', f('recordings', [['rec-connectome-dk68-fc-rest.json', 'Correlation at rest'], ['rec-connectome-dk68-hub-lesion-fc.json', 'After loss of six hubs'], ['rec-connectome-dk68-plv-alpha.json', 'Phase locking, alpha'], ['rec-connectome-dk68-plv-gamma.json', 'Phase locking, gamma'], ['rec-connectome-dk68-dynamic-dfc.json', 'Correlation in six time windows'], ['rec-connectome-dk68-bold-ts.json', 'fMRI signal of all areas']])],
  ['BIDS dataset', f('bids', [['dataset_description.json', 'Description of the dataset'], ['participants.tsv', 'Participants'], ['sub-01_electrodes.tsv', 'Electrode positions'], ['sub-01_coordsystem.json', 'Coordinate system'], ['sub-01_task-rest_eeg.json', 'Rest: settings of the recording'], ['sub-01_task-rest_channels.tsv', 'Rest: channels'], ['sub-01_task-rest_events.tsv', 'Rest: events'], ['sub-02_task-oddball_eeg.json', 'Rare tone: settings of the recording'], ['sub-02_task-oddball_channels.tsv', 'Rare tone: channels'], ['sub-02_task-oddball_events.tsv', 'Rare tone: events']])],
  ['Other kinds of files', f('importer-fixtures', [['valid-psychometric-rt-trials.csv', 'Reaction times per trial'], ['valid-fi-curve-summary.csv', 'Firing rate for each current'], ['valid-sweep-grid-5x5.json', 'Sweep of two parameters'], ['valid-sparse-spike-events.csv', 'Spike times of 20 neurons'], ['valid-sorted-multiunit-clusters.json', 'Sorted units'], ['valid-weighted-directed-connectome.json', 'Matrix with directions'], ['valid-adjacency-list-16node.json', 'List of links'], ['valid-erp-epoch-tensor-10trial.json', 'Ten trials'], ['valid-irregular-timestamps.csv', 'Uneven time steps'], ['valid-commented-header-eeg.csv', 'File with comment lines'], ['valid-32ch-eeg-mini-epoch.csv', '32 channels'], ['valid-1ch-spike-1khz.csv', 'One channel, 1 kHz'], ['valid-microvolt-negative-erp.csv', 'Time before the event'], ['valid-bids-channels-mirror.json', 'Channel list (JSON)'], ['valid-user-session.cortexia.json', 'Setup for the Lab'], ['valid-uces-annotation-note.json', 'Note on a brain region']])],
  ['Damaged files: see what is checked', [...f('importer-fixtures', [['invalid-ragged-columns.csv', 'Rows of different length'], ['invalid-empty-header.csv', 'No column names'], ['invalid-nan-voltage.csv', 'Too many missing values'], ['invalid-non-square-matrix.json', 'Matrix that is not square'], ['invalid-cyclic-tree.swc', 'Neuron shape with a loop'], ['invalid-missing-modelid.cortexia.json', 'Setup without a model'], ['invalid-negative-dt.cortexia.json', 'Setup with a negative time step'], ['invalid-envelope-exceeded-snn.cortexia.json', 'Setup that is too large']]), ...f('csv', [['sample-edgecase-malformed-nan.csv', 'One gap, uneven steps (repaired)']])]],
];
const KIND: Record<DataKind, string> = { signal: 'Signal', spikes: 'Spike times', matrix: 'Network matrix', table: 'Table', grid: 'Sweep', events: 'Events', setup: 'Setup for the Lab', note: 'Note', tree: 'Neuron shape' };
const SHOWN = 20000;

function Preview({ item }: { item: DataItem }) {
  const signal = useMemo(() => {
    if (item.kind !== 'signal') return null;
    const n = Math.min(item.channels[0]!.length, 6000);
    return { x: Float64Array.from({ length: n }, (_, i) => item.startS + i / item.fs), series: item.channels.slice(0, 4).map((c, i) => ({ key: String(i), label: item.names[i]!, unit: item.units[i]!, data: c.subarray(0, n) as Float64Array })) };
  }, [item]);
  if (item.kind === 'signal') return <TraceCanvasPlot title={item.channels.length > 4 ? `First 4 of ${item.channels.length} channels` : 'Preview'} x={signal!.x} xLabel="time (s)" yLabel={item.units[0]!} series={signal!.series} height={200} />;
  if (item.kind === 'spikes') return <RasterCanvasPlot title="Preview" spikes={{ times: item.times, ids: item.ids, n: item.units.length }} height={180} />;
  if (item.kind === 'matrix') return <HeatmapCanvas title="Preview" rows={item.n} cols={item.n} data={item.weights} rowLabels={item.labels} colLabels={item.labels} xLabel="to" yLabel="from" diverging={item.weights.some((v) => v < 0)} />;
  if (item.kind === 'grid') return <HeatmapCanvas title={item.metric} rows={item.y.length} cols={item.x.length} data={item.data} rowLabels={item.y.map(String)} colLabels={item.x.map(String)} xLabel={item.xName} yLabel={item.yName} />;
  if (item.kind === 'tree') {
    const p = item.nodes, x = p.map((q) => q.x), y = p.map((q) => -q.y), x0 = Math.min(...x), y0 = Math.min(...y), w = Math.max(20, Math.max(...x) - x0), h = Math.max(20, Math.max(...y) - y0), m = 0.05 * Math.max(w, h);
    return <svg viewBox={`${x0 - m} ${y0 - m} ${w + 2 * m} ${h + 2 * m}`} className="cx-plate" style={{ maxHeight: 300 }} role="img" aria-label="Shape of the neuron"><g stroke="var(--accent-ice-blue)" strokeLinecap="round">{p.map((q, i) => (q.parent < 0 ? <circle key={i} cx={q.x} cy={-q.y} r={q.r} fill="var(--accent-ice-blue)" stroke="none" /> : <line key={i} x1={q.x} y1={-q.y} x2={p[q.parent]!.x} y2={-p[q.parent]!.y} strokeWidth={Math.max(m / 25, 2 * q.r)} />))}</g></svg>;
  }
  if (item.kind === 'note') return <p>“{item.text}”</p>;
  const columns = item.kind === 'table' ? item.columns : item.kind === 'events' ? ['time (s)', 'event'] : ['run', 'model'], rows = item.kind === 'table' ? item.rows : item.kind === 'events' ? item.onsetS.map((t, i) => [String(t), item.types[i]!]) : item.file.runs.map((r) => [r.label, r.modelId]);
  return (
    <div className="cx-scroll-box" tabIndex={0} role="region" aria-label="Preview, table">
      <table className="cx-table tabular"><thead><tr>{columns.map((c, i) => <th key={i}>{c}</th>)}</tr></thead><tbody>{rows.slice(0, 12).map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table>
      {rows.length > 12 && <p className="cx-note">First 12 of {rows.length} rows.</p>}
    </div>
  );
}

/** Numbers of one or two columns as text for the statistics workspace. Rows with a gap are skipped when both columns belong together. */
export function columnsAsText(item: Extract<DataItem, { kind: 'table' }>, x: number, y: number | null): [string, string] {
  const val = (r: string[], c: number) => (r[c]?.trim() ? Number(r[c]) : NaN), ok = (c: number) => item.rows.filter((r) => Number.isFinite(val(r, c)));
  if (y === null) return [ok(x).map((r) => r[x]!).join(', '), ''];
  const both = item.rows.filter((r) => Number.isFinite(val(r, x)) && Number.isFinite(val(r, y)));
  return [both.map((r) => r[x]!).join(', '), both.map((r) => r[y]!).join(', ')];
}

function Next({ item }: { item: DataItem }) {
  const go = useNavigate(), addItem = useAnalyticsStore((s) => s.addItem), attachEvents = useAnalyticsStore((s) => s.attachEvents), setStatsInput = useAnalyticsStore((s) => s.setStatsInput);
  const target = useAnalyticsStore((s) => s.datasets.find((d) => d.id === s.activeDatasetId)?.title);
  const numeric = item.kind === 'table' ? item.numeric : [];
  const [x, setX] = useState(numeric[0] ?? 0), [y, setY] = useState(numeric[1] ?? -1), [type, setType] = useState(''), [info, setInfo] = useState('');
  const open = () => { const w = addItem(item); if (w) go(`/analytics/${w}`); };
  const lab = (r: LabRun) => { useLabStore.setState((s) => ({ configs: { ...s.configs, [r.modelId]: r.config }, activePresetByModel: { ...s.activePresetByModel, [r.modelId]: null }, outputs: Object.fromEntries(Object.entries(s.outputs).filter(([k]) => k !== r.modelId)) })); go(`/lab/${r.modelId}`); };
  if (item.kind === 'signal' || item.kind === 'spikes' || item.kind === 'matrix') return <button type="button" className="cx-btn cx-btn-primary" onClick={open}>Open in {item.kind === 'signal' ? 'Signals' : item.kind === 'spikes' ? 'Spikes' : 'Networks'}</button>;
  if (item.kind === 'setup') return <div className="cx-library-groups">{item.file.runs.slice(0, 6).map((r, i) => <button key={i} type="button" className="cx-btn cx-btn-primary" onClick={() => lab(r)}>Open “{r.label}” in the Lab</button>)}</div>;
  if (item.kind === 'grid') return item.modelId ? <Link className="cx-btn cx-btn-primary" to={`/lab/${item.modelId}`}>Open this model in the Lab</Link> : null;
  if (item.kind === 'note') return <Link className="cx-btn cx-btn-primary" to={`/knowledge/${encodeURIComponent(item.entityId)}`}>Open {item.entityId}</Link>;
  if (item.kind === 'tree') return <Link className="cx-btn cx-btn-primary" to="/explore/cellular">Compare with neurons in the Atlas</Link>;
  if (item.kind === 'events') {
    const kinds = [...new Set(item.types)];
    return (
      <div className="cx-studio-selects">
        <label>Events<select className="cx-select" value={type} onChange={(e) => setType(e.target.value)}><option value="">All</option>{kinds.map((k) => <option key={k} value={k}>{k}</option>)}</select></label>
        <button type="button" className="cx-btn cx-btn-primary" onClick={() => { const n = attachEvents(item.onsetS.filter((_, i) => !type || item.types[i] === type)); setInfo(n ? `${n} events now belong to “${target}”. Open Signals to see the average response.` : `None of these times lies inside “${target}”. Open the matching recording first.`); }}>Use with “{target}”</button>
        {info && <span role="status" className="cx-note">{info}</span>}
      </div>
    );
  }
  if (!numeric.length) return null;
  const names = (item as Extract<DataItem, { kind: 'table' }>).columns;
  return (
    <div className="cx-studio-selects">
      <label>First column (X)<select className="cx-select" value={x} onChange={(e) => setX(Number(e.target.value))}>{numeric.map((c) => <option key={c} value={c}>{names[c]}</option>)}</select></label>
      <label>Second column (Y)<select className="cx-select" value={y} onChange={(e) => setY(Number(e.target.value))}><option value={-1}>None</option>{numeric.map((c) => <option key={c} value={c}>{names[c]}</option>)}</select></label>
      <button type="button" className="cx-btn cx-btn-primary" onClick={() => { const [a, b] = columnsAsText(item as Extract<DataItem, { kind: 'table' }>, x, y < 0 ? null : y); setStatsInput(a, b, `${item.title}: ${names[x]}${y < 0 ? '' : ` and ${names[y]}`}`); go('/analytics/stats'); }}>Open in Statistics</button>
    </div>
  );
}

type Result = { name: string; items: DataItem[]; error?: undefined } | { name: string; error: string; items?: undefined };
const read = (text: string, name: string, fs: string, unit: string): Result => { try { return { name, items: readDataFile(text, name, { ...(fs.trim() ? { fs: Number(fs) } : {}), unit }) }; } catch (e) { return { name, error: e instanceof Error ? e.message : String(e) }; } };
const START = `time_s,Ch1_uV,Ch2_uV\n${Array.from({ length: 512 }, (_, i) => { const t = i / 128; return `${t.toFixed(4)},${(15 * Math.sin(2 * Math.PI * 10 * t) + 5 * Math.sin(2 * Math.PI * 22 * t)).toFixed(3)},${(12 * Math.sin(2 * Math.PI * 6 * t)).toFixed(3)}`; }).join('\n')}`;

/** Opens a file, an example or pasted text, shows what was found, and leads to the matching workspace. */
export function ImportPanel() {
  const [text, setText] = useState(START), [name, setName] = useState('my-data.csv'), [fs, setFs] = useState(''), [unit, setUnit] = useState(''), [example, setExample] = useState(''), [pick, setPick] = useState(0), [result, setResult] = useState<Result | null>(null);
  const show = (t: string, n: string, own = fs, u = unit) => { setText(t); setName(n); setPick(0); setResult(read(t, n, own, u)); };
  const fail = (n: string) => (e: unknown) => setResult({ name: n, error: e instanceof Error ? e.message : String(e) });
  const item = result?.items?.[pick];
  return (
    <section className="cx-card cx-atlas" aria-labelledby="import-title">
      <h2 id="import-title">Open your own data</h2>
      <p>Signals, spike times, matrices, tables, BIDS files, neuron shapes (SWC) and setups. The file stays in this browser.</p>
      <div className="cx-studio-selects">
        <label>Your file<input type="file" className="cx-input" accept=".csv,.tsv,.txt,.json,.swc" onChange={(e) => { const file = e.target.files?.[0]; if (!file) return; setExample(''); if (file.size > 40e6) { fail(file.name)(new Error('This file is too large for the browser (more than 40 MB).')); return; } file.text().then((t) => show(t, file.name)).catch(fail(file.name)); }} /></label>
        <label>Or an example<select className="cx-select" value={example} onChange={(e) => { const p = e.target.value; setExample(p); if (!p) return; const n = p.slice(p.lastIndexOf('/') + 1), u = /19ch|32ch/.test(n) ? 'uV' : ''; setFs(''); setUnit(u); loadAssetText(p).then((t) => show(t, n, '', u)).catch(fail(n)); }}><option value="">Choose…</option>{EXAMPLES.map(([g, list]) => <optgroup key={g} label={g}>{list.map(([p, n]) => <option key={p} value={p}>{n}</option>)}</optgroup>)}</select></label>
        <label>Sampling rate (Hz)<input type="number" className="cx-input tabular" min={0} placeholder="from the file" value={fs} onChange={(e) => setFs(e.target.value)} /></label>
        <label>Unit<input type="text" className="cx-input" placeholder="from the file" value={unit} onChange={(e) => setUnit(e.target.value)} /></label>
      </div>
      <details>
        <summary>Text of the file (you can paste data here)</summary>
        {text.length > SHOWN ? <p className="cx-note">{name} is too long to edit here ({Math.round(text.length / 1000)} kB). <button type="button" className="cx-btn cx-btn-sm" onClick={() => { setText(''); setName('my-data.csv'); }}>Clear</button></p>
          : <textarea className="cx-input tabular" rows={8} style={{ width: '100%' }} value={text} onChange={(e) => { setText(e.target.value); if (example) { setExample(''); setName('my-data.csv'); } }} aria-label="Data as text" />}
      </details>
      <div className="cx-library-groups">
        <button type="button" className="cx-btn cx-btn-primary" onClick={() => show(text, name)}>Check and open</button>
        {example && <a className="cx-btn" href={assetUrl(example)} download>Download this example</a>}
      </div>
      {result?.error !== undefined && <div className="cx-banner cx-banner-rose" role="alert"><strong>{result.name} cannot be used.</strong> {result.error}</div>}
      {item && (
        <div className="cx-subpanel" role="status">
          <h3 className="cx-subhead">{result?.name}: {KIND[item.kind]}</h3>
          {result!.items!.length > 1 && <label className="cx-chooser">Part<select className="cx-select" value={pick} onChange={(e) => setPick(Number(e.target.value))}>{result!.items!.map((q, i) => <option key={i} value={i}>{q.title}</option>)}</select></label>}
          <ul>{item.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
          <Preview item={item} />
          <div><Next key={`${result!.name}-${pick}-${item.kind}`} item={item} /></div>
        </div>
      )}
    </section>
  );
}
