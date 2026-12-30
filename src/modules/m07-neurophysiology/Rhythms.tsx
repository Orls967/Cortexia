import { useState } from 'react';
import { AssetImage } from '../../components/media/AssetImage';
import { SoundButton } from '../../components/media/SoundButton';
import { useLoaded } from '../../components/media/useLoaded';
import { EntityRef } from '../../components/ui/EntityRef';
import { assetUrl, loadAssetJson } from '../../data/assets';

const BANDS = [
  ['Delta', '0.5–4 Hz', 'delta-0.5-4hz', 'delta-2hz', 'Deep sleep. Large, slow waves over the whole cortex.', 'MECH-051'],
  ['Theta', '4–8 Hz', 'theta-4-8hz', 'theta-6hz', 'Moving around and remembering. Strong in the hippocampus of rodents.', 'MECH-045'],
  ['Alpha', '8–12 Hz', 'alpha-8-12hz', 'alpha-10hz', 'Relaxed, with eyes closed. Strongest at the back of the head.', 'MECH-044'],
  ['Beta', '13–30 Hz', 'beta-13-30hz', 'beta-20hz', 'Holding still and staying ready. Seen over the motor cortex.', 'MECH-046'],
  ['Gamma', '30–80 Hz', 'gamma-30-80hz', 'gamma-40hz', 'Active processing in small circuits of excitatory and inhibitory cells.', 'MECH-043'],
] as const;

const S = 'audio/sonification/', W = 'audio/wave4-acoustic/', T = 'audio/spatial-sonification/stereo-';
const LISTEN: { title: string; note: string; items: readonly (readonly [string, string, string])[] }[] = [
  { title: 'Falling asleep', note: 'The rhythm slows down step by step.', items: [[`${W}sleep-wake-beta`, 'Awake', 'Fast and small waves.'], [`${W}sleep-relaxed-alpha`, 'Relaxed', 'Ten beats per second.'], [`${W}sleep-n1-theta`, 'Dozing off (N1)', 'Six beats per second.'], [`${W}sleep-n2-spindles-13hz`, 'Light sleep (N2)', 'Short bursts of 13 beats per second.'], [`${W}sleep-n3-delta-slowwave`, 'Deep sleep (N3)', 'About one wave per second.']] },
  { title: 'Firing patterns', note: 'Each click is one spike.', items: [[`${S}firing-tonic-regular-rs`, 'Regular', 'Most excitatory cells of the cortex.'], [`${S}firing-fast-spiking-pv`, 'Fast', 'Inhibitory cells with parvalbumin.'], [`${S}firing-intrinsic-bursting-ib`, 'Bursts', 'Groups of spikes with pauses.'], [`${S}firing-brunel-ai-vs-sr`, 'Irregular, then in step', 'The same network in two states.']] },
  { title: 'Test stimuli', note: 'What an experimenter sends into a cell. The Lab has the same waveforms.', items: [[`${W}stim-step-pulse`, 'Step', 'On and off.'], [`${W}stim-linear-ramp`, 'Ramp', 'Slowly stronger.'], [`${W}stim-pulse-train-20hz`, 'Pulses', 'Twenty per second.'], [`${W}stim-sine-10hz`, 'Sine wave', 'Ten waves per second.'], [`${W}stim-chirp-5-45hz`, 'Chirp', 'From 5 to 45 waves per second.'], [`${W}stim-ou-colored-noise`, 'Noise', 'Random, like the input in a living brain.']] },
  { title: 'Two ears', note: 'Best with headphones: left and right play different signals.', items: [
    [`${T}auditory-itd-ild-binaural`, 'Where does the sound come from?', 'One ear hears it earlier and louder.'], [`${T}interhemi-alpha-coherence`, 'Both halves in step', 'Alpha waves, left and right hemisphere.'], [`${T}cortical-traveling-wave`, 'A travelling wave', 'It moves from one side to the other.'], [`${T}theta-gamma-pac-coupling`, 'Fast inside slow', 'Gamma bursts ride on theta waves.'],
    [`${T}crossfreq-4hz-40hz-nest`, '4 Hz and 40 Hz', 'The slow wave switches the fast one on and off.'], [`${T}motor-imagery-c3-c4-erd`, 'Imagined movement', 'The rhythm fades on one side only.'], [`${T}basal-ganglia-beta-burst`, 'Beta bursts', 'As in the basal ganglia.'], [`${T}thalamic-relay-gating`, 'The gate of the thalamus', 'A signal is let through, then blocked.'],
    [`${T}burst-vs-tonic-isi`, 'Bursts or single spikes', 'One pattern in each ear.'], [`${T}brunel-ai-vs-si-chorus`, 'Irregular or in step', 'One network state in each ear.'], [`${T}metastable-r-swell`, 'Coming and going', 'Many oscillators lock together and part again.'], [`${T}epileptiform-warning-shift`, 'Too much synchrony', 'Everything falls into one 3 Hz rhythm, as in an absence seizure.']] },
  { title: 'Learning and networks', note: 'Short musical signs for results.', items: [[`${W}cue-stdp-ltp-triad`, 'Synapse grows', 'A rising chord.'], [`${W}cue-stdp-ltd-interval`, 'Synapse shrinks', 'A falling interval.'], [`${W}cue-plv-coherence-rise`, 'Rhythms lock', 'Two tones become one.'], [`${W}cue-hypersynchrony-vs-ai`, 'In step or irregular', 'First one, then the other.'], [`${W}cue-digital-twin-complete`, 'Pipeline finished', 'Played by the Digital Twin when sounds are on.']] },
];

