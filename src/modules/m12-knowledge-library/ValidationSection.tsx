import { useState } from 'react';
import { AssetImage } from '../../components/media/AssetImage';
import { useLoaded } from '../../components/media/useLoaded';
import { EntityRef } from '../../components/ui/EntityRef';
import { ViewTabs } from '../../components/ui/ViewTabs';
import { assetUrl, loadAssetJson } from '../../data/assets';
import { VALIDATION_CASES, type ValidationCase } from '../../kernels/validation/cases';
import { useLabStore } from '../../stores/labStore';

interface Spec { level: string; condition: string; expected: string; tolerance: string; referenceId: string; checks: { label: string; criterion: string; measured: string; passed: boolean }[]; discrepancy?: string }
const SEAL: Record<string, [string, string]> = { 1: ['level-1-analytical', 'Level 1: compared with an exact formula'], 2: ['level-2-numerical', 'Level 2: numerical accuracy'], 3: ['level-3-qualitative', 'Level 3: behaviour'], 4: ['level-4-published-benchmark', 'Level 4: published values'] };

function Evidence({ id, title }: { id: string; title: string }) {
  const [tab, setTab] = useState<'plot' | 'conv' | 'spec'>('plot'), low = id.toLowerCase();
  const { data } = useLoaded(`spec:${id}`, () => loadAssetJson<Spec>(`validation/specs/${low}.spec.json`));
  const seal = SEAL[/LEVEL_(\d)/.exec(data?.level ?? '')?.[1] ?? ''];
  return (
    <div className="cx-atlas">
      <div className="cx-seal-row">{seal && <AssetImage path={`validation/seals/${seal[0]}.svg`} alt={seal[1]} />}{data && <p className="cx-note"><strong>Test:</strong> {data.condition}<br /><strong>Expected:</strong> {data.expected}</p>}</div>
      <ViewTabs label="Evidence" tabs={[['plot', 'Result'], ['conv', 'Accuracy'], ['spec', 'Allowed difference']]} value={tab} onChange={setTab} />
      {tab === 'plot' && <AssetImage path={`validation/plots/${low}.svg`} alt={`${title}: result of the test`} className="cx-plate" />}
      {tab === 'conv' && <AssetImage path={`validation/convergence/conv-${low}.svg`} alt={`${title}: error against step size or sample size`} className="cx-plate" />}
      {tab === 'spec' && data && (
        <>
          <p>{data.tolerance}</p>
          <div className="cx-table-wrap"><table className="cx-table">
            <thead><tr><th>Check</th><th>Allowed</th><th>Stored result</th></tr></thead>
            <tbody>{data.checks.map((c) => <tr key={c.label}><td>{c.label}</td><td>{c.criterion}</td><td>{c.measured}</td></tr>)}</tbody>
          </table></div>
          {data.discrepancy && <div className="cx-banner cx-banner-amber">{data.discrepancy}</div>}
          <div className="cx-library-groups"><EntityRef id={data.referenceId} /><a className="cx-btn cx-btn-sm" href={assetUrl(`validation/specs/${low}.spec.json`)} download>Record (JSON)</a></div>
        </>
      )}
    </div>
  );
}

function CaseRow({ vc }: { vc: ValidationCase }) {
  const [open, setOpen] = useState(false);
  const res = useLabStore((s) => s.validations[vc.id]);
  const run = useLabStore((s) => s.runValidationCase);
  const busy = useLabStore((s) => s.jobStatus === 'RUNNING');
  return (
    <div className="cx-card cx-atlas">
      <div className="cx-seal-row" style={{ justifyContent: 'space-between' }}>
        <div>
          <strong>{vc.title}</strong>
          <div className="cx-note"><span className="tabular">{vc.id}</span>, {vc.modelIds.join(', ')}. {vc.reference}</div>
        </div>
        <div className="cx-library-groups">
          {res && <AssetImage path={`validation/seals/${res.passed ? 'status-pass-verified' : 'status-fail-diverged'}.svg`} alt={res.passed ? `Passed in ${res.elapsedMs.toFixed(0)} ms` : 'Failed'} className="cx-seal" />}
          <button type="button" className="cx-btn cx-btn-sm cx-btn-primary" disabled={busy} onClick={() => void run(vc.id)}>Run</button>
          <button type="button" className="cx-btn cx-btn-sm" aria-expanded={open} onClick={() => setOpen((v) => !v)}>{open ? 'Hide evidence' : 'Show evidence'}</button>
        </div>
      </div>
      {res && (
        <div className="cx-subpanel tabular" role="status">
          {res.checks.map((c, i) => <div key={i}>{c.passed ? '✓' : '✗'} {c.label}: {c.measured} ({c.criterion})</div>)}
          {res.discrepancy && <div className="cx-banner cx-banner-amber">{res.discrepancy}</div>}
        </div>
      )}
      {open && <Evidence id={vc.id} title={vc.title} />}
    </div>
  );
}

export function ValidationSection() {
  const run = useLabStore((s) => s.runValidationCase);
  const busy = useLabStore((s) => s.jobStatus === 'RUNNING');
  const results = useLabStore((s) => s.validations);
  const done = VALIDATION_CASES.filter((c) => results[c.id]), ok = done.filter((c) => results[c.id]!.passed).length;
  return (
    <>
      <div className="cx-seal-row" style={{ justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20 }}>Do the models give the right answers? {VALIDATION_CASES.length} tests you can run</h1>
          <p className="cx-note">Each test compares a model with a formula, a published value or a known behaviour. It runs in your browser.</p>
        </div>
        <div className="cx-library-groups">
          {done.length > 0 && <span role="status">{ok} of {done.length} passed</span>}
          <button type="button" className="cx-btn cx-btn-primary" disabled={busy} onClick={() => { void (async () => { for (const vc of VALIDATION_CASES) await run(vc.id); })(); }}>Run all {VALIDATION_CASES.length}</button>
        </div>
      </div>
      {VALIDATION_CASES.map((vc) => <CaseRow key={vc.id} vc={vc} />)}
    </>
  );
}
