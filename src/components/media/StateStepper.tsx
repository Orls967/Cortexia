import { lazy, Suspense, useState } from 'react';

const ModelViewer = lazy(() => import('./three/ModelViewer').then((m) => ({ default: m.ModelViewer })));

/** Each state: model path, name, what happens. */
export interface StateGroup { id: string; name: string; states: [path: string, name: string, say: string][] }

/** Compares the states of one structure in a single 3D view. */
export function StateStepper({ groups, label = 'Structure', height = 400 }: { groups: StateGroup[]; label?: string; height?: number }) {
  const [id, setId] = useState(groups[0]!.id);
  const [step, setStep] = useState(0);
  const group = groups.find((g) => g.id === id) ?? groups[0]!, n = group.states.length, [path, name, say] = group.states[Math.min(step, n - 1)]!;
  return (
    <div className="cx-atlas">
      <div className="cx-studio-selects">
        <label>{label}
          <select className="cx-select" value={group.id} onChange={(e) => { setId(e.target.value); setStep(0); }}>
            {groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
        </label>
      </div>
      <div className="cx-library-groups" role="group" aria-label={`States of ${group.name}`}>
        {group.states.map(([p, s], i) => <button key={p} type="button" aria-pressed={i === step} className={`cx-btn cx-btn-sm${i === step ? ' cx-btn-primary' : ''}`} onClick={() => setStep(i)}>{i + 1}. {s}</button>)}
      </div>
      <p className="cx-note" aria-live="polite"><strong>{name}.</strong> {say}</p>
      <Suspense fallback={<div className="cx-banner">Loading 3D viewer…</div>}>
        <ModelViewer path={path} title={`${group.name}: ${name}`} height={height} />
      </Suspense>
    </div>
  );
}
