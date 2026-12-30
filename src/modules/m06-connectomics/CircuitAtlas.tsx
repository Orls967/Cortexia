import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { AssetImage } from '../../components/media/AssetImage';
import { Picker } from '../../components/media/PlatePicker';
import { useLoaded } from '../../components/media/useLoaded';
import { EntityRef } from '../../components/ui/EntityRef';
import { ProvenanceBadge } from '../../components/ui/ProvenanceBadge';
import { assetUrl, loadAssetJson } from '../../data/assets';
import type { CircuitEntity } from '../../data/types';

const ModelViewer = lazy(() => import('../../components/media/three/ModelViewer').then((m) => ({ default: m.ModelViewer })));
const viewer = (path: string, title: string, height = 400) => <Suspense fallback={<div className="cx-banner">Loading 3D viewer…</div>}><ModelViewer key={path} path={path} title={title} height={height} /></Suspense>;

interface CircuitGraph { title: string; description: string; delayMethod: string; nodes: { key: string; entityId: string | null; label: string }[]; edges: { source: string; target: string; type: string; neurotransmitter: string | null; pathway: string; estimatedDelayMs: number | null }[] }
interface AreaIndex { parcels: { id: string; hemi: 'L' | 'R'; label: string; role: string }[]; rsns: { id: string; title: string }[] }
const VERB: Record<string, string> = { excitatory: 'excites', inhibitory: 'inhibits', modulatory: 'modulates', same_axon_or_cell: 'continues as', undirected: 'linked with' };

function Circuits({ items, start }: { items: CircuitEntity[]; start: string | undefined }) {
  const [chosen, setChosen] = useState<string | null>(null);
  const [view, setView] = useState<'place' | 'wiring' | '3d' | 'table'>('place');
  const c = items.find((x) => x.id === (chosen ?? start)) ?? items.find((x) => x.id === 'CIRC-007') ?? items[0];
  const slug = c?.id.toLowerCase() ?? null;
  const { data: graph } = useLoaded(slug, () => loadAssetJson<CircuitGraph>(`samples/circuits-graph/${slug}.circuit.json`));
  if (!c) return <div className="cx-banner" role="status">Loading circuits…</div>;
  const name = graph?.title ?? c.canonicalName, label = (k: string) => graph!.nodes.find((n) => n.key === k)!.label;
  return (
    <>
      <div className="cx-studio-selects">
        <label>Circuit
          <select className="cx-select" value={c.id} onChange={(e) => setChosen(e.target.value)}>{items.map((x) => <option key={x.id} value={x.id}>{x.canonicalName}</option>)}</select>
        </label>
      </div>
      <div className="cx-library-groups" role="group" aria-label="View of the circuit">
        {([['place', 'Where it is'], ['wiring', 'Wiring'], ['3d', '3D'], ['table', 'Table']] as const).map(([id, t]) => <button key={id} type="button" aria-pressed={view === id} className={`cx-btn cx-btn-sm${view === id ? ' cx-btn-primary' : ''}`} onClick={() => setView(id)}>{t}</button>)}
      </div>
      {view === 'place' && <AssetImage key={slug} path={`illustrations/circuits/${slug}.svg`} alt={graph ? `${graph.title}. ${graph.description}` : name} className="cx-plate" />}
      {view === 'wiring' && <AssetImage key={slug} path={`wiring/circuits/${slug}-wiring.svg`} alt={`Wiring diagram: ${name}`} className="cx-plate" />}
      {view === '3d' && viewer(`models/studio-d/circuits-3d/${slug}.glb`, name)}
      {view === 'table' && graph && (
        <>
          <div className="cx-table-wrap" tabIndex={0} role="region" aria-label={`Connections of ${name}`}>
            <table className="cx-table"><thead><tr><th>From</th><th>Effect</th><th>To</th><th>Transmitter</th><th>Path</th><th>Delay (ms)</th></tr></thead>
              <tbody>{graph.edges.map((e, i) => <tr key={i}><td>{label(e.source)}</td><td>{VERB[e.type]}</td><td>{label(e.target)}</td><td>{e.neurotransmitter ?? '–'}</td><td>{e.pathway}</td><td>{e.estimatedDelayMs ?? '–'}</td></tr>)}</tbody></table>
          </div>
          <p className="cx-note">{graph.delayMethod} <a href={assetUrl(`samples/circuits-graph/${slug}.circuit.json`)} download>Download the data (JSON)</a></p>
        </>
      )}
      <div className="cx-library-groups">
        <EntityRef id={c.id} label="Full entry" />
        {[...new Set(graph?.nodes.flatMap((n) => (n.entityId ? [n.entityId] : [])))].map((id) => <EntityRef key={id} id={id} />)}
        {c.associatedModelIds.map((m) => <Link key={m} to={`/lab/${m}`} className="cx-btn cx-btn-sm">Simulate {m}</Link>)}
      </div>
    </>
  );
}

