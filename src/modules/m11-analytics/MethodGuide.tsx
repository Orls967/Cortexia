import { useState } from 'react';
import { AssetImage } from '../../components/media/AssetImage';
import { EntityRef } from '../../components/ui/EntityRef';
import { ViewTabs } from '../../components/ui/ViewTabs';
import { assetUrl, loadAssetText } from '../../data/assets';
import { readDataFile, type DataItem } from '../../data/importData';

export type Workspace = 'signals' | 'spikes' | 'networks' | 'stats';
const METHODS: Record<Workspace, [string, string][]> = {
  signals: [['001', 'Band-pass filter without delay'], ['002', 'Filter with a fixed delay (FIR)'], ['003', 'Fourier transform'], ['004', 'Power spectrum by Welch'], ['005', 'Spectrogram'], ['006', 'Wavelets'], ['007', 'Average response (ERP)'], ['008', 'Cleaning the signal'], ['015', 'Do two signals swing together?']],
  spikes: [['009', 'Spike raster and firing rate'], ['010', 'Time between spikes'], ['011', 'Variability of spike counts'], ['012', 'Response to a stimulus (PSTH)'], ['013', 'What makes a neuron fire?'], ['014', 'Do two neurons fire together?']],
  networks: [['016', 'Connections per node'], ['017', 'Neighbourhoods and bridges'], ['018', 'Small world?'], ['019', 'Groups in a network']],
  stats: [['020', 'Describe a sample'], ['021', 'Correlation'], ['022', 'Regression'], ['023', 'Bootstrap interval'], ['024', 'Are two groups different?'], ['025', 'Fit a model and test its settings'], ['026', 'Which model is enough?']],
};

/** One method at a time: what it does, its limits always beside it, the steps, and data with a known answer. */
export function MethodGuide({ workspace, onOpen }: { workspace: Workspace; onOpen: (item: DataItem) => void }) {
  const list = METHODS[workspace];
  const [no, setNo] = useState(list[0]![0]);
  const [view, setView] = useState<'example' | 'steps'>('example');
  const [error, setError] = useState<string | null>(null);
  const [id, title] = list.find((m) => m[0] === no)!, test = `samples/analytics-groundtruth/gt-analytic-${id}.json`;
  const load = () => { setError(null); loadAssetText(test).then((t) => onOpen(readDataFile(t, `gt-analytic-${id}.json`)[0]!)).catch((e: unknown) => setError(e instanceof Error ? e.message : String(e))); };
  return (
    <section className="cx-card cx-atlas" aria-labelledby="method-guide-title">
      <div className="cx-card-title"><h2 id="method-guide-title">Which method, and what can go wrong?</h2><EntityRef id={`ANALYTIC-${id}`} /></div>
      <label className="cx-chooser">Method
        <select className="cx-select" value={no} onChange={(e) => setNo(e.target.value)}>{list.map(([k, name]) => <option key={k} value={k}>{name}</option>)}</select>
      </label>
      <ViewTabs label="View" tabs={[['example', 'Example'], ['steps', 'Step by step']]} value={view} onChange={setView} />
      <div className="cx-pair both">
        {view === 'example'
          ? <AssetImage key={`e${id}`} path={`illustrations/analytics/analytic-${id}.svg`} alt={`${title}: example data and the result`} className="cx-plate" />
          : <AssetImage key={`s${id}`} path={`diagrams/analytics-pipelines/pipe-analytic-${id}.svg`} alt={`${title}: the steps and the settings`} className="cx-plate" />}
        <AssetImage key={`l${id}`} path={`cards/analytics-warnings/analytic-${id}-limits.svg`} alt={`${title}: what it needs, when it goes wrong and what it does not show`} className="cx-plate" />
      </div>
      <div className="cx-library-groups">
        <button type="button" className="cx-btn cx-btn-sm cx-btn-primary" onClick={load}>Open the test data here</button>
        <a className="cx-btn cx-btn-sm" href={assetUrl(test)} download>Test data with answers (JSON)</a>
        <a className="cx-btn cx-btn-sm" href={assetUrl(`exports/analytics-python/analytic_${id}.py`)} download>Python script</a>
      </div>
      {error && <div className="cx-banner cx-banner-rose" role="alert">{error}</div>}
    </section>
  );
}
