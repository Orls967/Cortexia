import { useState } from 'react';
import { assetUrl } from '../../data/assets';

const CLIPS = [
  ['studio-a-glass-brain-orbit', 'The brain in 3D'], ['studio-a-tractography-flow', 'Deep structures and tracts'], ['studio-b-saltatory-ap', 'A signal along the axon'], ['studio-c-synaptic-vesicle-release', 'A synapse at work'],
  ['studio-d-dk68-connectome-plv', 'A network of 68 regions'], ['phase-plane-hopf-bifurcation', 'From rest to rhythm'], ['eeg-19ch-topomap-sleep-cycle', 'Sleep stages on the scalp'], ['multiscale-l1-to-l9-zoom', 'Nine scales'],
] as const;

/** Short clips recorded from the studios and models. A clip loads only when it is chosen; until then its still picture shows. */
export function ShowcaseGallery() {
  const [at, setAt] = useState(0);
  const [started, setStarted] = useState(false);
  const [file, title] = CLIPS[at]!;
  const poster = assetUrl(`media/showcases/showcase-${file}-poster.png`);
  return (
    <div className="cx-showcase">
      <video key={file} className="cx-showcase-video" controls loop muted playsInline autoPlay={started} preload="none" poster={poster} aria-label={title} src={assetUrl(`media/showcases/showcase-${file}.webm`)} />
      <div className="cx-showcase-list" role="group" aria-label="Choose a clip">
        {CLIPS.map(([f, t], i) => (
          <button key={f} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setStarted(!window.matchMedia('(prefers-reduced-motion: reduce)').matches); }}>
            <img src={assetUrl(`media/showcases/showcase-${f}-poster.png`)} alt="" loading="lazy" decoding="async" width={96} height={54} />
            <span>{t}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
