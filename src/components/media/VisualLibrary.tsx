import { useMemo, useState } from 'react';
import { loadPageLibrary, type AssetItem, type LibraryCollection } from '../../data/assets';
import { ProvenanceBadge } from '../ui/ProvenanceBadge';
import { AssetImage } from './AssetImage';
import { AssetDialog } from './AssetViewer';
import { useLoaded } from './useLoaded';

const KIND_LABEL: Record<AssetItem['kind'], string> = { image: 'Image', model: '3D model', video: 'Video', audio: 'Audio', pdf: 'PDF', lottie: 'Animation', widget: 'Calculator', table: 'Data table', text: 'File', binary: 'Download' };
const PAGE = 12;

function Thumb({ item, onOpen }: { item: AssetItem; onOpen: () => void }) {
  const image = item.poster ?? (item.kind === 'image' ? item.files[0] : undefined);
  return (
    <button type="button" className={`cx-thumb${image ? '' : ' plain'}`} onClick={onOpen}>
      {image && <span className="cx-thumb-frame"><AssetImage path={image} alt="" /></span>}
      <span className="cx-thumb-label">{item.label}</span>
      {item.kind !== 'image' && <span className="cx-note">{KIND_LABEL[item.kind]}</span>}
    </button>
  );
}

export function CollectionGrid({ collection, filter = '' }: { collection: LibraryCollection; filter?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const [shown, setShown] = useState(PAGE);
  const items = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return q ? collection.items.filter((i) => i.label.toLowerCase().includes(q) || i.key.toLowerCase().includes(q)) : collection.items;
  }, [collection, filter]);
  if (!items.length) return null;
  return (
    <section className="cx-collection" aria-label={collection.title}>
      <div className="cx-collection-head">
        <h3>{collection.title}</h3>
        <span className="cx-note tabular">{items.length}</span>
        {collection.synthetic && <ProvenanceBadge status="SYNTHETIC_ILLUSTRATIVE" />}
      </div>
      <div className="cx-thumbs">
        {items.slice(0, shown).map((it, i) => <Thumb key={it.key} item={it} onOpen={() => setOpen(i)} />)}
      </div>
      {items.length > shown && (
        <div className="cx-downloads">
          <button type="button" className="cx-btn cx-btn-sm" onClick={() => setShown((n) => n + PAGE * 2)}>Show {Math.min(PAGE * 2, items.length - shown)} more</button>
          <button type="button" className="cx-btn cx-btn-sm" onClick={() => setShown(items.length)}>Show all {items.length}</button>
        </div>
      )}
      {open !== null && <AssetDialog items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

/** The part of the visual library that belongs to one page. Nothing is fetched until the reader opens it, unless `defaultOpen` is set. */
export function VisualLibrary({ page, title, intro, defaultOpen = false, groups: only }: { page: string; title: string; intro?: string; defaultOpen?: boolean; groups?: string[] }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [picked, setPicked] = useState<string | null>(null);
  const [filter, setFilter] = useState('');
  const { data, error } = useLoaded(isOpen ? `lib:${page}` : null, () => loadPageLibrary(page));
  const collections = useMemo(() => (data ?? []).filter((c) => !only || only.includes(c.group)), [data, only]);
  const groups = useMemo(() => [...new Set(collections.map((c) => c.group))], [collections]);
  const active = picked && groups.includes(picked) ? picked : groups[0];
  const shown = collections.filter((c) => (filter.trim() ? true : c.group === active));

  return (
    <section className="cx-card cx-library" aria-label={title} data-library={page}>
      <div className="cx-library-head">
        <div>
          <h2>{title}</h2>
          {intro && <p className="cx-note">{intro}</p>}
        </div>
        <button type="button" className="cx-btn" aria-expanded={isOpen} onClick={() => setIsOpen((v) => !v)}>{isOpen ? 'Close library' : 'Open library'}</button>
      </div>
      {isOpen && error && <div className="cx-banner cx-banner-rose" role="alert">{error}</div>}
      {isOpen && !data && !error && <div className="cx-banner" role="status">Loading the library…</div>}
      {isOpen && data && (
        <>
          <div className="cx-library-bar">
            <div className="cx-library-groups" role="group" aria-label={`${title} sections`}>
              {groups.map((g) => (
                <button key={g} type="button" aria-pressed={!filter && g === active} className={`cx-btn cx-btn-sm${!filter && g === active ? ' cx-btn-primary' : ''}`} onClick={() => { setPicked(g); setFilter(''); }}>{g}</button>
              ))}
            </div>
            <input type="search" className="cx-input" placeholder="Filter this library…" aria-label={`Filter ${title}`} value={filter} onChange={(e) => setFilter(e.target.value)} />
          </div>
          {shown.map((c) => <CollectionGrid key={c.dir} collection={c} filter={filter} />)}
          {filter.trim() !== '' && shown.every((c) => !c.items.some((i) => i.label.toLowerCase().includes(filter.trim().toLowerCase()) || i.key.toLowerCase().includes(filter.trim().toLowerCase()))) && <div className="cx-banner">Nothing in this library matches “{filter}”.</div>}
        </>
      )}
    </section>
  );
}
