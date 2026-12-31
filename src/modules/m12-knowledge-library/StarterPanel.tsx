import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { VisualLibrary } from '../../components/media/VisualLibrary';
import { assetUrl, loadAssetText } from '../../data/assets';
import { useResearchStore } from '../../stores/researchStore';

const BUNDLES: [string, string, string][] = [
  ['starter-hh-ttx-tea-pharmacology', 'What happens when a channel is blocked?', 'Three runs of one membrane: control, sodium block, potassium block.'],
  ['starter-izhikevich-5-firing-classes', 'Five firing patterns from one model', 'Regular, bursting, chattering, fast and low-threshold cells.'],
  ['starter-brunel-ei-phase-regimes', 'Four states of a balanced network', 'The same network with weaker or stronger inhibition.'],
  ['starter-stdp-bcm-plasticity', 'Order of spikes decides', 'Stronger or weaker synapse, depending on which cell fires first.'],
  ['starter-connectome-hub-lesion', 'Removing hubs or random regions', 'A synthetic 68-region network with and without its hubs.'],
  ['starter-digital-twin-exp040-042', 'The parts behind the Digital Twin', 'Five runs, from single cells to rhythms of many areas.'],
];
const SHEETS: [string, string][] = [['nb-01-hodgkin-huxley-pharmacology', 'Blocking ion channels'], ['nb-02-izhikevich-firing-zoo', 'Name the firing pattern'], ['nb-03-stdp-learning-window', 'Measure the learning window'], ['nb-04-brunel-ei-phase-diagram', 'Find the balanced state'], ['nb-05-eeg-spectral-wavelet-lab', 'Rhythm in an EEG signal'], ['nb-06-digital-twin-ablation-study', 'What is lost without hubs?']];

/** Ready-made runs and worksheets that open in the reader's own workspace. */
export function StarterPanel() {
  const importBundle = useResearchStore((s) => s.importBundleJson), setActive = useResearchStore((s) => s.setActiveNotebook), navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const open = (path: string, to: string) => {
    setError(null);
    loadAssetText(path).then((t) => { importBundle(t); const id = (JSON.parse(t) as { notebooks: { id: string }[] }).notebooks[0]?.id; if (id) setActive(id); navigate(to); }).catch((e: unknown) => setError(e instanceof Error ? e.message : String(e)));
  };
  return (
    <>
      {error && <div className="cx-banner cx-banner-rose" role="alert">{error}</div>}
      <section className="cx-card cx-atlas" aria-labelledby="starter-runs">
        <h2 id="starter-runs">Finished runs with notes</h2>
        <div className="cx-grid-auto">
          {BUNDLES.map(([f, name, what]) => (
            <div key={f} className="cx-subpanel">
              <strong>{name}</strong><span className="cx-note">{what}</span>
              <div className="cx-library-groups" style={{ marginTop: 'auto' }}>
                <button type="button" className="cx-btn cx-btn-sm cx-btn-primary" aria-label={`Open: ${name}`} onClick={() => open(`samples/bundles/${f}.cortexia.json`, '/research')}>Open</button>
                <a className="cx-btn cx-btn-sm" href={assetUrl(`samples/bundles/${f}.cortexia.json`)} download aria-label={`Download: ${name}`}>File</a>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="cx-card cx-atlas" aria-labelledby="starter-sheets">
        <h2 id="starter-sheets">Worksheets to fill in</h2>
        <div className="cx-library-groups">{SHEETS.map(([f, name]) => <button key={f} type="button" className="cx-btn cx-btn-sm" onClick={() => open(`samples/notebooks/${f}.json`, '/research/notebook')}>{name}</button>)}</div>
      </section>
      <VisualLibrary page="research" title="Jupyter notebooks and all templates" intro="Python notebooks that repeat the models and the analysis methods outside the browser." />
    </>
  );
}
