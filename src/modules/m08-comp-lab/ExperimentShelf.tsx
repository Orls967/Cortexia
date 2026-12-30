import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AssetImage } from '../../components/media/AssetImage';
import { EntityMedia } from '../../components/media/EntityMedia';
import { useLoaded } from '../../components/media/useLoaded';
import { EntityRef } from '../../components/ui/EntityRef';
import { assetUrl, loadAssetJson } from '../../data/assets';
import { readLabFile, type LabFile, type LabRun } from '../../data/labFiles';
import { loadRegistry } from '../../data/registry';

const TYPES: Record<string, [name: string, card: string]> = {
  EXP_SINGLE_PARAM: ['One parameter', 'single-param'], EXP_MULTI_PARAM: ['Several parameters', 'multi-param'], EXP_PARAM_SWEEP: ['Sweep', 'param-sweep'], EXP_BASELINE_INTERVENTION: ['Before and after', 'baseline-intervention'], EXP_MODEL_COMPARISON: ['Compare models', 'model-comparison'],
  EXP_STOCHASTIC_REPEAT: ['Repeat with noise', 'stochastic-repeat'], EXP_SENSITIVITY: ['Sensitivity', 'sensitivity'], EXP_TIME_SERIES: ['Time series', 'time-series'], EXP_NETWORK_TOPOLOGY: ['Network structure', 'network-topology'], EXP_DIGITAL_TWIN: ['Digital Twin', 'digital-twin'],
};
const STIMULI = [['step-rheobase', 'Constant step'], ['linear-fi-ramp', 'Slow ramp'], ['pulse-train-20hz', 'Pulses at 20 Hz'], ['paired-pulse-50ms', 'Two spikes, 50 ms apart'], ['theta-burst-tbs', 'Theta bursts'], ['sinusoidal-10hz', 'Sine wave at 10 Hz'], ['zap-chirp-1-50hz', 'Rising tone, 1 to 50 Hz'], ['ou-in-vivo-noise', 'Coloured noise'], ['poisson-barrage', 'Random synaptic events'], ['voltage-clamp-steps', 'Voltage steps']] as const;
const DRUGS = [
  ['01-ttx-nav-block', 'Tetrodotoxin blocks sodium channels', 1], ['02-tea-kv-block', 'TEA blocks potassium channels', 1], ['03-4ap-ka-block', '4-AP blocks the A-current', 3], ['04-cd-cav-block', 'Cadmium blocks calcium channels', 2], ['05-zd7288-hcn-block', 'ZD7288 removes the sag current', 8], ['06-cnqx-ampar-block', 'CNQX blocks AMPA receptors', 13], ['07-apv-nmdar-block', 'APV blocks NMDA receptors', 14], ['08-zero-mg-nmdar', 'No magnesium', 14], ['09-bicuculline-gabaa', 'Bicuculline weakens inhibition', 21], ['10-baclofen-gabab', 'Baclofen strengthens inhibition', 17],
  ['11-high-ext-k-nernst', 'More potassium outside', 1], ['12-low-ext-na-nernst', 'Less sodium outside', 1], ['13-q10-temp-37c', 'Body temperature', 1], ['14-rall-impedance-mismatch', 'Unmatched branches', 10], ['15-shunting-inhibition', 'Four times more inhibition', 6], ['16-high-ca-stp-depression', 'More calcium outside', 16], ['17-stdp-timing-reversal', 'Reversed spike order', 24], ['18-kuramoto-critical-k', 'Stronger coupling', 27],
] as const;
const SHELVES = [['exp', 'Experiments'], ['stim', 'Stimuli'], ['drug', 'Drugs and changes'], ['file', 'Your file']] as const;

function Runs({ file, busy, onRun }: { file: LabFile; busy: boolean; onRun: (r: LabRun) => void }) {
  const [i, setI] = useState(0);
  const many = file.runs.length > 7;
  if (!file.runs.length) return null;
  return (
    <div className="cx-library-groups" role="group" aria-label="Runs">
      <span className="cx-note">Run it here:</span>
      {many && <select className="cx-select" aria-label="Run" value={i} onChange={(e) => setI(Number(e.target.value))}>{file.runs.map((r, k) => <option key={k} value={k}>{r.label}</option>)}</select>}
      {(many ? [file.runs[i]!] : file.runs).map((r, k) => <button key={k} type="button" className="cx-btn cx-btn-sm" disabled={busy} onClick={() => onRun(r)}>▶ {many ? 'Load and run' : r.label}</button>)}
    </div>
  );
}

function Remote({ path, busy, onRun }: { path: string; busy: boolean; onRun: (r: LabRun) => void }) {
  const { data, error } = useLoaded(path, () => loadAssetJson<unknown>(path).then(readLabFile));
  if (error) return <div className="cx-banner cx-banner-rose">{error}</div>;
  if (!data) return <div className="cx-banner" role="status">Loading…</div>;
  return <>{data.note && <p>{data.note}</p>}<Runs key={path} file={data} busy={busy} onRun={onRun} /><a className="cx-note" href={assetUrl(path)} download>Download this setup (JSON)</a></>;
}

