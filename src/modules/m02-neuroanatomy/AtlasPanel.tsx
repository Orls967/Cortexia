import { lazy, Suspense, useState } from 'react';
import { AssetImage } from '../../components/media/AssetImage';
import { ProvenanceBadge } from '../../components/ui/ProvenanceBadge';
import type { AnatomicalEntity } from '../../data/types';

const ModelViewer = lazy(() => import('../../components/media/three/ModelViewer').then((m) => ({ default: m.ModelViewer })));

/** A picture with the matching 3D model, which loads when the reader asks for it. */
function Pair({ image, alt, model, title, height = 360 }: { image?: string; alt: string; model?: string | undefined; title: string; height?: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`cx-pair${open && model && image ? ' both' : ''}`}>
      {image && <AssetImage path={image} alt={alt} className="cx-plate" />}
      {model && (open
        ? <Suspense fallback={<div className="cx-banner">Loading 3D viewer…</div>}><ModelViewer path={model} title={title} height={height} /></Suspense>
        : <button type="button" className="cx-btn" onClick={() => setOpen(true)}>Show in 3D</button>)}
    </div>
  );
}

type Plane = 'axial' | 'coronal' | 'sagittal';
const signed = (v: number) => `${v < 0 ? 'm' : 'p'}${String(Math.abs(v)).padStart(2, '0')}`;
// Each picture shows 200 mm; `at` is the point in its middle and `uv` picks the two axes it shows.
const PLANES: Record<Plane, { axis: 0 | 1 | 2; letter: string; from: number; to: number; step: number; at: [number, number]; uv: [0 | 1 | 2, 0 | 1 | 2]; label: string }> = {
  axial: { axis: 2, letter: 'z', from: -40, to: 72, step: 8, at: [0, -18], uv: [0, 1], label: 'Axial: from below to above' },
  coronal: { axis: 1, letter: 'y', from: -80, to: 60, step: 10, at: [0, 8], uv: [0, 2], label: 'Coronal: from back to front' },
  sagittal: { axis: 0, letter: 'x', from: -63, to: 63, step: 9, at: [-18, 8], uv: [1, 2], label: 'Sagittal: from left to right' },
};

