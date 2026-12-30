import { useEffect, useRef, useState } from 'react';
import { loadAssetJson } from '../../data/assets';

/** Plays one of the library's Lottie files with the light SVG player. With reduced motion it shows a still frame. */
export default function LottiePlayer({ path, label, size = 120, loop = true }: { path: string; label: string; size?: number; loop?: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    let stop: (() => void) | null = null;
    Promise.all([import('lottie-web/build/player/lottie_light'), loadAssetJson<object>(path)]).then(([mod, data]) => {
      if (!live || !ref.current) return;
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const anim = mod.default.loadAnimation({ container: ref.current, renderer: 'svg', loop, autoplay: !still, animationData: structuredClone(data) });
      if (still) anim.goToAndStop(Math.floor(anim.totalFrames / 2), true);
      stop = () => anim.destroy();
    }).catch(() => { if (live) setFailed(true); });
    return () => { live = false; stop?.(); };
  }, [path, loop]);
  return failed ? <span className="cx-badge">{label}</span> : <div ref={ref} role="img" aria-label={label} style={{ width: size, height: size }} />;
}
