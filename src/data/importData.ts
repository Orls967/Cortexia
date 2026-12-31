// Reads a data file and works out what it holds: signal, spikes, matrix, table, sweep, setup, note or neuron shape. Every change to the data is reported.
import { hasBlockingIssue, validateConfig } from '../kernels/core/config';
import { getModel } from '../kernels/models';
import { parseSwc, type SwcNode } from '../kernels/models/cableTree';
import { readLabFile, type LabFile } from './labFiles';

export type DataItem = { title: string; notes: string[] } & (
  | { kind: 'signal'; fs: number; startS: number; names: string[]; units: string[]; channels: Float64Array[]; triggers?: Float64Array }
  | { kind: 'spikes'; times: Float64Array; ids: Uint32Array; units: string[]; durationMs: number; triggersMs?: Float64Array; stimulus?: Float64Array; stimulusFs?: number }
  | { kind: 'matrix'; n: number; labels: string[]; weights: Float64Array; directed: boolean }
  | { kind: 'table'; columns: string[]; rows: string[][]; numeric: number[] }
  | { kind: 'grid'; x: number[]; y: number[]; xName: string; yName: string; metric: string; data: Float64Array; modelId: string }
  | { kind: 'events'; onsetS: number[]; types: string[] }
  | { kind: 'setup'; file: LabFile }
  | { kind: 'note'; entityId: string; text: string }
  | { kind: 'tree'; nodes: SwcNode[] }
);
export type DataKind = DataItem['kind'];

