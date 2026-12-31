import { useState } from 'react';
import { AssetImage } from '../../components/media/AssetImage';
import { useLoaded } from '../../components/media/useLoaded';
import { assetUrl, loadAssetJson } from '../../data/assets';
import { loadRegistry } from '../../data/registry';
import type { ReferenceEntity } from '../../data/types';

const TIMELINE = 'graphs/citations/citation-timeline-1943-2022';

function Reference({ r }: { r: ReferenceEntity }) {
  const [open, setOpen] = useState(false), [copied, setCopied] = useState(''), id = r.id.toLowerCase();
  const cite = `${r.authors} (${r.year}). ${r.title}. ${r.venue}.${r.doi ? ` https://doi.org/${r.doi}` : ''}`;
  return (
    <div className="cx-card cx-atlas" id={r.id}>
      <div><strong>{r.authors} ({r.year})</strong>. {r.title}. <em>{r.venue}</em>.<div className="cx-note">{r.claimsSupported}</div></div>
      <div className="cx-library-groups">
        {r.doi && <a href={`https://doi.org/${r.doi}`} target="_blank" rel="noreferrer" className="cx-btn cx-btn-sm">Open the publication</a>}
        <button type="button" className="cx-btn cx-btn-sm" onClick={() => { navigator.clipboard.writeText(cite).then(() => setCopied('Copied')).catch(() => setCopied('Copying was blocked by the browser')); }}>Copy citation</button>
        <a className="cx-btn cx-btn-sm" href={assetUrl(`exports/csl-json/${id}.csl.json`)} download>For Zotero (CSL-JSON)</a>
        <button type="button" className="cx-btn cx-btn-sm" aria-expanded={open} onClick={() => setOpen((v) => !v)}>{open ? 'Hide' : 'What uses it?'}</button>
        <span role="status" className="cx-note">{copied}</span>
      </div>
      {open && <AssetImage path={`cards/references/${id}.svg`} alt={`${r.title}: what it supports and how many entries use it`} className="cx-plate" />}
    </div>
  );
}

export function ReferenceSection() {
  const { data } = useLoaded('references', () => loadRegistry('references'));
  const { data: line } = useLoaded(TIMELINE, () => loadAssetJson<{ byDecadeCounts: Record<string, number> }>(`${TIMELINE}.json`));
  const [find, setFind] = useState(''), [decade, setDecade] = useState(0);
  const q = find.trim().toLowerCase();
  const list = (data ?? []).filter((r) => (!decade || Math.floor(r.year / 10) * 10 === decade) && (!q || `${r.id} ${r.authors} ${r.title} ${r.venue} ${r.scientificTopics.join(' ')}`.toLowerCase().includes(q))).sort((a, b) => a.year - b.year);
  return (
    <>
      <h1 style={{ margin: 0, fontSize: 20 }}>{data?.length ?? 82} publications behind Cortexia</h1>
      <div className="cx-strip"><AssetImage path={`${TIMELINE}.svg`} alt="Timeline of all publications from 1943 to 2022, with nine landmarks named" className="cx-plate wide" /></div>
      <div className="cx-library-groups">
        <input type="search" className="cx-input" placeholder="Author, title or topic…" aria-label="Find a publication" value={find} onChange={(e) => setFind(e.target.value)} />
        <select className="cx-select" aria-label="Decade" value={decade} onChange={(e) => setDecade(Number(e.target.value))}>
          <option value={0}>All years</option>
          {Object.entries(line?.byDecadeCounts ?? {}).map(([d, n]) => <option key={d} value={d}>{d}s ({n})</option>)}
        </select>
        <a className="cx-btn cx-btn-sm" href={assetUrl('exports/kg-and-bib/cortexia-references-all-82.bib')} download>All (BibTeX)</a>
        <a className="cx-btn cx-btn-sm" href={assetUrl('exports/kg-and-bib/cortexia-references-all-82.ris')} download>All (RIS)</a>
        <span className="cx-note">{list.length} shown, oldest first</span>
      </div>
      {list.map((r) => <Reference key={r.id} r={r} />)}
    </>
  );
}
