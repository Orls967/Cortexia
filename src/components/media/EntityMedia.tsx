import { useState } from 'react';
import { loadEntityMedia } from '../../data/assets';
import { AssetViewer } from './AssetViewer';
import { useLoaded } from './useLoaded';

/** Everything the library holds for one registry entity, one tab per kind of material. */
export function EntityMedia({ id, title = 'Visuals and files', slots: only, exclude, height = 360, bare = false }: { id: string; title?: string; slots?: string[]; exclude?: string[]; height?: number; bare?: boolean }) {
  const { data } = useLoaded(`media:${id}`, () => loadEntityMedia(id));
  const [picked, setPicked] = useState<string | null>(null);
  const [at, setAt] = useState<{ key: string; i: number }>({ key: '', i: 0 });
  // Small screens get the light mesh, larger ones the detailed mesh.
  const [small] = useState(() => window.matchMedia('(max-width: 768px)').matches);
  const has = (slot: string) => (data ?? []).some((s) => s.slot === slot);
  const spare = has('3D') && has('3D light') ? (small ? '3D' : '3D light') : null;
  const slots = (data ?? []).filter((s) => s.slot !== spare && (!only || only.includes(s.slot)) && !exclude?.includes(s.slot));
  if (!slots.length) return null;
  const active = slots.find((s) => s.slot === picked) ?? slots[0]!;
  const key = `${id}/${active.slot}`;
  const item = active.items[at.key === key ? at.i : 0] ?? active.items[0]!;
  return (
    <section className={bare ? 'cx-entity-media' : 'cx-card cx-entity-media'} aria-label={title} data-entity-media={id}>
      {!bare && <div className="cx-card-title"><span>{title}</span></div>}
      {slots.length > 1 && (
        <div className="cx-library-groups" role="group" aria-label={title}>
          {slots.map((s) => <button key={s.slot} type="button" aria-pressed={s === active} className={`cx-btn cx-btn-sm${s === active ? ' cx-btn-primary' : ''}`} onClick={() => setPicked(s.slot)}>{s.slot === '3D light' ? '3D' : s.slot}</button>)}
        </div>
      )}
      {active.items.length > 1 && (
        <select className="cx-select" aria-label={`Choose ${active.slot}`} value={active.items.indexOf(item)} onChange={(e) => setAt({ key, i: Number(e.target.value) })}>
          {active.items.map((it, i) => <option key={it.key} value={i}>{it.label}{active.items.filter((o) => o.label === it.label).length > 1 ? ` (${it.files.map((f) => f.split('.').pop()).join(', ')})` : ''}</option>)}
        </select>
      )}
      <AssetViewer key={item.key} item={item} height={height} />
    </section>
  );
}
