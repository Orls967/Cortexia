// Turns a simulated voltage trace into sound with the Web Audio API: the pitch follows the voltage, every spike plays a short tone.
import { assetUrl, loadAssetJson } from '../../data/assets';

export const TONES = [
  ['epsp-pluck', 'Plucked string'], ['ap-spike-click', 'Click'], ['alpha-shimmer', 'Shimmer'], ['theta-drift', 'Slow drift'], ['gamma-buzz', 'Buzz'], ['burst-chime', 'Chime'],
  ['ca1-ripple-ping', 'Ping'], ['nmda-swell', 'Swell'], ['ipsp-damp', 'Muted'], ['subthreshold-hum', 'Hum'],
] as const;
export const ROOMS = [['', 'No echo'], ['observatory-reverb-ir', 'Large dome'], ['synaptic-noise-ir', 'Soft noise']] as const;
interface Wavetable { real: number[]; imag: number[] }

const buffer = (ctx: AudioContext, id: string) => fetch(assetUrl(`audio/webaudio-dsp/dsp-${id}.wav`)).then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b));

/** Starts the sound and returns a function that stops it. `onEnd` runs once, when it ends or is stopped. */
export async function playTrace(o: { t: ArrayLike<number>; v: ArrayLike<number>; tone: string; room: string; seconds: number; onEnd: () => void }): Promise<() => void> {
  const ctx = new AudioContext();
  let done = false;
  const stop = () => { if (done) return; done = true; void ctx.close(); o.onEnd(); };
  try {
    const [wave, hit, echo] = await Promise.all([loadAssetJson<Wavetable>(`audio/webaudio-dsp/dsp-${o.tone}.wavetable.json`), buffer(ctx, o.tone), o.room ? buffer(ctx, o.room) : null]);
    if (done) return stop;
    const out = ctx.createGain(), n = o.t.length, t1 = o.t[n - 1]!, start = ctx.currentTime + 0.05;
    out.gain.value = 0.5;
    out.connect(ctx.destination);
    if (echo) { const c = ctx.createConvolver(), wet = ctx.createGain(); c.buffer = echo; wet.gain.value = 0.6; out.connect(c); c.connect(wet); wet.connect(ctx.destination); }
    const osc = ctx.createOscillator(), level = ctx.createGain(), steps = 1200, curve = new Float32Array(steps);
    for (let i = 0; i < steps; i++) curve[i] = 110 * 2 ** (Math.max(0, o.v[Math.round((i / (steps - 1)) * (n - 1))]! + 85) / 42);
    osc.setPeriodicWave(ctx.createPeriodicWave(Float32Array.from(wave.real), Float32Array.from(wave.imag)));
    osc.frequency.setValueCurveAtTime(curve, start, o.seconds);
    level.gain.setValueAtTime(0, start);
    level.gain.linearRampToValueAtTime(0.18, start + 0.03);
    level.gain.setValueAtTime(0.18, start + o.seconds - 0.08);
    level.gain.linearRampToValueAtTime(0, start + o.seconds);
    osc.connect(level).connect(out);
    osc.start(start);
    osc.stop(start + o.seconds);
    for (let i = 1; i < n; i++) if (o.v[i - 1]! < 0 && o.v[i]! >= 0) { const s = ctx.createBufferSource(); s.buffer = hit; s.connect(out); s.start(start + (o.t[i]! / t1) * o.seconds); }
    osc.onended = () => setTimeout(stop, echo ? 600 : 200);
  } catch { stop(); }
  return stop;
}
