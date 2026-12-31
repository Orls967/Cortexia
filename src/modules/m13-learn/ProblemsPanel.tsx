import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLoaded } from '../../components/media/useLoaded';
import { ViewTabs } from '../../components/ui/ViewTabs';
import { loadAssetJson } from '../../data/assets';
import { judge, readNumber } from './practice';

interface Problem { number: number; task: string; modelId?: string; preset?: string; answer?: number; unit?: string; tolerance?: number; solution?: string; goodAnswer?: string[] }
interface ProblemSet { trackTitle: string; problems: Problem[] }
const LEVELS = [['undergrad', 'First steps'], ['graduate', 'Advanced'], ['research', 'Research']] as const;
type Level = (typeof LEVELS)[number][0];

function ProblemCard({ p }: { p: Problem }) {
  const id = useId(), [text, setText] = useState(''), [checked, setChecked] = useState<string | null>(null), [open, setOpen] = useState(false);
  const value = checked === null ? null : readNumber(checked), open_ = p.answer === undefined;
  const verdict = value === null || p.answer === undefined ? null : judge(value, p.answer, p.tolerance ?? 0);
  return (
    <li className="cx-card cx-learn-problem">
      <h3>Problem {p.number}</h3>
      <p>{p.task}</p>
      {p.modelId && <p className="cx-note"><Link to={`/lab/${p.modelId}`}>Open {p.modelId} in the Lab</Link>{p.preset ? ` and choose the preset “${p.preset}”.` : '.'}</p>}
      {!open_ && (
        <form className="cx-library-groups" onSubmit={(e) => { e.preventDefault(); setChecked(text); }}>
          <label htmlFor={id}>Your answer{p.unit ? ` in ${p.unit}` : ''}</label>
          <input id={id} className="cx-input tabular" inputMode="decimal" autoComplete="off" value={text} onChange={(e) => { setText(e.target.value); setChecked(null); }} style={{ width: 120 }} />
          <button type="submit" className="cx-btn cx-btn-primary" disabled={!text.trim()}>Check</button>
        </form>
      )}
      <div aria-live="polite">
        {checked !== null && value === null && <p className="cx-banner cx-banner-amber">Please enter a number.</p>}
        {verdict && <p className={`cx-banner ${verdict === 'right' ? 'cx-banner-emerald' : 'cx-banner-amber'}`}>{verdict === 'right' ? `Right. The model gives ${p.answer}${p.unit ? ` ${p.unit}` : ''}.` : verdict === 'high' ? 'Too high.' : 'Too low.'}</p>}
      </div>
      <button type="button" className="cx-btn cx-btn-sm" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Show'} {open_ ? 'what a good answer contains' : 'the solution'}</button>
      {open && (open_ ? <ul>{p.goodAnswer?.map((g) => <li key={g}>{g}</li>)}</ul> : <p><strong className="tabular">{p.answer}{p.unit ? ` ${p.unit}` : ''}</strong> (accepted: ±{p.tolerance}). {p.solution}</p>)}
    </li>
  );
}

/** Problem sets. The answers were calculated by the models of the Lab, so readers can check every number there. */
export function ProblemsPanel({ tracks }: { tracks: string[] }) {
  const [track, setTrack] = useState(tracks[0]!), [level, setLevel] = useState<Level>('undergrad'), key = `${track}-${level}`;
  const { data, error } = useLoaded(`pset:${key}`, () => loadAssetJson<ProblemSet>(`curriculum/problem-sets/pset-${key}.json`));
  return (
    <section className="cx-learn-panel" aria-label="Problems">
      {tracks.length > 1 && <ViewTabs label="Problem set" tabs={tracks.map((t) => [t, TRACK_NAME[t.slice(9)] ?? t] as const)} value={track} onChange={setTrack} />}
      <ViewTabs label="Level" tabs={LEVELS} value={level} onChange={setLevel} />
      {error && <p className="cx-banner cx-banner-rose" role="alert">{error}</p>}
      {data && <ol className="cx-learn-problems">{data.problems.map((p) => <ProblemCard key={`${key}-${p.number}`} p={p} />)}</ol>}
    </section>
  );
}
const TRACK_NAME: Record<string, string> = { neuron: 'Single neurons', synapse: 'Synapses', population: 'Populations and rhythms', network: 'Spiking networks', plasticity: 'Learning', connectome: 'Brain networks' };
