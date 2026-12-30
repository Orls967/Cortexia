import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { playEvent } from '../../data/sound';
import { THEMES, useUiStore } from '../../stores/uiStore';
import { AssetIcon } from '../media/AssetIcon';

/** Theme, sounds and help in one small menu at the end of the top bar. */
export function PreferencesMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement | null>(null);
  const button = useRef<HTMLButtonElement | null>(null);
  const { theme, sounds, setTheme, setSounds, setHelp } = useUiStore();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown); };
  }, [open]);

  const help = (tab: 'tour' | 'keys' | 'glossary') => { setOpen(false); setHelp(tab); };
  return (
    <div className="cx-menu" ref={root}>
      <button ref={button} type="button" className="cx-btn" aria-label="Display and help" aria-expanded={open} aria-controls="cx-preferences" onClick={() => setOpen((o) => !o)}>
        <AssetIcon path="icons/ui/ctrl-opacity.svg" size={15} />
      </button>
      {open && (
        <div id="cx-preferences" className="cx-menu-panel" role="group" aria-label="Display and help">
          <fieldset>
            <legend>Theme</legend>
            {THEMES.map((t) => (
              <label key={t.id}><input type="radio" name="cx-theme" checked={theme === t.id} onChange={() => setTheme(t.id)} /> {t.label}</label>
            ))}
          </fieldset>
          <label><input type="checkbox" checked={sounds} onChange={(e) => { setSounds(e.target.checked); playEvent('sim-job-complete'); }} /> Sound when a run ends</label>
          <div className="cx-menu-links">
            <button type="button" onClick={() => help('tour')}>Tour of this page</button>
            <button type="button" onClick={() => help('keys')}>Keyboard and touch</button>
            <button type="button" onClick={() => help('glossary')}>Glossary in 4 languages</button>
            <Link to="/learn" onClick={() => setOpen(false)}>Learn: lessons and quizzes</Link>
            <Link to="/about" onClick={() => setOpen(false)}>About and downloads</Link>
          </div>
        </div>
      )}
    </div>
  );
}
