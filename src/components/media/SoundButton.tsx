import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../../data/assets';

let playing: HTMLAudioElement | null = null;

function start(path: string, onEnd: () => void): HTMLAudioElement {
  playing?.pause();
  const a = new Audio();
  a.src = assetUrl(`${path}.${a.canPlayType('audio/ogg') ? 'ogg' : 'mp3'}`);
  a.onpause = onEnd;
  a.onended = onEnd;
  playing = a;
  void a.play().catch(onEnd);
  return a;
}

/** Plays one library sound on request. Starting a sound stops the one before it. `path` has no extension. */
export function SoundButton({ path, label = 'Listen', name }: { path: string; label?: string; name?: string }) {
  const [on, setOn] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  useEffect(() => () => audio.current?.pause(), []);
  const toggle = () => {
    if (on) { audio.current?.pause(); return; }
    setOn(true);
    audio.current = start(path, () => setOn(false));
  };
  return <button type="button" className={`cx-btn cx-btn-sm${on ? ' cx-btn-primary' : ''}`} aria-pressed={on} {...(name ? { 'aria-label': `${label}: ${name}` } : {})} onClick={toggle}>{on ? '■ Stop' : `▶ ${label}`}</button>;
}
