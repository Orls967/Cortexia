import { useEffect, useRef, useState } from 'react';
import { playTrace, ROOMS, TONES } from './tracePlayer';

/** Lets the reader hear the voltage trace of the run above. */
export function LiveSound({ t, v }: { t: ArrayLike<number>; v: ArrayLike<number> }) {
  const [tone, setTone] = useState<string>(TONES[0][0]);
  const [room, setRoom] = useState<string>('');
  const [on, setOn] = useState(false);
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);
  const toggle = () => {
    if (on) { stop.current?.(); return; }
    setOn(true);
    void playTrace({ t, v, tone, room, seconds: 4, onEnd: () => { stop.current = null; setOn(false); } }).then((s) => { stop.current = s; });
  };
  return (
    <div className="cx-library-groups" role="group" aria-label="Hear this run">
      <button type="button" className={`cx-btn cx-btn-sm${on ? ' cx-btn-primary' : ''}`} aria-pressed={on} onClick={toggle}>{on ? '■ Stop' : '▶ Hear this run'}</button>
      <select className="cx-select" aria-label="Tone" value={tone} onChange={(e) => setTone(e.target.value)}>{TONES.map(([id, n]) => <option key={id} value={id}>{n}</option>)}</select>
      <select className="cx-select" aria-label="Echo" value={room} onChange={(e) => setRoom(e.target.value)}>{ROOMS.map(([id, n]) => <option key={id} value={id}>{n}</option>)}</select>
      <span className="cx-note">The pitch follows the voltage. Slowed down about 70 times.</span>
    </div>
  );
}
