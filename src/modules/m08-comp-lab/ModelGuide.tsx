import { useState } from 'react';
import { AssetImage } from '../../components/media/AssetImage';
import { TablePreview } from '../../components/media/DataPreview';
import { EntityMedia } from '../../components/media/EntityMedia';
import { Picker } from '../../components/media/PlatePicker';
import { MODEL_TRACKS } from '../../data/learningPath';
import type { ModelEntity } from '../../data/types';
import { SOLVER_INFO, type ModelDefinition, type SolverId } from '../../kernels/core/types';
import { CableTree } from './CableTree';

const DERIVATIONS: [models: number[], file: string, title: string][] = [
  [[1], '01-nernst-boltzmann', 'Balance voltage of one ion (Nernst)'], [[1], '02-ghk-voltage', 'Resting voltage with several ions (GHK)'], [[1, 3], '03-hh-membrane-ode', 'The membrane equation'], [[1, 3], '04-hh-gating-kinetics', 'How the gates move'], [[1, 3], '28-rush-larsen-exponential', 'The Rush–Larsen step'],
  [[2], '05-morris-lecar-reduction', 'From four variables to two'], [[4], '06-fhn-slow-fast', 'A slow and a fast variable'], [[5, 6], '07-lif-analytical-fi', 'Firing rate of the leaky neuron'], [[7, 8], '08-eif-rheobase-blowup', 'The weakest current that makes a spike'], [[10], '09-cable-pde-lambda', 'The cable equation'], [[10], '10-rall-32-power-law', 'The 3/2 rule for branches'],
  [[12, 13], '11-biexp-synapse-peak', 'When a synapse reaches its peak'], [[14], '12-nmda-mg-boltzmann', 'The magnesium block'], [[15], '13-gap-coupling-coeff', 'Coupling through a gap junction'], [[16], '14-tm-stp-steady-state', 'Release during a long train'], [[17, 19], '15-wilson-cowan-jacobian', 'When a balance point is stable'], [[18], '16-jansen-rit-alpha-tf', 'Why the rhythm is near 10 Hz'],
  [[20, 21, 22], '17-brunel-fokker-planck', 'Firing rate of a noisy network'], [[23], '18-oja-pca-normalization', 'Why the weights stop growing (Oja)'], [[23, 25], '19-bcm-sliding-threshold', 'The sliding threshold (BCM)'], [[22, 24], '20-stdp-integral-drift', 'Drift of a synapse under random spikes'], [[26], '21-td-rpe-bellman', 'The reward prediction error'], [[27, 28], '22-kuramoto-order-param', 'The critical coupling'], [[28], '23-graph-global-efficiency', 'Efficiency of a network'],
];
const DYNAMICS: [models: number[], file: string, title: string][] = [
  [[1], 'biophysics-nernst-ghk-ion-gradients', 'Ions and voltages'], [[1, 4], 'bifurcation-type2-hopf', 'Firing that starts at a fixed rate (Hopf)'], [[2, 7], 'bifurcation-type1-snic', 'Firing that starts slowly (SNIC)'], [[2], 'phase-plane-morris-lecar-limit-cycle', 'The loop of a repeated spike'], [[4], 'phase-plane-fhn-nullclines', 'Nullclines and the path of a spike'], [[10], 'cable-rall-3-2-impedance-match', 'Matched and unmatched branches'],
  [[17, 19], 'bifurcation-saddle-node-bistable', 'Two stable states'], [[20, 21, 22], 'phase-diagram-brunel-g-eta', 'Map of the network states'], [[23], 'plasticity-bcm-sliding-threshold', 'The sliding threshold'], [[24], 'plasticity-stdp-pair-vs-triplet', 'Pairs or triplets of spikes'], [[27], 'phase-transition-kuramoto-order-r', 'The start of synchrony'], [[28], 'network-smallworld-watts-strogatz', 'Small-world networks'],
];
const VIDEOS: [models: number[], file: string, title: string][] = [
  [[1, 3], 'hh-gates-mhn', 'The three gates during a spike'], [[4], 'fhn-phase-portrait', 'A spike as a path in the plane'], [[10], 'cable-epsp-decay', 'A signal fades along a dendrite'], [[14], 'nmda-mg-coincidence', 'Two signals must meet'], [[11, 12, 13], 'synapse-6stage-cycle', 'Six steps of a synapse'], [[21], 'brunel-ai-to-sr', 'From irregular to in step'], [[24], 'stdp-weight-curve', 'Order of spikes and learning'], [[27], 'kuramoto-unit-circle', 'Clocks on a circle'], [[28], 'connectome-68-orbit', 'The network in 3D'],
];
const DATA: Record<string, [string, string, string][]> = {
  'MODEL-001': [['hh-1952-ap-reference-trace', 'Reference spike', 'Calculated with this model and the 1952 values. It is not a digitized recording.']],
  'MODEL-024': [['bi-poo-1998-stdp-curve', 'STDP curve', 'The curve fitted by Bi and Poo (1998), not their single measurements.']],
  'MODEL-028': [['dk68-synthetic-connectome-weights', 'Connection strengths', 'Synthetic network with the names of 68 brain areas, not measured data.'], ['dk68-synthetic-distances-mm', 'Distances (mm)', 'Synthetic positions, not measured data.']],
};
const of = (list: [number[], string, string][], id: string) => { const n = Number(id.slice(-3)); return list.filter((x) => x[0].includes(n)).map((x) => [x[1], x[2]] as const); };

