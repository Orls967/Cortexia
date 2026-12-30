import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { AssetImage } from '../../components/media/AssetImage';
import { Picker } from '../../components/media/PlatePicker';
import { StateStepper, type StateGroup } from '../../components/media/StateStepper';
import { EntityRef } from '../../components/ui/EntityRef';
import { ProvenanceBadge } from '../../components/ui/ProvenanceBadge';
import type { MechanismEntity } from '../../data/types';

const ShaderLab = lazy(() => import('../../components/media/three/ShaderLab').then((m) => ({ default: m.ShaderLab })));

const PLATES = [['synapse-chemical-6stage', 'Chemical synapse'], ['synapse-electrical-gap', 'Electrical synapse'], ['nmda-mg-block-coincidence', 'NMDA receptor'], ['intracellular-ltp-ltd-cascade', 'LTP and LTD'], ['action-potential-5phases', 'Action potential'], ['ion-channel-hh-gating', 'Channel gates'], ['membrane-rc-circuit-enhanced', 'Membrane circuit']] as const;
const S = (f: string) => `models/states/${f}.glb`;
const STATES: StateGroup[] = [
  { id: 'synapse', name: 'Release at a synapse', states: [[S('synapse-stage-1-ap-arrival'), 'Spike arrives', 'The nerve ending depolarizes. Vesicles are docked and ready.'], [S('synapse-stage-2-ca-influx'), 'Calcium enters', 'CaV2 channels open beside the vesicles.'], [S('synapse-stage-3-snare-fusion'), 'Vesicle fuses', 'SNARE proteins pull the vesicle into the membrane.'], [S('synapse-stage-4-cleft-diffusion'), 'Transmitter spreads', 'Molecules cross the cleft in far less than a millisecond.'], [S('synapse-stage-5-receptor-open'), 'Receptors open', 'Current flows into the receiving cell.'], [S('synapse-stage-6-reuptake-ltp'), 'Clean-up', 'Transporters remove the transmitter. Strong use can change the synapse.']] },
  { id: 'spine', name: 'Dendritic spine', states: [[S('spine-state-filopodia'), 'Filopodium', 'A thin protrusion looks for a partner. It often vanishes within hours.'], [S('spine-state-thin'), 'Thin spine', 'It has a first contact and can still change quickly.'], [S('spine-state-stubby'), 'Stubby spine', 'It has no clear neck. This shape is common early in development.'], [S('spine-state-mushroom-ltp'), 'Mushroom spine', 'A large head holds many AMPA receptors. It can last for months.']] },
  { id: 'nav', name: 'Sodium channel', states: [[S('nav-state-closed'), 'Closed', 'At rest the pore is shut but ready.'], [S('nav-state-open'), 'Open', 'After depolarization sodium flows in.'], [S('nav-state-inactivated'), 'Inactivated', 'The inner gate plugs the pore. The channel must recover first.']] },
  { id: 'kv', name: 'Potassium channel', states: [[S('kv-state-closed'), 'Closed', 'The four subunits stand close together.'], [S('kv-state-open'), 'Open', 'The subunits move apart and potassium flows out.']] },
  { id: 'nmda', name: 'NMDA receptor', states: [[S('nmdar-state-mg-blocked'), 'Blocked', 'Magnesium sits in the pore at rest.'], [S('nmdar-state-unblocked-open'), 'Open', 'Depolarization has removed magnesium. Calcium enters.']] },
  { id: 'ampa', name: 'AMPA receptor', states: [['models/studio-c/conformations/conf-ampar-open.glb', 'Open', 'Glutamate is bound and the pore is open.'], [S('ampar-state-desensitized'), 'Desensitized', 'Glutamate is still bound, but the pore has closed. Simplified view.']] },
  { id: 'gpcr', name: 'G protein-coupled receptor', states: [[S('gpcr-state-inactive'), 'Inactive', 'The G protein waits below the receptor.'], [S('gpcr-state-gprotein-active'), 'Active', 'The G protein has left the receptor and carries the signal on.']] },
  { id: 'myelin', name: 'Myelin', states: [[S('myelin-state-intact'), 'Intact', 'Current jumps from node to node.'], [S('myelin-state-demyelinated-lesion'), 'Damaged', 'Bare stretches leak current. Spikes slow down or fail.']] },
  { id: 'microglia', name: 'Microglia', states: [[S('microglia-state-ramified'), 'Watching', 'Fine processes scan the tissue all the time.'], [S('microglia-state-ameboid-reactive'), 'Active', 'The cell is round and takes up debris.']] },
];

function Mechanisms({ items }: { items: MechanismEntity[] }) {
  const [id, setId] = useState('MECH-020');
  const m = items.find((x) => x.id === id);
  if (!m) return <div className="cx-banner" role="status">Loading mechanisms…</div>;
  return (
    <>
      <div className="cx-studio-selects">
        <label>Mechanism
          <select className="cx-select" value={id} onChange={(e) => setId(e.target.value)}>
            {items.map((x) => <option key={x.id} value={x.id}>{x.canonicalName}</option>)}
          </select>
        </label>
      </div>
      <AssetImage key={id} path={`sequences/mechanisms/${id.toLowerCase()}-seq.svg`} alt={`${m.canonicalName} in four steps`} className="cx-plate" />
      <div className="cx-library-groups">
        <EntityRef id={m.id} label="Open the full entry" />
        {m.associatedModelIds.map((x) => <Link key={x} to={`/lab/${x}`} className="cx-btn cx-btn-sm">Simulate {x}</Link>)}
      </div>
    </>
  );
}

const TABS = ['Step by step', 'Mechanisms', 'Plates', 'Shaders'] as const;

/** Pictures, states and mechanisms of the synapse module. Every tab loads only its own files. */
export function SynapseAtlas({ mechanisms }: { mechanisms: MechanismEntity[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Step by step');
  return (
    <section className="cx-card cx-atlas" aria-labelledby="synapse-atlas-title">
      <div className="cx-card-title"><h2 id="synapse-atlas-title">Synapse atlas</h2><ProvenanceBadge status="SYNTHETIC_ILLUSTRATIVE" /></div>
      <div className="cx-library-groups" role="group" aria-label="Synapse atlas sections">
        {TABS.map((t) => <button key={t} type="button" aria-pressed={t === tab} className={`cx-btn cx-btn-sm${t === tab ? ' cx-btn-primary' : ''}`} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      {tab === 'Step by step' && <StateStepper groups={STATES} />}
      {tab === 'Mechanisms' && <Mechanisms items={mechanisms} />}
      {tab === 'Plates' && <Picker label="Plate" options={PLATES} image={(i) => `atlas-2d/synaptic-2d/${i}.svg`} />}
      {tab === 'Shaders' && <Suspense fallback={<div className="cx-banner">Loading shader viewer…</div>}><ShaderLab /></Suspense>}
    </section>
  );
}