export function Rhythms() {
  const [set, setSet] = useState(0);
  const g = LISTEN[set]!;
  return (
    <section className="cx-card cx-atlas" aria-label="Rhythms of the brain">
      <h2>Rhythms of the brain</h2>
      <p className="cx-note">Each strip shows half a second. The sound plays the same rhythm as a tone that gets louder and softer.</p>
      <div className="cx-bands">
        {BANDS.map(([name, hz, pic, snd, text, mech]) => (
          <div key={name} className="cx-band">
            <div><strong>{name}</strong> <span className="tabular cx-note">{hz}</span></div>
            <AssetImage path={`illustrations/oscillations/band-${pic}.svg`} alt={`${name} waves, ${hz}`} />
            <p>{text}</p>
            <div className="cx-library-groups"><SoundButton path={`${S}eeg-band-${snd}`} name={name} /><EntityRef id={mech} label="Mechanism" /></div>
          </div>
        ))}
      </div>
      <h3>Listen</h3>
      <div className="cx-library-groups" role="group" aria-label="Sound collections">{LISTEN.map((x, i) => <button key={x.title} type="button" aria-pressed={i === set} className={`cx-btn cx-btn-sm${i === set ? ' cx-btn-primary' : ''}`} onClick={() => setSet(i)}>{x.title}</button>)}</div>
      <p className="cx-note">{g.note} All sounds are synthetic.</p>
      <ul className="cx-sounds">{g.items.map(([path, name, text]) => <li key={path}><SoundButton path={path} name={name} /><span><strong>{name}</strong> {text}</span></li>)}</ul>
    </section>
  );
}

interface Electrode { name: string; kind: string; region: string; side: string; x2d: number; y2d: number }
interface Montage { title: string; note: string; electrodes: Electrode[]; bipolarChains?: string[][]; derivations?: string[]; weights?: { diagonal: number; offDiagonal: number } }
const MONTAGES = [['10-20-19ch', 'Standard, 19 electrodes'], ['10-20-21ch', 'With ear references, 21'], ['10-10-32ch', '32 electrodes'], ['10-10-64ch', '64 electrodes'], ['biosemi-64ch', '64 electrodes, BioSemi cap'], ['bipolar-double-banana', 'Double banana (clinical)'], ['avg-reference-weights', 'Average reference'], ['eog-emg-polysomnography', 'Sleep laboratory']] as const;
const MAPS = [['alpha-eyes-closed-10hz', 'Eyes closed'], ['motor-imagery-erd-c4', 'Imagined movement'], ['p300-parietal-erp', 'Rare sound'], ['sleep-n2-spindle-13hz', 'Light sleep'], ['sleep-n3-delta-1hz', 'Deep sleep'], ['montage-10-20-19ch', '19 sites'], ['montage-10-10-64ch', '64 sites'], ['double-banana-bipolar-chains', 'Double banana']] as const;

