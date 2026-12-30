import { useState } from 'react';
import { assetUrl } from '../../data/assets';
import { useUiStore } from '../../stores/uiStore';

const ALL = {
  'nernst-ghk-calculator': 'Balance voltages and resting voltage',
  'hh-gating-curves': 'Gates of the Hodgkin–Huxley membrane',
  'cable-lambda-tau': 'How far a signal travels in a dendrite',
  'rall-32-branch-check': 'Matching branches of a dendrite',
  'nmda-mg-unblock': 'Magnesium block of the NMDA receptor',
  'tsodyks-markram-ppr': 'Two spikes in a row at a synapse',
  'stdp-window-explorer': 'Learning from the order of spikes',
  'kuramoto-phase-circle': 'Clocks that fall into step',
  'morlet-wavelet-tuner': 'Wavelets: time or frequency',
  'nyquist-aliasing-demo': 'Sampling a fast wave too slowly',
  'mni-ras-lps-converter': 'Brain coordinates',
  'scale-ruler-l1-l9': 'Nine scales of the brain',
} as const;
export type CalculatorId = keyof typeof ALL;

/** Small calculators from the library. They run in a sandbox without access to the page. */
export function Calculators({ ids = Object.keys(ALL) as CalculatorId[], title = 'Calculators' }: { ids?: CalculatorId[]; title?: string }) {
  const [open, setOpen] = useState<CalculatorId | null>(null);
  const light = useUiStore((s) => s.theme === 'light-print');
  return (
    <section className="cx-card cx-atlas" aria-label={title}>
      <h2>{title}</h2>
      <div className="cx-library-groups" role="group" aria-label={title}>
        {ids.map((id) => <button key={id} type="button" aria-pressed={id === open} className={`cx-btn cx-btn-sm${id === open ? ' cx-btn-primary' : ''}`} onClick={() => setOpen(id === open ? null : id)}>{ALL[id]}</button>)}
      </div>
      {open && <iframe key={`${open}${light}`} className="cx-widget" title={ALL[open]} src={`${assetUrl(`embeds/widgets/widget-${open}.html`)}${light ? '#light' : ''}`} sandbox="allow-scripts" loading="lazy" />}
    </section>
  );
}
