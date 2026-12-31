import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AssetImage } from '../../components/media/AssetImage';
import { useLoaded } from '../../components/media/useLoaded';
import { loadAssetJson } from '../../data/assets';
import { FigureChooser } from './FigureChooser';

interface Baseline { benchmarkId: string; workload: string; unit: string; target: string; targetMet: boolean; environment: string; note?: string; measured: { p50: number; p95: number; growthMb?: number } }
interface Checklist { note: string; entries: { criterion: string; level: string; assetSupport: string; check: string }[] }
const IDS = Array.from({ length: 10 }, (_, i) => `bm-${String(i + 1).padStart(3, '0')}`);
const loadBaselines = () => Promise.all(IDS.map((id) => loadAssetJson<Baseline>(`samples/benchmark-baselines/${id}.baseline.json`)));

function Speed() {
  const { data, error } = useLoaded('about:bench', loadBaselines), [open, setOpen] = useState(IDS[3]!);
  if (error) return <p className="cx-banner cx-banner-rose" role="alert">{error}</p>;
  const now = data?.find((b) => b.benchmarkId.toLowerCase() === open);
  return (
    <section className="cx-card" aria-label="Speed">
      <h2>Speed</h2>
      <p>Measured on one computer (Apple silicon). Yours may be slower or faster.</p>
      {!data ? <p className="cx-note">Loading the measurements…</p> : (
        <div className="cx-table-wrap" tabIndex={0} role="region" aria-label="Table of measurements"><table className="cx-table">
          <thead><tr><th scope="col">Task</th><th scope="col">Target</th><th scope="col">Measured (median)</th><th scope="col">Result</th></tr></thead>
          <tbody>{data.map((b) => (
            <tr key={b.benchmarkId}>
              <th scope="row"><button type="button" className="cx-link" aria-pressed={now === b} onClick={() => setOpen(b.benchmarkId.toLowerCase())}>{b.workload}</button></th>
              <td>{b.target}</td><td className="tabular">{b.measured.growthMb !== undefined ? `growth ${b.measured.growthMb}` : b.measured.p50} {b.unit}</td><td>{b.targetMet ? 'Met' : 'Not met'}</td>
            </tr>))}</tbody>
        </table></div>
      )}
      {now && <AssetImage key={open} path={`diagrams/benchmark-telemetry/tel-${open}.svg`} alt={`${now.workload}: every measurement. Median ${now.measured.p50} ${now.unit}.`} className="cx-plate" />}
    </section>
  );
}

function Accessibility() {
  const { data, error } = useLoaded('about:a11y', () => loadAssetJson<Checklist>('accessibility/a11y-wcag22-audit-checklist.json'));
  return (
    <section className="cx-card" aria-label="Accessibility">
      <h2>Accessibility</h2>
      {error && <p className="cx-banner cx-banner-rose" role="alert">{error}</p>}
      {data && <p>{data.note}</p>}
      {data && (
        <div className="cx-table-wrap" tabIndex={0} role="region" aria-label="Table of accessibility checks"><table className="cx-table">
          <thead><tr><th scope="col">WCAG 2.2 criterion</th><th scope="col">What was done</th><th scope="col">How it was checked</th></tr></thead>
          <tbody>{data.entries.map((e) => <tr key={e.criterion}><th scope="row">{e.criterion} ({e.level})</th><td>{e.assetSupport}</td><td>{e.check}</td></tr>)}</tbody>
        </table></div>
      )}
      <AssetImage path="print-light/a11y-wcag-contrast-matrix.png" alt="Table of contrast ratios between text colours and backgrounds. All values are at least 4.5 to 1." className="cx-plate" />
    </section>
  );
}

export function ChecksPanel() {
  return (
    <>
      <section className="cx-card" aria-label="Science">
        <h2>Science</h2>
        <p>Models are compared with exact solutions and published values. The <Link to="/knowledge/validation">validation page</Link> runs these cases in your browser.</p>
      </section>
      <Speed />
      <Accessibility />
      <FigureChooser title="Requirements" list="requirements" intro="What the app had to do, and how each point is checked." />
      <FigureChooser title="Known risks" list="risks" />
    </>
  );
}
