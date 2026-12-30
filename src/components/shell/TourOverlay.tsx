import { useEffect, useRef, useState } from 'react';
import { loadAssetJson } from '../../data/assets';
import type { TourScript } from '../../data/tours';
import { useUiStore } from '../../stores/uiStore';
import { useLoaded } from '../media/useLoaded';

/** Plays a tour script: outlines the part of the page a step talks about and shows the text beside it. */
export default function TourOverlay({ id }: { id: string }) {
  const close = useUiStore((s) => s.setTour);
  const { data, error } = useLoaded(`tour:${id}`, () => loadAssetJson<TourScript>(`onboarding/tours/${id}.json`));
  const [i, setI] = useState(0);
  const [lang, setLang] = useState<'En' | 'Id'>(() => (navigator.language.startsWith('id') ? 'Id' : 'En'));
  const [rect, setRect] = useState<DOMRect | null>(null);
  const card = useRef<HTMLDivElement | null>(null);
  const step = data?.steps[i];

  useEffect(() => {
    if (!step) return;
    const el = document.querySelector(step.selector);
    el?.scrollIntoView({ block: 'nearest' });
    const measure = () => setRect(el?.getBoundingClientRect() ?? null);
    const frame = requestAnimationFrame(() => { measure(); card.current?.focus(); });
    window.addEventListener('resize', measure);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', measure); };
  }, [step]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  if (error) return <div className="cx-tour-card" role="alert" style={{ right: 16, bottom: 16 }}>{error} <button type="button" className="cx-btn cx-btn-sm" onClick={() => close(null)}>Close</button></div>;
  if (!data || !step) return null;
  // Large targets (the page itself) get the card inside their lower edge, small ones get it below.
  const below = rect && rect.bottom + 190 < window.innerHeight;
  const top = !rect ? 90 : below ? rect.bottom + 12 : Math.max(60, Math.min(rect.bottom, window.innerHeight) - 220);
  const left = Math.max(12, Math.min(window.innerWidth - 352, rect ? (below ? rect.left : rect.left + 24) : 12));
  return (
    <>
      {rect && <div className="cx-tour-ring" style={{ left: rect.left - 4, top: rect.top - 4, width: rect.width + 8, height: rect.height + 8 }} />}
      <div ref={card} className="cx-tour-card" role="dialog" aria-label={step[`title${lang}`]} tabIndex={-1} lang={lang === 'Id' ? 'id' : 'en'} style={{ top, left }}>
        <strong>{step[`title${lang}`]}</strong>
        <p>{step[`body${lang}`]}</p>
        <div className="cx-tour-nav">
          <span className="cx-note tabular">{i + 1} / {data.steps.length}</span>
          <button type="button" className="cx-btn cx-btn-sm" onClick={() => setLang((l) => (l === 'En' ? 'Id' : 'En'))}>{lang === 'En' ? 'Bahasa Indonesia' : 'English'}</button>
          {i > 0 && <button type="button" className="cx-btn cx-btn-sm" onClick={() => setI(i - 1)}>{lang === 'En' ? 'Back' : 'Kembali'}</button>}
          {i < data.steps.length - 1
            ? <button type="button" className="cx-btn cx-btn-sm cx-btn-primary" onClick={() => setI(i + 1)}>{lang === 'En' ? 'Next' : 'Lanjut'}</button>
            : <button type="button" className="cx-btn cx-btn-sm cx-btn-primary" onClick={() => close(null)}>{lang === 'En' ? 'Done' : 'Selesai'}</button>}
          {i < data.steps.length - 1 && <button type="button" className="cx-btn cx-btn-sm" onClick={() => close(null)}>{lang === 'En' ? 'Skip' : 'Lewati'}</button>}
        </div>
      </div>
    </>
  );
}
