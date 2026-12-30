import { useUiStore } from '../stores/uiStore';
import { assetUrl } from './assets';

export type SoundEvent = 'sim-job-complete' | 'validation-pass' | 'validation-fail' | 'twin-complete';

/** Short event sound; silent unless the reader has switched sounds on. */
export function playEvent(event: SoundEvent) {
  if (!useUiStore.getState().sounds) return;
  const audio = new Audio();
  audio.src = assetUrl(`audio/${event === 'twin-complete' ? 'wave4-acoustic/cue-digital-twin-complete' : `sfx-${event}`}.${audio.canPlayType('audio/ogg') ? 'ogg' : 'mp3'}`);
  audio.volume = 0.5;
  void audio.play().catch(() => { /* the browser blocks sound before the first click */ });
}