const MAX_CHARS = 40e6, MAX_ROWS = 200_000, MISSING = 0.25;
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const str = (v: unknown, or = '') => (typeof v === 'string' ? v : typeof v === 'number' || typeof v === 'boolean' ? String(v) : or);
const num = (s: string | undefined) => { const t = s?.trim() ?? ''; return t === '' ? NaN : Number(t); };
const plural = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString('en-US')} ${n === 1 ? one : many}`;

function floats(v: unknown, what: string): Float64Array {
  if (!Array.isArray(v) || v.length === 0) throw new Error(`${what} is missing or empty.`);
  return Float64Array.from(v, (x, i) => { if (typeof x !== 'number' || !Number.isFinite(x)) throw new Error(`${what}: value ${i + 1} is not a number.`); return x; });
}

const UNIT = /[_\s(]+(uAcm2|uA\/cm2|µV|uV|mV|V|pA|nA|Hz|a\.u\.)\)?$/;
/** "Cz_uV" becomes the name "Cz" with the unit "uV". */
export function splitUnit(header: string): { name: string; unit: string } {
  const m = UNIT.exec(header);
  if (!m || m.index === 0) return { name: header, unit: '' };
  return { name: header.slice(0, m.index).replaceAll('_', ' ').trim(), unit: m[1]!.replace('µ', 'u').replace('uAcm2', 'uA/cm2') };
}

const TIME: Record<string, number> = { s: 1, sec: 1, seconds: 1, ms: 1e-3, us: 1e-6, '': 1 };
/** Seconds per unit of a time column, or null when the column is not a time column. */
function timeScale(header: string): number | null {
  const m = /^(?:time|timestamp|t)(?:[\s_(]+(s|sec|seconds|ms|us)\)?)?$/i.exec(header) ?? /^(ms|s|sec)$/i.exec(header);
  return m ? TIME[(m[1] ?? '').toLowerCase()]! : null;
}

function interpolate(x: Float64Array, y: Float64Array, at: Float64Array): Float64Array {
  let j = 0;
  return at.map((t) => { while (j < x.length - 2 && x[j + 1]! < t) j++; const a = x[j]!, b = x[j + 1]!, k = b > a ? Math.min(1, Math.max(0, (t - a) / (b - a))) : 0; return y[j]! + k * (y[j + 1]! - y[j]!); });
}

function readSignal(title: string, head: string[], rows: string[][], forcedFs: number | undefined, unit: string): DataItem {
  const notes: string[] = [], n = rows.length, scale = timeScale(head[0]!), hasTime = scale !== null && head.length > 1;
  let time: Float64Array | null = null, fs = forcedFs ?? 0;
  if (hasTime) {
    time = Float64Array.from(rows, (r, i) => { const v = num(r[0]) * scale; if (!Number.isFinite(v)) throw new Error(`Row ${i + 2} has no valid time.`); return v; });
    for (let i = 1; i < n; i++) if (!(time[i]! > time[i - 1]!)) throw new Error(`The time does not increase in row ${i + 2}.`);
    const own = (n - 1) / (time[n - 1]! - time[0]!), near = Math.round(own);
    if (!forcedFs) { fs = near > 0 && Math.abs(own - near) < 0.004 * own ? near : Number(own.toPrecision(5)); notes.push(`Sampling rate from the time column: ${fs} Hz.`); }
    else if (Math.abs(own - forcedFs) > 0.02 * own) notes.push(`You entered ${forcedFs} Hz, but the time column says about ${Number(own.toPrecision(4))} Hz. Your value is used.`);
  }
  if (!(fs > 0)) throw new Error('This file has no time column. Enter the sampling rate.');
  const channels: Float64Array[] = [], names: string[] = [], units: string[] = [];
  let triggers: Float64Array | undefined;
  for (let c = hasTime ? 1 : 0; c < head.length; c++) {
    const data = Float64Array.from(rows, (r) => num(r[c])), bad = data.reduce((s, v) => s + (Number.isFinite(v) ? 0 : 1), 0), { name, unit: own } = splitUnit(head[c]!);
    if (bad > MISSING * n) throw new Error(`${name}: ${bad} of ${n} values are not numbers. At most ${MISSING * 100}% may be missing.`);
    if (/^(stim|trigger|event|pulse)/i.test(name) && data.every((v) => v === 0 || v === 1)) {
      triggers = Float64Array.from([...data.keys()].filter((i) => data[i] === 1 && data[i - 1] !== 1)); notes.push(`${plural(triggers.length, 'event')} read from the column “${head[c]!}”.`); continue;
    }
    if (/cluster|label$/i.test(name)) { notes.push(`The column “${head[c]!}” holds labels and is left out.`); continue; }
    if (bad) {
      const ok = [...data.keys()].filter((i) => Number.isFinite(data[i])); data.set(interpolate(Float64Array.from(ok), Float64Array.from(ok, (i) => data[i]!), Float64Array.from(data.keys())));
      notes.push(`${name}: ${plural(bad, 'missing value')} replaced by a straight line between the neighbours.`);
    }
    channels.push(data); names.push(name); units.push(own || unit);
  }
  if (!channels.length) throw new Error('No signal column was found next to the time.');
  if (time && !forcedFs) {
    const dt = 1 / fs, t0 = time[0]!, off = time.reduce((m, t, i) => Math.max(m, Math.abs(t - t0 - i * dt)), 0);
    if (off > 0.6 * dt) {
      const even = Float64Array.from({ length: n }, (_, i) => t0 + i * dt); channels.forEach((d, i) => { channels[i] = interpolate(time, d, even); });
      if (triggers) triggers = triggers.map((i) => Math.round((time[i]! - t0) * fs));
      notes.push('The time steps are uneven. The signal was calculated again at even steps, because all methods here need them.');
    }
  }
  if (units.every((u) => !u)) notes.push('No unit was found in the column names.');
  return { kind: 'signal', title, notes, fs, startS: time?.[0] ?? 0, names, units: units.map((u) => u || 'a.u.'), channels, ...(triggers?.length ? { triggers } : {}) };
}

function readTable(text: string, title: string, fs: number | undefined, unit: string): DataItem {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== '' && !l.startsWith('#')), sep = lines[0]?.includes('\t') ? '\t' : lines[0]?.includes(';') && !lines[0].includes(',') ? ';' : ',';
  const cells = lines.map((l) => l.split(sep).map((c) => c.trim().replace(/^"(.*)"$/, '$1')));
  let head = cells.shift() ?? [], first = 2;
  if (!head.length || head.every((h) => h === '')) throw new Error('The first row must contain the names of the columns.');
  if (head.every((h) => Number.isFinite(num(h)))) { cells.unshift(head); head = head.map((_, i) => `Column ${i + 1}`); first = 1; }
  if (head.some((h) => h === '')) throw new Error(`Column ${head.indexOf('') + 1} has no name.`);
  if (cells.length > MAX_ROWS) throw new Error(`The file has more than ${plural(MAX_ROWS, 'row')}. Please shorten it.`);
  cells.forEach((r, i) => { if (r.length !== head.length) throw new Error(`Row ${i + first} has ${plural(r.length, 'column')}, expected ${head.length}.`); });
  if (cells.length < 2) throw new Error('The file needs at least two rows of data.');

  const at = (re: RegExp) => head.findIndex((h) => re.test(h)), unitCol = at(/^(neuron|unit|cell|cluster)(_id)?$/i), timeCol = at(/^(spike_)?times?(_(ms|s))?$/i);
  if (unitCol >= 0 && timeCol >= 0) {
    const k = /_s$/i.test(head[timeCol]!) ? 1000 : 1, order = cells.map((r, i) => { const t = num(r[timeCol]) * k; if (!Number.isFinite(t) || t < 0) throw new Error(`Row ${i + first} has no valid spike time.`); return [t, r[unitCol]!] as const; }).sort((a, b) => a[0] - b[0]);
    const units = [...new Set(order.map((q) => q[1]))].sort((a, b) => a.localeCompare(b, 'en', { numeric: true })), idx = new Map(units.map((u, i) => [u, i]));
    return { kind: 'spikes', title, notes: [`${plural(order.length, 'spike')} of ${plural(units.length, 'neuron')}.`], times: Float64Array.from(order, (q) => q[0]), ids: Uint32Array.from(order, (q) => idx.get(q[1])!), units, durationMs: Math.ceil(order.at(-1)![0]) + 1 };
  }
  if (at(/^onset$/i) === 0) {
    const type = at(/^trial_type$/i), onsetS = cells.map((r, i) => { const t = num(r[0]); if (!Number.isFinite(t)) throw new Error(`Row ${i + first} has no valid onset.`); return t; });
    return { kind: 'events', title, notes: [`${plural(onsetS.length, 'event')}. Times are in seconds, as BIDS requires.`], onsetS, types: cells.map((r) => (type < 0 ? 'event' : r[type]!)) };
  }
  if (fs || (timeScale(head[0]!) !== null && head.length > 1)) return readSignal(title, head, cells, fs, unit);
  return tableItem(title, head, cells);
}

function tableItem(title: string, columns: string[], rows: string[][], notes: string[] = []): DataItem {
  const numeric = columns.flatMap((_, c) => (rows.filter((r) => Number.isFinite(num(r[c]))).length >= Math.max(3, 0.75 * rows.length) ? [c] : []));
  return { kind: 'table', title, notes: [`${plural(rows.length, 'row')}, ${plural(numeric.length, 'column')} with numbers.`, ...notes], columns, rows, numeric };
}
const numbersTable = (title: string, cols: Record<string, Float64Array>, notes: string[] = []): DataItem => {
  const names = Object.keys(cols), n = Math.max(...names.map((k) => cols[k]!.length));
  return tableItem(title, names, Array.from({ length: n }, (_, i) => names.map((k) => (i < cols[k]!.length ? String(cols[k]![i]) : ''))), notes);
};
const records = (title: string, list: Record<string, unknown>[], notes: string[] = []) => { const cols = [...new Set(list.flatMap((r) => Object.keys(r)))]; return tableItem(title, cols, list.map((r) => cols.map((c) => str(r[c], r[c] === undefined ? '' : JSON.stringify(r[c])))), notes); };

function matrixItem(title: string, raw: unknown, names: unknown, directed?: boolean): DataItem {
  if (!Array.isArray(raw) || raw.length < 2) throw new Error('The matrix is missing or has fewer than two rows.');
  const n = raw.length, weights = new Float64Array(n * n), notes: string[] = [];
  raw.forEach((row: unknown, i) => { if (!Array.isArray(row) || row.length !== n) throw new Error(`The matrix must be square: row ${i + 1} has ${Array.isArray(row) ? row.length : 0} values, expected ${n}.`); weights.set(floats(row, `Matrix row ${i + 1}`), i * n); });
  if (names !== undefined && (!Array.isArray(names) || names.length !== n)) throw new Error('The number of names does not match the size of the matrix.');
  let negative = 0, uneven = false, self = 0;
  for (let i = 0; i < n; i++) { if (weights[i * n + i]) { self++; weights[i * n + i] = 0; } for (let j = 0; j < n; j++) { if (weights[i * n + j]! < 0) negative++; if (Math.abs(weights[i * n + j]! - weights[j * n + i]!) > 1e-9) uneven = true; } }
  if (self) notes.push('Links of a node with itself are left out.');
  if (negative) notes.push(`${plural(negative, 'negative value')}. The network values use only positive links.`);
  notes.unshift(`${n} nodes, ${directed ?? uneven ? 'links have a direction' : 'links have no direction'}.`);
  return { kind: 'matrix', title, notes, n, labels: Array.isArray(names) ? names.map((v) => str(v)) : Array.from({ length: n }, (_, i) => `Node ${i + 1}`), weights, directed: directed ?? uneven };
}

/** Test data of one analysis method, see samples/analytics-groundtruth. */
function readTestCase(d: Record<string, unknown>): DataItem {
  const id = str(d.analyticId), title = `Test data for ${id}`, q = isObj(d.input) ? d.input : {}, fs = Number(q.samplingRateHz), notes = ['Synthetic data with a known answer.'];
  const signal = (channels: Float64Array[], names: string[], triggers?: Float64Array): DataItem => ({ kind: 'signal', title, notes, fs, startS: 0, names, units: names.map(() => 'uV'), channels, ...(triggers ? { triggers } : {}) });
  if (q.signal) return signal([floats(q.signal, 'Signal')], ['Signal'], q.triggerSamples ? floats(q.triggerSamples, 'Events') : undefined);
  if (Array.isArray(q.channels)) return signal(q.channels.map((c, i) => floats(c, `Channel ${i + 1}`)), q.channels.map((_, i) => `Channel ${i + 1}`));
  if (q.weights) return { ...matrixItem(title, q.weights, undefined), notes };
  const trains = q.trainAMs ? [floats(q.trainAMs, 'Train A'), floats(q.trainBMs, 'Train B')] : q.spikeTimesMs ? [floats(q.spikeTimesMs, 'Spikes')] : null;
  if (trains) {
    const all = trains.flatMap((t, i) => Array.from(t, (v) => [v, i] as const)).sort((a, b) => a[0] - b[0]), stim = q.stimulus ? floats(q.stimulus, 'Stimulus') : undefined;
    return { kind: 'spikes', title, notes: q.neurons ? [...notes, `The spikes of ${str(q.neurons)} neurons are pooled in one row.`] : notes, times: Float64Array.from(all, (v) => v[0]), ids: Uint32Array.from(all, (v) => v[1]), units: trains.length > 1 ? ['A', 'B'] : ['Unit 1'], durationMs: Number(q.durationMs) || (stim ? (1000 * stim.length) / fs : Math.ceil(all.at(-1)![0]) + 1), ...(q.triggersMs ? { triggersMs: floats(q.triggersMs, 'Events') } : {}), ...(stim ? { stimulus: stim, stimulusFs: fs } : {}) };
  }
  if (q.samplingRateHz && q.x && q.y) return signal([floats(q.x, 'x'), floats(q.y, 'y')], ['x', 'y']);
  if (q.values) return numbersTable(title, { value: floats(q.values, 'Values') }, notes);
  if (q.groupA) return numbersTable(title, { 'group A': floats(q.groupA, 'Group A'), 'group B': floats(q.groupB, 'Group B') }, notes);
  if (q.timeMs) return numbersTable(title, { time_ms: floats(q.timeMs, 'Time'), response: floats(q.response, 'Response') }, notes);
  if (q.x && q.y) return numbersTable(title, { x: floats(q.x, 'x'), y: floats(q.y, 'y') }, notes);
  throw new Error(`${id || 'This test file'} has no data that can be opened.`);
}

function readJson(d: unknown, title: string): DataItem[] {
  if (Array.isArray(d)) return d.length && d.every(isObj) ? [records(title, d)] : [matrixItem(title, d, undefined)];
  if (!isObj(d)) throw new Error('This JSON file holds no data that can be opened.');
  if (d.artifactType === 'CORTEXIA_ANALYTICS_TEST_CASE') return [readTestCase(d)];
  if (typeof d.format === 'string' && d.format.startsWith('cortexia-')) {
    const file = readLabFile(d);
    for (const r of file.runs) { const issues = validateConfig(getModel(r.modelId), r.config); if (hasBlockingIssue(issues)) throw new Error(issues.find((i) => i.severity === 'error')!.message); }
    return [{ kind: 'setup', title: file.title, notes: [`${plural(file.runs.length, 'run')} for the Lab.`], file }];
  }
  const names = d.regions ?? d.nodes ?? d.labels;
  if (d.matrix !== undefined) return [matrixItem(title, d.matrix, names, typeof d.directed === 'boolean' ? d.directed : undefined)];
  if (Array.isArray(d.windows)) return d.windows.map((w: unknown, i) => matrixItem(`${title}, window ${i + 1}`, isObj(w) ? w.matrix ?? w.fc ?? Object.values(w).find((v) => Array.isArray(v) && Array.isArray(v[0])) : w, names));
  if (Array.isArray(d.timeseries)) {
    const tr = Number(d.trSeconds); if (!(tr > 0)) throw new Error('The time between two samples (trSeconds) is missing.');
    const ch = d.timeseries.map((c, i) => floats(c, `Channel ${i + 1}`));
    return [{ kind: 'signal', title, notes: [`One sample every ${tr} s. Only slow changes can be seen.`], fs: Number((1 / tr).toPrecision(5)), startS: 0, names: Array.isArray(names) ? names.map((v) => str(v)) : ch.map((_, i) => `Channel ${i + 1}`), units: ch.map(() => 'a.u.'), channels: ch }];
  }
  if (Array.isArray(d.edges) && Array.isArray(d.nodes)) {
    const ids = d.nodes.map((v) => (isObj(v) ? str(v.id) : str(v))), at = new Map(ids.map((v, i) => [v, i])), n = ids.length, m = Array.from({ length: n }, () => new Array<number>(n).fill(0)), directed = d.directed === true;
    for (const e of d.edges) { const a = at.get(str(isObj(e) ? e.source : '')), b = at.get(str(isObj(e) ? e.target : '')), w = isObj(e) ? Number(e.weight ?? 1) : NaN; if (a === undefined || b === undefined || !Number.isFinite(w)) throw new Error('A link points to an unknown node or has no valid weight.'); m[a]![b] = w; if (!directed) m[b]![a] = w; }
    return [matrixItem(title, m, ids, directed)];
  }
  if (Array.isArray(d.tensor)) {
    const fs = Number(d.fsHz), t = d.tensor.map((r, i) => floats(r, `Trial ${i + 1}`)); if (!(fs > 0) || t.some((r) => r.length !== t[0]!.length)) throw new Error('All trials need the same length, and the sampling rate (fsHz) must be given.');
    return [{ kind: 'signal', title, notes: [`${t.length} trials. The first channel is their average.`], fs, startS: 0, names: ['Average', ...t.map((_, i) => `Trial ${i + 1}`)], units: ['a.u.', ...t.map(() => 'a.u.')], channels: [t[0]!.map((_, i) => t.reduce((s, r) => s + r[i]!, 0) / t.length), ...t] }];
  }
  if (d.grid !== undefined) {
    const x = Array.from(floats(d.xValues, 'xValues')), y = Array.from(floats(d.yValues, 'yValues')); if (!Array.isArray(d.grid) || d.grid.length !== y.length) throw new Error('The grid does not match its axes.');
    const data = new Float64Array(x.length * y.length); d.grid.forEach((r, i) => { const v = floats(r, `Grid row ${i + 1}`); if (v.length !== x.length) throw new Error('The grid does not match its axes.'); data.set(v, i * x.length); });
    return [{ kind: 'grid', title, notes: [`${y.length} × ${x.length} runs.`], x, y, xName: str(d.xParam, 'x'), yName: str(d.yParam, 'y'), metric: str(d.metric, 'value'), data, modelId: str(d.modelId) }];
  }
  if (Array.isArray(d.clusters) && d.clusters.every(isObj)) return [records(title, d.clusters)];
  if (Array.isArray(d.channels) && d.channels.every(isObj)) return [records(title, d.channels, Number(d.samplingFrequencyHz) > 0 ? [`Sampling rate of the recording: ${Number(d.samplingFrequencyHz)} Hz.`] : [])];
  if (typeof d.entityId === 'string' && typeof d.note === 'string') return [{ kind: 'note', title, notes: [], entityId: d.entityId, text: d.note }];
  const flat = Object.entries(d).filter(([, v]) => !isObj(v));
  if (!flat.length) throw new Error('This JSON file holds no data that can be opened.');
  return [tableItem(title, ['field', 'value'], flat.map(([k, v]) => [k, str(v, JSON.stringify(v))]))];
}

export interface ReadOptions { /** Sampling rate in Hz; empty means: take it from the time column. */ fs?: number | undefined; unit?: string }

/** Opens any supported file. Throws an error with a readable message when the data cannot be used. */
export function readDataFile(text: string, fileName: string, { fs, unit = '' }: ReadOptions = {}): DataItem[] {
  if (fs !== undefined && !(fs > 0 && Number.isFinite(fs))) throw new Error('The sampling rate must be a positive number.');
  if (text.length > MAX_CHARS) throw new Error('This file is too large for the browser (more than 40 MB).');
  if (!text.trim()) throw new Error('This file is empty.');
  if (/\.swc$/i.test(fileName)) {
    const nodes = parseSwc(text); if (nodes.length < 2 || nodes.some((q) => ![q.x, q.y, q.z, q.r].every(Number.isFinite))) throw new Error('This SWC file is damaged.');
    return [{ kind: 'tree', title: fileName, notes: [`${plural(nodes.length, 'point')}.`], nodes }];
  }
  if (/\.json$/i.test(fileName) || /^\s*[{[]/.test(text)) {
    let d: unknown; try { d = JSON.parse(text); } catch { throw new Error('This is not valid JSON.'); }
    return readJson(d, fileName);
  }
  return [readTable(text, fileName, fs, unit)];
}