/** Ready-made setups: 42 experiments, 10 stimuli, 18 drugs and changes, or a file from the reader's disk. */
export function ExperimentShelf({ modelId, busy, onRun }: { modelId: string; busy: boolean; onRun: (r: LabRun) => void }) {
  const [shelf, setShelf] = useState<(typeof SHELVES)[number][0]>('exp');
  const [type, setType] = useState('');
  const [exp, setExp] = useState<string | null>(null);
  const [stim, setStim] = useState<string>(STIMULI[0][0]);
  const [drug, setDrug] = useState<string | null>(null);
  const [own, setOwn] = useState<{ file: LabFile | null; error: string | null }>({ file: null, error: null });
  const { data: all } = useLoaded('experiments', () => loadRegistry('experiments'));
  const list = (all ?? []).filter((e) => !type || e.experimentType === type);
  const e = list.find((x) => x.id === exp) ?? list.find((x) => x.modelId === modelId) ?? list[0];
  const n = Number(modelId.slice(-3)), d = DRUGS.find((x) => x[0] === drug) ?? DRUGS.find((x) => x[2] === n) ?? DRUGS[0];
  const open = async (f: File | undefined) => {
    if (!f) return;
    try { if (f.size > 2e6) throw new Error('This file is too large for a setup file.'); setOwn({ file: readLabFile(JSON.parse(await f.text())), error: null }); }
    catch (x) { setOwn({ file: null, error: x instanceof SyntaxError ? 'This file is not valid JSON.' : x instanceof Error ? x.message : String(x) }); }
  };
  return (
    <section className="cx-card cx-atlas" aria-label="Ready-made experiments">
      <h2>Ready-made experiments</h2>
      <div className="cx-library-groups" role="group" aria-label="Collections">{SHELVES.map(([id, t]) => <button key={id} type="button" aria-pressed={id === shelf} className={`cx-btn cx-btn-sm${id === shelf ? ' cx-btn-primary' : ''}`} onClick={() => setShelf(id)}>{t}</button>)}</div>
      {shelf === 'exp' && (
        <>
          <div className="cx-studio-selects">
            <label>Type<select className="cx-select" value={type} onChange={(x) => { setType(x.target.value); setExp(null); }}><option value="">All types</option>{Object.entries(TYPES).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}</select></label>
            <label>Experiment<select className="cx-select" value={e?.id ?? ''} onChange={(x) => setExp(x.target.value)}>{list.map((x) => <option key={x.id} value={x.id}>{x.id}: {x.title}</option>)}</select></label>
          </div>
          {e && (
            <>
              <EntityMedia key={e.id} id={e.id} slots={['Experiment', 'Protocol']} bare title={e.title} />
              <Remote key={`f${e.id}`} path={`samples/experiments/${e.id.toLowerCase()}.cortexia-exp.json`} busy={busy} onRun={onRun} />
              <div className="cx-library-groups"><EntityRef id={e.id} label="Full entry" />{e.experimentType === 'EXP_DIGITAL_TWIN' && <Link className="cx-btn cx-btn-sm" to={`/lab/digital-twin/${e.id}`}>Open in the Digital Twin</Link>}{e.id === 'EXP-039' && <Link className="cx-btn cx-btn-sm" to="/analytics">Open in Analytics</Link>}</div>
            </>
          )}
          {type && <details><summary>What is “{TYPES[type]![0]}”?</summary><AssetImage path={`cards/experiment-types/exp-${TYPES[type]![1]}.svg`} alt={`Experiment type: ${TYPES[type]![0]}`} className="cx-plate" /></details>}
        </>
      )}
      {shelf === 'stim' && (
        <>
          <div className="cx-library-groups" role="group" aria-label="Stimuli">{STIMULI.map(([id, t]) => <button key={id} type="button" aria-pressed={id === stim} className={`cx-btn cx-btn-sm${id === stim ? ' cx-btn-primary' : ''}`} onClick={() => setStim(id)}>{t}</button>)}</div>
          <AssetImage key={stim} path={`cards/stimuli/stim-${stim}.svg`} alt={`Stimulus and response: ${STIMULI.find((x) => x[0] === stim)![1]}`} className="cx-plate" />
          <Remote path={`samples/stimuli/stim-${stim}.json`} busy={busy} onRun={onRun} />
        </>
      )}
      {shelf === 'drug' && (
        <>
          <div className="cx-library-groups" role="group" aria-label="Drugs and changes">{DRUGS.map(([id, t]) => <button key={id} type="button" aria-pressed={id === d[0]} className={`cx-btn cx-btn-sm${id === d[0] ? ' cx-btn-primary' : ''}`} onClick={() => setDrug(id)}>{t}</button>)}</div>
          <AssetImage key={d[0]} path={`diagrams/biophysical-perturbations/pert-${d[0]}.svg`} alt={`${d[1]}: before and after`} className="cx-plate" />
          <Remote path={`samples/biophysical-perturbations/pert-${d[0]}.json`} busy={busy} onRun={onRun} />
        </>
      )}
      {shelf === 'file' && (
        <>
          <p className="cx-note">Open an experiment, a preset or a perturbation file (JSON). It stays on your computer.</p>
          <input type="file" accept=".json,application/json" className="cx-input" aria-label="Setup file" onChange={(x) => { void open(x.target.files?.[0]); }} />
          {own.error && <div className="cx-banner cx-banner-rose" role="alert">{own.error}</div>}
          {own.file && <><h3>{own.file.title}</h3>{own.file.note && <p>{own.file.note}</p>}<Runs file={own.file} busy={busy} onRun={onRun} /></>}
        </>
      )}
    </section>
  );
}
