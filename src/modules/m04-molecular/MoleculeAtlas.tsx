import { useState } from 'react';
import { AssetImage } from '../../components/media/AssetImage';
import { Picker } from '../../components/media/PlatePicker';
import { StateStepper, type StateGroup } from '../../components/media/StateStepper';
import { EntityRef } from '../../components/ui/EntityRef';
import { ProvenanceBadge } from '../../components/ui/ProvenanceBadge';

const F = (f: string) => `models/studio-c/conformations/conf-${f}.glb`;
const GATES: StateGroup[] = [
  { id: 'nav16', name: 'NaV1.6 sodium channel', states: [[F('nav16-closed'), 'Closed', 'The voltage sensors are down and the pore is shut.'], [F('nav16-open'), 'Open', 'The sensors have moved up. Sodium flows in.'], [F('nav16-inactivated'), 'Inactivated', 'The loop between domains III and IV plugs the pore.']] },
  { id: 'kv11', name: 'Kv1.1 potassium channel', states: [[F('kv11-closed'), 'Closed', 'The voltage sensors are down.'], [F('kv11-open'), 'Open', 'Potassium flows out and ends the spike.'], [F('kv11-inactivated'), 'Inactivated', 'A ball on a chain, here from the β subunit, blocks the pore from inside.']] },
  { id: 'cav21', name: 'CaV2.1 calcium channel', states: [[F('cav21-closed'), 'Closed', 'The channel waits beside a docked vesicle.'], [F('cav21-open'), 'Open', 'Calcium enters and triggers release.'], [F('cav21-inactivated'), 'Inactivated', 'Long depolarization and calcium itself close the channel.']] },
  { id: 'ampar', name: 'AMPA receptor', states: [[F('ampar-closed'), 'Closed', 'No glutamate is bound.'], [F('ampar-open'), 'Open', 'The binding domains clamp glutamate and pull the pore open.'], [F('ampar-desensitized'), 'Desensitized', 'Glutamate is still bound, but the domains have slipped and the pore is shut.']] },
  { id: 'nmdar', name: 'NMDA receptor', states: [[F('nmdar-mg-blocked'), 'Blocked', 'Glutamate is bound, but magnesium plugs the pore.'], [F('nmdar-unblocked-open'), 'Open', 'Depolarization has removed magnesium. Calcium enters.'], [F('nmdar-desensitized'), 'Desensitized', 'Long exposure to glutamate closes the channel.']] },
  { id: 'gabaa', name: 'GABA-A receptor', states: [[F('gaba-a-closed'), 'Closed', 'No GABA is bound.'], [F('gaba-a-cl-open'), 'Open', 'Two GABA molecules are bound. Chloride passes.'], [F('gaba-a-desensitized'), 'Desensitized', 'GABA is bound, but the inner end of the pore is shut.']] },
];
const COMPLEXES = [
  ['snare-4helix-zipper', 'SNARE proteins zipping up'], ['synaptotagmin-c2-ca', 'Synaptotagmin on the membrane'], ['clathrin-endocytic-pit', 'Clathrin pit'], ['vatpase-proton-pump', 'Proton pump of the vesicle'], ['kinesin-tubulin-step', 'Kinesin on a microtubule'], ['connexon-cx36-hexamer', 'Gap junction channel'], ['ampar-tarp-stargazin', 'AMPA receptor with TARP'], ['nmdar-glun1-glun2b', 'NMDA receptor with PSD-95 and CaMKII'], ['gabaa-a1b2g2-pentamer', 'GABA-A receptor with gephyrin'],
  ['eaat2-trimer-transporter', 'Glutamate transporter'], ['na-k-atpase-e1-e2', 'Sodium-potassium pump, two states'], ['adenylyl-cyclase-gas', 'Adenylyl cyclase with Gαs'], ['pka-r2c2-holoenzyme', 'Protein kinase A'], ['camkii-12mer-ring', 'CaMKII ring'], ['calcineurin-calmodulin', 'Calcineurin with calmodulin'], ['creb-dna-dimer', 'CREB on DNA'],
] as const;

/** Gating states and protein complexes in 3D. */
export function MoleculeAtlas() {
  const [tab, setTab] = useState<'gates' | 'complexes'>('gates');
  return (
    <section className="cx-card cx-atlas" aria-labelledby="molecule-atlas-title">
      <div className="cx-card-title"><h2 id="molecule-atlas-title">States and complexes in 3D</h2><ProvenanceBadge status="SYNTHETIC_ILLUSTRATIVE" /></div>
      <div className="cx-library-groups" role="group" aria-label="3D sections">
        <button type="button" aria-pressed={tab === 'gates'} className={`cx-btn cx-btn-sm${tab === 'gates' ? ' cx-btn-primary' : ''}`} onClick={() => setTab('gates')}>Closed, open, inactivated</button>
        <button type="button" aria-pressed={tab === 'complexes'} className={`cx-btn cx-btn-sm${tab === 'complexes' ? ' cx-btn-primary' : ''}`} onClick={() => setTab('complexes')}>Protein complexes</button>
      </div>
      {tab === 'gates' ? <StateStepper groups={GATES} label="Channel" /> : <Picker label="Complex" options={COMPLEXES} model={([i]) => `models/studio-c/complexes/cx-${i}.glb`} />}
    </section>
  );
}

export interface TransmitterSystem { id: string; name: string; role: string; receptors: string[]; clearance: string; map: string; pathway?: string; formula: string; other?: string }

/** One transmitter: formula, where its cells project, how it is made and removed. */
export function TransmitterPanel({ systems }: { systems: TransmitterSystem[] }) {
  const [id, setId] = useState(systems[0]!.id);
  const nt = systems.find((s) => s.id === id)!;
  return (
    <div className="cx-card cx-atlas">
      <div className="cx-library-groups" role="group" aria-label="Transmitters">
        {systems.map((s) => <button key={s.id} type="button" aria-pressed={s.id === id} className={`cx-btn cx-btn-sm${s.id === id ? ' cx-btn-primary' : ''}`} onClick={() => setId(s.id)}>{s.name}</button>)}
      </div>
      <p style={{ margin: 0 }}>{nt.role}</p>
      <div className="cx-pair both">
        <AssetImage key={`f-${nt.formula}`} path={`illustrations/transmitters/chem-${nt.formula}.svg`} alt={`Structure of ${nt.name}`} className="cx-plate" />
        <AssetImage key={`m-${nt.map}`} path={`illustrations/transmitters/nt-map-${nt.map}.svg`} alt={`Brain map: where ${nt.name} cells are and where they project`} className="cx-plate" />
      </div>
      {nt.pathway && <AssetImage key={`p-${nt.pathway}`} path={`diagrams/neurochemistry-pathways/pathway-${nt.pathway}.svg`} alt={`How ${nt.name} is made, packed and removed`} className="cx-plate" />}
      <div className="cx-library-groups">
        <EntityRef id={nt.id} label={nt.name} />
        {nt.receptors.map((r) => <EntityRef key={r} id={r} />)}
        {nt.clearance.startsWith('MOL-') ? <EntityRef id={nt.clearance} label={`Removed by ${nt.clearance}`} /> : <span className="cx-badge">Removed by {nt.clearance}</span>}
        {nt.other && <span className="cx-badge">{nt.other}</span>}
      </div>
    </div>
  );
}
