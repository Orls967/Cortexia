import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AssetImage } from '../../components/media/AssetImage';
import { useLoaded } from '../../components/media/useLoaded';
import { EntityRef } from '../../components/ui/EntityRef';
import { ProvenanceBadge } from '../../components/ui/ProvenanceBadge';
import { ViewTabs } from '../../components/ui/ViewTabs';
import { assetUrl } from '../../data/assets';
import { COMPILED } from '../../data/datasetOrigin';
import { loadRegistry } from '../../data/registry';
import type { DatasetEntity } from '../../data/types';
import { DatasetPreview } from './DatasetPreview';

const B = 'badges/provenance-sources/';
const REPO: Record<string, [string, string]> = { ALLEN_BRAIN_ATLAS: ['Allen Brain Atlas', 'repo-allen-brain-atlas'], DANDI_ARCHIVE: ['DANDI Archive', 'repo-dandi'], EBRAINS: ['EBRAINS', 'repo-ebrains'], MODELDB: ['ModelDB', 'repo-modeldb'], NEUROMORPHO_ORG: ['NeuroMorpho.Org', 'repo-neuromorpho'], OPENNEURO: ['OpenNeuro', 'repo-openneuro'] };
const LICENCE: Record<string, [string, string]> = { 'CC-BY-4.0': ['CC BY 4.0', 'license-cc-by-4-0'], 'CC0-1.0': ['CC0 1.0', 'license-cc0-1-0'], ALLEN_NONCOMMERCIAL: ['Allen Institute, non-commercial', 'license-allen-noncommercial'], SYNTHETIC_INTERNAL: ['Made by Cortexia', 'license-synthetic-internal'] };

const Origin = ({ id }: { id: string }) => <ProvenanceBadge status={COMPILED.has(id) ? 'ATLAS_DERIVED' : 'SYNTHETIC_SIMULATION'} text={COMPILED.has(id) ? 'From publications' : 'Made by Cortexia'} />;

function Badges({ d }: { d: DatasetEntity }) {
  const r = REPO[d.sourceRepository], l = LICENCE[d.license];
  return <div className="cx-badge-row">{r && <AssetImage path={`${B}${r[1]}.svg`} alt={`Modelled on: ${r[0]}`} />}{l && <AssetImage path={`${B}${l[1]}.svg`} alt={`Licence: ${l[0]}`} />}</div>;
}

function DatasetDetail({ d }: { d: DatasetEntity }) {
  const [tab, setTab] = useState<'data' | 'sheet'>('data'), id = d.id.toLowerCase();
  return (
    <section className="cx-card cx-atlas" aria-labelledby="dset-title">
      <div className="cx-card-title"><h2 id="dset-title">{d.title}</h2><span className="cx-library-groups"><EntityRef id={d.id} /><Origin id={d.id} /></span></div>
      <Badges d={d} />
      <ViewTabs label="View" tabs={[['data', 'Look at the data'], ['sheet', 'Datasheet']]} value={tab} onChange={setTab} />
      {tab === 'data' ? <DatasetPreview datasetId={d.id} /> : <AssetImage path={`cards/datasheets/datasheet-${id}.svg`} alt={`Datasheet: ${d.description} ${d.attributionText}`} className="cx-plate" />}
      <div className="cx-library-groups">
        <a className="cx-btn cx-btn-sm" href={assetUrl(`samples/datasets-preview/preview-${id}.json`)} download>Data (JSON)</a>
        <a className="cx-btn cx-btn-sm" href={assetUrl(`exports/datacards/${id}.datacard.json`)} download>Data card (schema.org)</a>
        <Link className="cx-btn cx-btn-sm" to="/analytics/import">Analyse data in Cortexia</Link>
        {d.references.map((r) => <EntityRef key={r} id={r} />)}
      </div>
    </section>
  );
}

export function DatasetSection({ datasetId }: { datasetId: string | undefined }) {
  const { data } = useLoaded('datasets', () => loadRegistry('datasets'));
  const all = data ?? [], chosen = all.find((d) => d.id === datasetId);
  return (
    <>
      <h1 style={{ margin: 0, fontSize: 20 }}>{all.length || 22} datasets: what is in them and where they come from</h1>
      <div className="cx-banner cx-banner-amber">
        <strong>Read this first.</strong> Cortexia does not copy recordings from the archives. Every dataset names the archive it is modelled on, and every picture says whether the numbers were compiled from a publication, calculated or generated.
      </div>
      {chosen && <DatasetDetail key={chosen.id} d={chosen} />}
      <div className="cx-grid-auto">
        {all.map((d) => (
          <div key={d.id} className="cx-card" style={{ display: 'flex', flexDirection: 'column', gap: 8, ...(d.id === datasetId ? { borderColor: 'var(--accent-ice-blue)' } : {}) }}>
            <div className="cx-card-title"><EntityRef id={d.id} /><Origin id={d.id} /></div>
            <AssetImage path={`illustrations/datasets/${d.id.toLowerCase()}.svg`} alt={`Preview of ${d.title}`} className="cx-plate" />
            <Link to={`/knowledge/datasets/${d.id}`} onClick={() => window.scrollTo(0, 0)}><strong>{d.title}</strong></Link>
            <p className="cx-note">{d.description}</p>
            <div style={{ marginTop: 'auto' }}><Badges d={d} /></div>
          </div>
        ))}
      </div>
    </>
  );
}
