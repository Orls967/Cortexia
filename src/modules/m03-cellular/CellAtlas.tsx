import { lazy, Suspense, useState } from 'react';
import { DownloadLinks } from '../../components/media/AssetViewer';
import { Picker } from '../../components/media/PlatePicker';
import { useLoaded } from '../../components/media/useLoaded';
import { ProvenanceBadge } from '../../components/ui/ProvenanceBadge';
import { loadAssetJson } from '../../data/assets';

const ModelViewer = lazy(() => import('../../components/media/three/ModelViewer').then((m) => ({ default: m.ModelViewer })));

const ORGANELLES = [
  ['soma-nucleus', 'Nucleus', 'nucleus-chromatin'], ['nissl-rough-er', 'Rough ER (Nissl substance)', 'nissl-rough-er'], ['golgi-apparatus', 'Golgi stack', 'golgi-stack'], ['axonal-mitochondrion', 'Mitochondrion', 'mitochondrion-cristae'], ['microtubule-motors', 'Transport motors', 'microtubule-motor'], ['ais-ankyrin-g', 'Axon initial segment', 'ais-ankyrin-band'],
  ['myelin-lamellae', 'Myelin', 'myelin-spiral'], ['node-paranode-juxtaparanode', 'Node of Ranvier', 'node-ranvier-paranode'], ['synaptic-active-zone', 'Active zone', 'synaptic-active-zone'], ['psd95-scaffold', 'Postsynaptic density', 'psd95-lattice'], ['spine-apparatus', 'Spine apparatus', 'spine-apparatus'], ['astrocyte-bbb-endfoot', 'Blood-brain barrier', 'bbb-endfoot-capillary'],
] as const;
const PARTS = [
  ['spine-mushroom-mature', 'Mushroom spine, mature'], ['spine-thin-learning', 'Thin spine, ready to change'], ['spine-stubby-immature', 'Stubby spine'], ['spine-filopodium-motile', 'Filopodium, searching'], ['spine-branched-doublehead', 'Spine with two heads'], ['comp-spine-apparatus-er', 'Spine apparatus'],
  ['comp-presynaptic-active-zone', 'Presynaptic active zone'], ['comp-axon-initial-segment', 'Axon initial segment'], ['comp-node-of-ranvier', 'Node of Ranvier'], ['comp-mitochondrion-cristae', 'Mitochondrion'], ['comp-astrocytic-cradle', 'Astrocyte around a synapse'], ['comp-microglial-process', 'Microglial process'],
] as const;
const SPECIAL = [
  ['cochlear-hair-stereocilia', 'Hair cell of the inner ear'], ['retinal-bipolar-neuron', 'Retinal bipolar cell'], ['olfactory-ciliated-receptor', 'Olfactory receptor cell'], ['pacinian-mechanoreceptor', 'Pacinian corpuscle'], ['neuromuscular-junction', 'Neuromuscular junction'], ['remak-unmyelinated-cfiber', 'Bundle of unmyelinated fibres'],
  ['demyelinated-axon-lesion', 'Altered: loss of myelin'], ['excitotoxic-swollen-soma', 'Altered: swelling from too much glutamate'], ['plaque-associated-microglia', 'Altered: microglia at a plaque'], ['reactive-astrogliosis-scar', 'Altered: astrocyte scar'], ['spine-pruned-dendrite', 'Altered: dendrite with few spines'], ['tau-disrupted-microtubule', 'Altered: microtubules without tau'],
] as const;
const VARIANTS = [
  ['pyramidal-l5-young-sparse', 'Layer 5 pyramidal cell, young'], ['pyramidal-l5-mature-dense', 'Layer 5 pyramidal cell, mature'], ['pyramidal-ca1-ltp-spines', 'CA1 pyramidal cell with many spines'], ['purkinje-planar-highres', 'Purkinje cell, fine branches'], ['motor-alpha-giant-multipolar', 'Large motor neuron'], ['interneuron-martinotti-l1tuft', 'Martinotti cell'], ['interneuron-chandelier-cartridges', 'Chandelier cell'], ['retinal-ganglion-midget-parasol', 'Large and small ganglion cell'],
  ['microglia-ramified-surveillance', 'Microglia, watching'], ['microglia-bushy-intermediate', 'Microglia, activated'], ['microglia-ameboid-phagocytic', 'Microglia, cleaning up'], ['astrocyte-reactive-hypertrophic', 'Astrocyte, reactive'],
] as const;