/** Electrode layouts read from the montage files, and typical maps of the scalp. */
export function EegPanel() {
  const [id, setId] = useState<string>(MONTAGES[0][0]);
  const [map, setMap] = useState<string>(MAPS[0][0]);
  const [name, setName] = useState('Cz');
  const path = `montages/eeg/montage-${id}.json`;
  const { data: m } = useLoaded(path, () => loadAssetJson<Montage>(path));
  const R = 100, low = Math.max(108, ...(m?.electrodes ?? []).map((e) => -e.y2d * R + 14)), at = (e: Electrode) => [e.x2d * R, -e.y2d * R] as const, find = (n: string) => m?.electrodes.find((e) => e.name === n), now = find(name) ?? m?.electrodes[0];
  const pairs = m?.bipolarChains?.flat() ?? m?.derivations ?? [], many = (m?.electrodes.length ?? 0) > 40;
  return (
    <section className="cx-card cx-atlas" aria-label="EEG electrodes and maps">
      <h2>EEG: where the electrodes sit</h2>
      <div className="cx-pair both">
        <div className="cx-atlas">
          <label className="cx-chooser">Layout<select className="cx-select" value={id} onChange={(e) => setId(e.target.value)}>{MONTAGES.map(([i, n]) => <option key={i} value={i}>{n}</option>)}</select></label>
          <svg viewBox={`-150 -122 300 ${122 + low}`} className="cx-scalp" role="group" aria-label="Head seen from above, nose up">
            <path d="M-12 -98 L0 -114 L12 -98" /><circle r={R} /><ellipse cx={-106} rx={6} ry={18} /><ellipse cx={106} rx={6} ry={18} />
            {pairs.map((p) => { const [a, b] = p.split('-').map(find); return a && b ? <line key={p} x1={at(a)[0]} y1={at(a)[1]} x2={at(b)[0]} y2={at(b)[1]} /> : null; })}
            {m?.electrodes.map((e) => { const [x, y] = at(e), r = many ? 6.4 : 9.5; return (
              <g key={e.name} role="button" tabIndex={0} aria-pressed={e === now} aria-label={`${e.name}: ${e.region}, ${e.side}`} className={e === now ? 'on' : ''} onClick={() => setName(e.name)} onKeyDown={(k) => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); setName(e.name); } }}>
                <circle cx={x} cy={y} r={r} /><text x={x} y={y + r * 0.28} fontSize={r * (e.name.length > 3 ? 0.6 : 0.78)} textAnchor="middle">{e.name}</text>
              </g>); })}
          </svg>
          <p aria-live="polite">{now && <><strong>{now.name}</strong> {now.region}, {now.side}. </>}{m?.note}</p>
          {m?.weights && <p className="cx-note tabular">Weight of the channel itself {m.weights.diagonal}, of every other channel {m.weights.offDiagonal}.</p>}
          <a className="cx-note" href={assetUrl(path)} download>Download the layout (JSON)</a>
        </div>
        <div className="cx-atlas">
          <label className="cx-chooser">Picture<select className="cx-select" value={map} onChange={(e) => setMap(e.target.value)}>{MAPS.map(([i, n]) => <option key={i} value={i}>{n}</option>)}</select></label>
          <AssetImage key={map} path={`montages/eeg/topo-${map}.svg`} alt={`Scalp map: ${MAPS.find((x) => x[0] === map)![1]}`} className="cx-plate" />
        </div>
      </div>
    </section>
  );
}
