import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { loadAssetJson } from '../../data/assets';
import { tourForPath } from '../../data/tours';
import { useUiStore } from '../../stores/uiStore';
import { AssetImage } from '../media/AssetImage';
import { useLoaded } from '../media/useLoaded';
import { EntityRef } from '../ui/EntityRef';

const KEY_SHEETS = [
  ['i18n-and-ux/shortcuts-global-navigation.svg', 'Anywhere: Ctrl or ⌘ K opens the search, Ctrl or ⌘ I the inspector, K the knowledge page of the selected item, question mark this help, Escape closes.'],
  ['onboarding/shortcuts-global-search.svg', 'Search: arrow keys move, Enter inspects, Shift Enter opens the full page. Prefixes such as anat: and model: limit the search.'],
  ['i18n-and-ux/shortcuts-3d-studio-controls.svg', '3D studios: drag or arrow keys turn, scroll or plus and minus zoom, right drag moves sideways, click explains.'],
  ['i18n-and-ux/shortcuts-computational-lab.svg', 'Laboratory: Run, Cancel, Presets, Seed, Validate and Export.'],
  ['i18n-and-ux/shortcuts-touch-tablet-gestures.svg', 'Touch screens: tap selects, one finger turns, pinch zooms, two fingers move the view.'],
] as const;
const LANGS = ['en', 'id', 'es', 'de'] as const;
interface Glossary { language: string; terms: Record<string, string> }

function GlossaryTable() {
  const { data, error } = useLoaded('glossary', () => Promise.all(LANGS.map((l) => loadAssetJson<Glossary>(`i18n-and-ux/glossary-${l}.json`))));
  const [q, setQ] = useState('');
  const rows = useMemo(() => Object.keys(data?.[0]?.terms ?? {}).filter((id) => data!.some((g) => g.terms[id]!.toLowerCase().includes(q.trim().toLowerCase()))), [data, q]);
  if (error) return <div className="cx-banner cx-banner-rose" role="alert">{error}</div>;
  if (!data) return <div className="cx-banner" role="status">Loading the glossary…</div>;
  return (
    <>
      <input type="search" className="cx-input" placeholder="Find a term in any language…" aria-label="Filter the glossary" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="cx-scroll-box" style={{ maxHeight: '56vh' }} tabIndex={0} role="region" aria-label="Glossary">
        <table className="cx-table cx-table-wrap">
          <thead><tr>{data.map((g) => <th key={g.language} scope="col">{g.language}</th>)}</tr></thead>
          <tbody>{rows.map((id) => <tr key={id}>{data.map((g, i) => <td key={g.language} lang={LANGS[i]}>{i === 0 ? <EntityRef id={id} label={g.terms[id]!} /> : g.terms[id]}</td>)}</tr>)}</tbody>
        </table>
      </div>
      {!rows.length && <p className="cx-note">No term matches “{q}”.</p>}
    </>
  );
}

export default function HelpDialog() {
  const help = useUiStore((s) => s.help);
  const setHelp = useUiStore((s) => s.setHelp);
  const setTour = useUiStore((s) => s.setTour);
  const { pathname } = useLocation();
  const ref = useRef<HTMLDialogElement | null>(null);
  useEffect(() => { const d = ref.current; d?.showModal(); return () => d?.close(); }, []);
  const tour = tourForPath(pathname);
  return (
    <dialog ref={ref} className="cx-dialog" aria-label="Help" onClose={() => setHelp('closed')} onClick={(e) => { if (e.target === e.currentTarget) setHelp('closed'); }}>
      <div className="cx-dialog-body">
        <div className="cx-dialog-head">
          <h2>Help</h2>
          <div className="cx-dialog-nav">
            {([['tour', 'Tour'], ['keys', 'Keyboard and touch'], ['glossary', 'Glossary']] as const).map(([k, l]) => <button key={k} type="button" aria-pressed={help === k} className={`cx-btn cx-btn-sm${help === k ? ' cx-btn-primary' : ''}`} onClick={() => setHelp(k)}>{l}</button>)}
            <button type="button" className="cx-btn cx-btn-sm" onClick={() => setHelp('closed')}>Close</button>
          </div>
        </div>
        {help === 'tour' && (
          <div className="cx-help-tour">
            <AssetImage path={`onboarding/tour-mod-${tour.module}.svg`} alt={`Three steps to start with ${tour.title}`} />
            <div className="cx-downloads">
              <button type="button" className="cx-btn cx-btn-primary" onClick={() => setTour(`tour-script-mod-${tour.module}`)}>Start the tour of {tour.title}</button>
              {tour.studio && <button type="button" className="cx-btn" onClick={() => setTour(`tour-script-studio-${tour.studio}`)}>Tour of the 3D studio</button>}
            </div>
            <p className="cx-note">The tour is available in English and Bahasa Indonesia.</p>
          </div>
        )}
        {help === 'keys' && <div className="cx-help-keys">{KEY_SHEETS.map(([p, alt]) => <AssetImage key={p} path={p} alt={alt} />)}</div>}
        {help === 'glossary' && <GlossaryTable />}
      </div>
    </dialog>
  );
}