/** Everything the library knows about the model that is open: pictures, dynamics, derivations, solver, video, data and code. */
export function ModelGuide({ model, solver, reg }: { model: ModelDefinition; solver: SolverId; reg: ModelEntity | undefined }) {
  const [tab, setTab] = useState('Model');
  const [small] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const deriv = of(DERIVATIONS, model.id), dyn = of(DYNAMICS, model.id), video = of(VIDEOS, model.id)[0], data = DATA[model.id] ?? [];
  const tabs = ['Model', 'Dynamics', ...(deriv.length ? ['Equations'] : []), 'Solver', ...(model.id === 'MODEL-010' ? ['Real shapes'] : []), ...(video ? ['Video'] : []), 'Group', ...(data.length ? ['Data'] : []), 'Code and figure'];
  const now = tabs.includes(tab) ? tab : 'Model', trackAt = MODEL_TRACKS.findIndex((t) => t.models.includes(model.id)), track = MODEL_TRACKS[trackAt];
  return (
    <section className="cx-card cx-atlas" aria-label="Guide to this model">
      <h2>Guide: {model.name}</h2>
      <div className="cx-library-groups" role="group" aria-label="Guide sections">{tabs.map((t) => <button key={t} type="button" aria-pressed={t === now} className={`cx-btn cx-btn-sm${t === now ? ' cx-btn-primary' : ''}`} onClick={() => setTab(t)}>{t}</button>)}</div>
      {now === 'Model' && <EntityMedia key={model.id} id={model.id} slots={['Model', 'Block diagram']} bare title="Pictures of the model" />}
      {now === 'Dynamics' && <><EntityMedia key={model.id} id={model.id} slots={['Phase portrait', 'Response diagram', 'Sweep map']} bare title="Dynamics of the model" />{dyn.length > 0 && <Picker key={`d${model.id}`} label="Background" options={dyn} image={(id) => `diagrams/numerical-and-dynamics/${id}.svg`} />}</>}
      {now === 'Equations' && <Picker key={model.id} label="Derivation" options={deriv} image={(id) => `diagrams/derivations/deriv-${id}.svg`} />}
      {now === 'Solver' && <><p>{SOLVER_INFO[solver].name}. {SOLVER_INFO[solver].note}</p><AssetImage key={solver} path={`diagrams/numerical-and-dynamics/${solver.toLowerCase()}.svg`} alt={`${SOLVER_INFO[solver].name}: accuracy and behaviour`} className="cx-plate" /></>}
      {now === 'Real shapes' && <CableTree />}
      {now === 'Video' && video && <figure className="cx-figure"><video key={video[0]} controls loop muted playsInline autoPlay={!small} preload="metadata" className="cx-plate" aria-label={video[1]}><source src={`${import.meta.env.BASE_URL}assets/docs-media/videos-ext/loop-${video[0]}.webm`} type="video/webm" /></video><figcaption className="cx-note">{video[1]}</figcaption></figure>}
      {now === 'Group' && track && (
        <>
          <AssetImage path={`banners/model-tracks/track-0${trackAt + 1}-${track.id}.svg`} alt={`Group ${track.title}`} className="cx-plate" />
          {reg && <AssetImage key={reg.modelFamilyId} path={`diagrams/model-architectures/family-${reg.modelFamilyId.toLowerCase()}.svg`} alt={`Model family: ${reg.modelFamilyName}`} className="cx-plate" />}
        </>
      )}
      {now === 'Data' && data.map(([id, title, note]) => <div key={id} className="cx-atlas"><h3>{title}</h3><p className="cx-note">{note}</p><TablePreview path={`samples/benchmarks/${id}.csv`} title={title} /></div>)}
      {now === 'Code and figure' && <><p className="cx-note">The same model for other simulators, as a notebook and as a figure for print.</p><EntityMedia key={model.id} id={model.id} slots={['Figure', 'Code', 'Notebook', 'Snapshot']} bare title="Code and figure" /></>}
    </section>
  );
}