const MATRIX = 'samples/cell-markers/cell-markers-matrix-30x24';
interface MarkerFile { scale: string; markers: string[]; cells: { cellId: string; name: string; expression: number[] }[] }

function MarkerTable({ activeId, onSelect }: { activeId: string; onSelect: (id: string) => void }) {
  const { data, error } = useLoaded('marker-matrix', () => loadAssetJson<MarkerFile>(`${MATRIX}.json`));
  if (error) return <div className="cx-banner cx-banner-rose" role="alert">The marker table could not be loaded: {error}</div>;
  if (!data) return <div className="cx-banner" role="status">Loading the marker table…</div>;
  return (
    <>
      <p className="cx-note">Filled: typical marker. Half: weak, or in part of the cells. Empty: not typical. These levels come from textbooks and are not measurements. Select a cell to open it.</p>
      <div className="cx-matrix-scroll" tabIndex={0} role="region" aria-label="Marker table">
        <table className="cx-matrix">
          <thead><tr><th scope="col">Cell</th>{data.markers.map((m) => <th key={m} scope="col"><span>{m.replace('(', ' (')}</span></th>)}</tr></thead>
          <tbody>
            {data.cells.map((c) => (
              <tr key={c.cellId} className={c.cellId === activeId ? 'active' : ''}>
                <th scope="row"><button type="button" onClick={() => onSelect(c.cellId)} aria-pressed={c.cellId === activeId}>{c.name}</button></th>
                {c.expression.map((v, i) => <td key={i}><i data-level={v} /><span className="sr-only">{v === 1 ? 'typical' : v > 0 ? 'weak or in part' : 'not typical'}</span></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <DownloadLinks files={[`${MATRIX}.csv`, `${MATRIX}.json`]} />
    </>
  );
}

const TABS = ['Organelles', 'Spines and compartments', 'Special and altered cells', 'Variants', 'Marker table'] as const;

/** Pictures, models and tables of the cellular module, grouped by question. Every tab loads only its own files. */
export function CellAtlas({ activeId, onSelect }: { activeId: string; onSelect: (id: string) => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Organelles');
  return (
    <section className="cx-card cx-atlas" aria-labelledby="cell-atlas-title">
      <div className="cx-card-title"><h2 id="cell-atlas-title">Cell atlas</h2><ProvenanceBadge status="SYNTHETIC_ILLUSTRATIVE" /></div>
      <div className="cx-library-groups" role="group" aria-label="Cell atlas sections">
        {TABS.map((t) => <button key={t} type="button" aria-pressed={t === tab} className={`cx-btn cx-btn-sm${t === tab ? ' cx-btn-primary' : ''}`} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      {tab === 'Organelles' && <Picker label="Part" options={ORGANELLES} image={(i) => `atlas-2d/ultrastructure/ultra-${i}.svg`} model={(o) => `models/studio-b/ultrastructure/org-${o[2]}.glb`} />}
      {tab === 'Spines and compartments' && <Picker label="Part" options={PARTS} model={([i]) => `models/studio-b/spines-and-compartments/${i}.glb`} />}
      {tab === 'Special and altered cells' && <Picker label="Cell" options={SPECIAL} model={([i]) => `models/studio-b/comparative/comp-${i}.glb`} />}
      {tab === 'Variants' && <Picker label="Shape" options={VARIANTS} model={([i]) => `models/swc-ext/swc-${i}.swc`} />}
      {tab === 'Marker table' && <MarkerTable activeId={activeId} onSelect={onSelect} />}
    </section>
  );
}

/** The selected cell with its own shape: detailed mesh on large screens, light mesh on small ones. */
export function WholeCell({ id, name, height }: { id: string; name: string; height: number }) {
  const [small] = useState(() => window.matchMedia('(max-width: 768px)').matches);
  const slug = id.toLowerCase();
  return (
    <Suspense fallback={<div className="cx-banner">Loading 3D viewer…</div>}>
      <ModelViewer path={small ? `models/studio-b/entities-lod2/${slug}-lod2.glb` : `models/studio-b/entities/${slug}.glb`} title={name} height={height} note="Shape generated with typical sizes for this cell type. It is not a traced cell, and long axons are cut short." />
    </Suspense>
  );
}