function Slices({ active }: { active: AnatomicalEntity | undefined }) {
  const c = active?.mniCentroidMm ?? null;
  const [moved, setMoved] = useState<{ id: string; at: Partial<Record<Plane, number>> }>({ id: '', at: {} });
  const mine = moved.id === active?.id ? moved.at : {};
  return (
    <>
      <p className="cx-note">{c ? `The slices follow the selected structure. The ring marks the centre of ${active!.canonicalName}.` : 'Select a structure with a position to move the slices to it.'}</p>
      <div className="cx-slices">
        {(Object.keys(PLANES) as Plane[]).map((plane) => {
          const p = PLANES[plane];
          const near = Math.min(p.to, Math.max(p.from, Math.round((c?.[p.axis] ?? 0) / p.step) * p.step));
          const v = mine[plane] ?? near;
          const ring = c && Math.abs(c[p.axis] - v) <= p.step ? [50 + (c[p.uv[0]] - p.at[0]) / 2, 50 - (c[p.uv[1]] - p.at[1]) / 2] : null;
          return (
            <div key={plane}>
              <div className="cx-slice">
                <AssetImage path={`atlas-2d/mni-stack/${plane}/${p.letter}-${signed(v)}.png`} alt={`${plane} slice at ${p.letter} = ${v} mm`} eager />
                {ring && <span className="cx-slice-ring" style={{ left: `${ring[0]}%`, top: `${ring[1]}%` }} />}
              </div>
              <label className="cx-note">{p.label}
                <input type="range" min={p.from} max={p.to} step={p.step} value={v} aria-valuetext={`${v} mm`} onChange={(e) => setMoved({ id: active?.id ?? '', at: { ...mine, [plane]: Number(e.target.value) } })} />
              </label>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Chooser({ label, options, value, onChange }: { label: string; options: readonly (readonly [string, string, ...unknown[]])[]; value: string; onChange: (v: string) => void }) {
  return (
    <label className="cx-chooser">{label}
      <select className="cx-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select>
    </label>
  );
}

const SECTIONS = [
  ['midbrain-superior-colliculus', 'Midbrain, superior colliculus'], ['midbrain-inferior-colliculus', 'Midbrain, inferior colliculus'], ['pons-rostral-locus-coeruleus', 'Pons, upper part'], ['pons-caudal-facial-colliculus', 'Pons, lower part'],
  ['medulla-rostral-open-olive', 'Medulla, upper part'], ['medulla-caudal-pyramidal-decussation', 'Medulla, crossing of the pyramids'], ['spinal-cervical-c6', 'Spinal cord C6'], ['spinal-thoracic-t6', 'Spinal cord T6'], ['spinal-lumbar-l4', 'Spinal cord L4'], ['spinal-sacral-s2', 'Spinal cord S2'],
  ['cerebellum-folium-3layers', 'Cerebellar cortex'], ['hippocampus-coronal-trisynaptic', 'Hippocampus'], ['olfactory-bulb-glomeruli', 'Olfactory bulb'], ['retina-10-layers', 'Retina'], ['cochlea-organ-of-corti', 'Organ of Corti'], ['peripheral-nerve-fascicles', 'Peripheral nerve'],
] as const;
const VESSELS = [
  ['circle-of-willis', 'Arterial circle', 'circle-of-willis'], ['medial-aca-pca', 'Inner surface', 'aca-territory'], ['lateral-mca', 'Outer surface', 'mca-territory'], ['venous-sinuses', 'Venous sinuses', 'dural-venous-sinuses'],
  ['axial-territories-high', 'High horizontal slice'], ['axial-territories-low', 'Low horizontal slice', 'pca-territory'], ['coronal-territories', 'Frontal slice'], ['watershed-zones', 'Border zones'], ['spinal-arteries', 'Spinal cord', 'vertebrobasilar-system'],
  ['nvu-hyperemia', 'Neurons call for blood'], ['balloon-windkessel-hrf', 'Blood flow and fMRI'], ['brain-atp-budget', 'Energy use'],
] as const;
const STAGES = [
  ['01-neurulation', 'Neural tube', '02-neural-tube-e24'], ['02-neural-crest', 'Neural crest', '01-neural-plate-e18'], ['03-vesicle-fate', 'Brain vesicles', '04-five-vesicles-e36'], ['04-corticogenesis', 'Building the cortex', '05-lissencephalic-gw14'],
  ['05-axon-guidance', 'Growing axons', '03-three-vesicles-e28'], ['06-synaptogenesis', 'Sensitive periods'], ['07-pruning-curve', 'Synapse numbers'], ['08-myelination-wave', 'Myelin', '07-gyrification-gw34'],
  ['09-adult-neurogenesis', 'New neurons'], ['10-eeg-maturation', 'Brain rhythms'], ['11-connectome-maturation', 'Networks'], ['12-lifespan-timeline', 'Whole timeline', '08-mature-neocortex-adult'],
] as const;
const SPECIES = [
  ['homo-sapiens-human', 'Human'], ['macaca-mulatta-macaque', 'Rhesus macaque'], ['felis-catus-cat', 'Cat'], ['rattus-norvegicus-rat', 'Rat'], ['mus-musculus-mouse', 'Mouse'], ['danio-rerio-zebrafish', 'Zebrafish larva'],
  ['drosophila-melanogaster', 'Fruit fly'], ['caenorhabditis-elegans', 'Roundworm C. elegans'], ['aplysia-californica', 'Sea slug Aplysia'], ['loligo-squid-giant-axon', 'Squid giant axon'],
] as const;
const PROJECTIONS = [
  ['dk68-lobes', '68 areas by lobe'], ['brodmann-cyto', 'Brodmann areas'], ['motor-m1', 'Motor cortex'], ['somatosensory-s1', 'Touch cortex'], ['language-dualstream', 'Language routes'], ['visual-two-streams', 'Visual routes'], ['papez-limbic-medial', 'Memory circuit'],
  ['rsn-dmn', 'Default mode network'], ['rsn-dan', 'Dorsal attention network'], ['dmn-dan-anticorr', 'Two alternating networks'], ['rsn-fpn', 'Frontoparietal network'], ['rsn-salience', 'Salience network'], ['rsn-limbic', 'Limbic network'], ['rsn-somatomotor', 'Somatomotor network'], ['rsn-visual', 'Visual network'],
  ['gradient-g1', 'Gradient: senses to thought'], ['myelin-t1t2', 'Myelin'], ['thickness-mm', 'Thickness'], ['alpha-power-10hz', 'Alpha rhythm'], ['gamma-binding-40hz', 'Gamma activity'], ['vascular-aca-mca-pca', 'Arteries'], ['rich-club-hubs', 'Best connected areas'], ['hub-lesion-delta', 'Loss of an area'], ['blank-4view-template', 'Blank template'],
] as const;

function Picker({ label, options, image, model }: { label: string; options: readonly (readonly [string, string, string?])[]; image: (id: string) => string; model?: (o: readonly [string, string, string?]) => string | undefined }) {
  const [id, setId] = useState<string>(options[0]![0]);
  const item = options.find((o) => o[0] === id)!;
  return (
    <>
      <Chooser label={label} options={options} value={id} onChange={setId} />
      <Pair key={id} image={image(id)} alt={`${label}: ${item[1]}`} model={model?.(item)} title={item[1]} />
    </>
  );
}

const TABS = ['Slices', 'Cross-sections', 'Cortex', 'Blood supply', 'Development', 'Species'] as const;

/** Atlas pictures of the module, grouped by question. Every tab loads only its own files. */
export function AtlasPanel({ active }: { active: AnatomicalEntity | undefined }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Slices');
  return (
    <section className="cx-card cx-atlas" aria-labelledby="atlas-title">
      <div className="cx-card-title"><h2 id="atlas-title">Atlas</h2><ProvenanceBadge status="SYNTHETIC_ILLUSTRATIVE" /></div>
      <div className="cx-library-groups" role="group" aria-label="Atlas sections">
        {TABS.map((t) => <button key={t} type="button" aria-pressed={t === tab} className={`cx-btn cx-btn-sm${t === tab ? ' cx-btn-primary' : ''}`} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      {tab === 'Slices' && <Slices active={active} />}
      {tab === 'Cross-sections' && <Picker label="Section" options={SECTIONS} image={(i) => `atlas-2d/neuraxis-sections/xsec-${i}.svg`} model={([i]) => `models/studio-a/neuraxis-slabs/xsec-${i}.glb`} />}
      {tab === 'Cortex' && <Picker label="Map" options={PROJECTIONS} image={(i) => `atlas-2d/cortical-projections/proj-${i}.svg`} />}
      {tab === 'Blood supply' && <Picker label="Plate" options={VESSELS} image={(i) => `atlas-2d/vascular-territories/vasc-plate-${i}.svg`} model={(o) => o[2] && `models/studio-a/vasculature/vasc-${o[2]}.glb`} />}
      {tab === 'Development' && <Picker label="Step" options={STAGES} image={(i) => `atlas-2d/development/dev-plate-${i}.svg`} model={(o) => o[2] && `models/studio-a/development/dev-${o[2]}.glb`} />}
      {tab === 'Species' && <Picker label="Species" options={SPECIES} image={(i) => `cards/comparative-species/species-${i}.svg`} model={([i]) => `models/comparative-species/species-${i}.glb`} />}
    </section>
  );
}
