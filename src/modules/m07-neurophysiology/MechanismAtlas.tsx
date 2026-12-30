import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EntityMedia } from '../../components/media/EntityMedia';
import { EntityRef } from '../../components/ui/EntityRef';
import type { MechanismEntity } from '../../data/types';

const DOMAINS: Record<string, string> = {
  MEMBRANE_BIOPHYSICS: 'Membrane and resting voltage', ACTION_POTENTIAL_CONDUCTION: 'Spikes and conduction', SYNAPTIC_TRANSMISSION: 'Synapses', SHORT_TERM_PLASTICITY: 'Short-term changes', LONG_TERM_PLASTICITY: 'Learning', HOMEOSTATIC_STRUCTURAL_PLASTICITY: 'Balance and structure',
  OSCILLATIONS_AND_SYNCHRONY: 'Rhythms', GLIAL_METABOLIC_VASCULAR: 'Glia, energy and blood', NEUROMODULATION_SIGNALING: 'Neuromodulation',
};

/** The 52 mechanisms: a computed picture and a cause-and-effect loop for each. */
export function MechanismAtlas({ items, chosen, onChoose }: { items: MechanismEntity[]; chosen: string; onChoose: (id: string) => void }) {
  const [full, setFull] = useState(false);
  const m = items.find((x) => x.id === chosen) ?? items[0];
  if (!m) return <div className="cx-banner" role="status">Loading mechanisms…</div>;
  const at = items.indexOf(m), go = (d: number) => onChoose(items[(at + d + items.length) % items.length]!.id);
  return (
    <section className="cx-card cx-atlas" aria-label="Mechanisms" id="mechanisms">
      <h2>Mechanisms</h2>
      <p className="cx-note">{items.length} mechanisms. Most pictures are computed with the models of the Lab; each one says how.</p>
      <div className="cx-studio-selects">
        <label>Mechanism
          <select className="cx-select" value={m.id} onChange={(e) => onChoose(e.target.value)}>
            {[...new Set(items.map((x) => x.mechanismDomain))].map((d) => <optgroup key={d} label={DOMAINS[d] ?? d}>{items.filter((x) => x.mechanismDomain === d).map((x) => <option key={x.id} value={x.id}>{x.canonicalName}</option>)}</optgroup>)}
          </select>
        </label>
      </div>
      <p>{m.shortDefinition}</p>
      <EntityMedia key={m.id} id={m.id} slots={['Mechanism', 'Causal loop']} bare title={m.canonicalName} />
      {full && <p>{m.detailedMechanism}</p>}
      <div className="cx-library-groups">
        <button type="button" className="cx-btn cx-btn-sm" onClick={() => go(-1)}>← Previous</button>
        <button type="button" className="cx-btn cx-btn-sm" onClick={() => go(1)}>Next →</button>
        <button type="button" className="cx-btn cx-btn-sm" aria-expanded={full} onClick={() => setFull((v) => !v)}>{full ? 'Less detail' : 'More detail'}</button>
        <EntityRef id={m.id} label="Full entry" />
        {m.associatedModelIds.slice(0, 3).map((id) => <Link key={id} to={`/lab/${id}`} className="cx-btn cx-btn-sm">Simulate {id}</Link>)}
      </div>
    </section>
  );
}