const MOTIFS = [
  ['motif-ff-excitation', 'Feedforward excitation', 'Each group excites the next.'], ['motif-ff-inhibition', 'Feedforward inhibition', 'The input also excites an inhibitory cell, which cuts the response short.'], ['motif-fb-inhibition', 'Feedback inhibition', 'A cell excites its own inhibitor and so limits itself.'], ['motif-lateral-inhibition', 'Lateral inhibition', 'An active cell suppresses its neighbours.'],
  ['motif-vip-sst-disinhibition', 'Disinhibition', 'An inhibitory cell inhibits another one, which releases the third.'], ['motif-winner-take-all', 'Winner takes all', 'Two groups compete through a shared inhibitory cell. The stronger one wins.'], ['motif-ping-gamma-oscillator', 'Gamma loop', 'Excitation and inhibition alternate and make a fast rhythm.'], ['motif-synfire-5layer', 'Synfire chain', 'A volley of spikes travels from layer to layer.'],
  ['motif-thalamocortical-trn', 'Thalamus, cortex and reticular nucleus', 'The loop that makes sleep spindles.'], ['motif-basal-ganglia-loop', 'Basal ganglia loop', 'Two inhibitions in a row release an action.'], ['motif-cerebellar-loop', 'Cerebellar loop', 'The Purkinje cell inhibits the deep nucleus.'], ['motif-hipp-trisynaptic', 'Hippocampal loop', 'Three excitatory synapses in a row, plus a direct path.'],
] as const;

function Motifs() {
  const [id, setId] = useState<string>('motif-ff-inhibition');
  const m = MOTIFS.find((x) => x[0] === id)!;
  return (
    <>
      <div className="cx-library-groups" role="group" aria-label="Motifs">{MOTIFS.map(([i, n]) => <button key={i} type="button" aria-pressed={i === id} className={`cx-btn cx-btn-sm${i === id ? ' cx-btn-primary' : ''}`} onClick={() => setId(i)}>{n}</button>)}</div>
      <p className="cx-note" aria-live="polite"><strong>{m[1]}.</strong> {m[2]} Blue cones excite, red balls inhibit.</p>
      {viewer(`models/studio-d/motifs/${id}.glb`, m[1])}
      {id === 'motif-hipp-trisynaptic' && viewer('models/studio-d/network-hippocampus-trisynaptic.glb', 'Hippocampal loop with the direct path')}
    </>
  );
}

function Areas({ index }: { index: AreaIndex }) {
  const [hemi, setHemi] = useState<'L' | 'R'>('L');
  const list = index.parcels.filter((p) => p.hemi === hemi).map((p) => [p.id, p.label] as const).sort((a, b) => a[1].localeCompare(b[1]));
  return (
    <>
      <div className="cx-library-groups" role="group" aria-label="Side">{(['L', 'R'] as const).map((h) => <button key={h} type="button" aria-pressed={h === hemi} className={`cx-btn cx-btn-sm${h === hemi ? ' cx-btn-primary' : ''}`} onClick={() => setHemi(h)}>{h === 'L' ? 'Left side' : 'Right side'}</button>)}</div>
      <Picker key={hemi} label="Area" options={list} image={(i) => `atlas-2d/dk68-cards/${i}.svg`} model={([i]) => `models/studio-d/dk68/${i}.glb`} />
    </>
  );
}

const TABS = ['Circuits', 'Networks at rest', 'Areas', 'Motifs', 'Ideas'] as const;
const IDEAS = [['connectivity-sc-vs-fc-vs-ec', 'Three meanings of "connected"'], ['connectivity-null-model-rewiring', 'Compared with chance'], ['connectivity-anti-phrenology-distributed', 'No area works alone']] as const;

/** Circuits, networks, areas and motifs. Every tab loads only its own files. */
export function CircuitAtlas({ circuits, start }: { circuits: CircuitEntity[]; start?: string | undefined }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Circuits');
  const { data: index } = useLoaded('dk68-areas', () => loadAssetJson<AreaIndex>('search-indexes/dk68-rsn-mapping-index.json'));
  return (
    <section className="cx-card cx-atlas" aria-labelledby="circuit-atlas-title">
      <div className="cx-card-title"><h2 id="circuit-atlas-title">Circuit atlas</h2><ProvenanceBadge status="SYNTHETIC_ILLUSTRATIVE" /></div>
      <div className="cx-library-groups" role="group" aria-label="Circuit atlas sections">
        {TABS.map((t) => <button key={t} type="button" aria-pressed={t === tab} className={`cx-btn cx-btn-sm${t === tab ? ' cx-btn-primary' : ''}`} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      {tab === 'Circuits' && <Circuits items={circuits} start={start} />}
      {tab === 'Networks at rest' && index && <Picker label="Network" options={index.rsns.map((n) => [n.id, n.title] as const)} image={(i) => `atlas-2d/rsn-glass-brain/${i}.svg`} model={([i]) => `models/studio-d/rsn-networks/${i}.glb`} />}
      {tab === 'Areas' && index && <Areas index={index} />}
      {tab === 'Motifs' && <Motifs />}
      {tab === 'Ideas' && <Picker label="Topic" options={IDEAS} image={(i) => `diagrams/conceptual-frameworks/${i}.svg`} />}
    </section>
  );
}
