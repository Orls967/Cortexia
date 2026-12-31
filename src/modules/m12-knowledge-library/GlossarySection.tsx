import { useState } from 'react';
import { AssetImage } from '../../components/media/AssetImage';
import { useLoaded } from '../../components/media/useLoaded';
import { assetUrl } from '../../data/assets';
import { fetchData, once } from '../../data/registry';

interface Term { term: string; text: string; scale: string; group: string; card: string }

export function GlossarySection() {
  const { data } = useLoaded('glossary', () => once('glossary', async () => (await fetchData('glossary.json')) as Term[]));
  const [find, setFind] = useState(''), [open, setOpen] = useState<string | null>(null);
  const q = find.trim().toLowerCase(), list = (data ?? []).filter((t) => !q || `${t.term} ${t.text}`.toLowerCase().includes(q));
  return (
    <>
      <h1 style={{ margin: 0, fontSize: 20 }}>Glossary: {data?.length ?? 33} words explained</h1>
      <input type="search" className="cx-input" style={{ maxWidth: 360 }} placeholder="Find a word…" aria-label="Find a word" value={find} onChange={(e) => setFind(e.target.value)} />
      {[...new Set(list.map((t) => t.group))].map((g) => (
        <section key={g} className="cx-card cx-atlas">
          <h2>{g.replace(/ Terms?$/, '')}</h2>
          <dl className="cx-glossary">
            {list.filter((t) => t.group === g).map((t) => (
              <div key={t.term}>
                <dt>{t.term}</dt>
                <dd>{t.text}
                  <div className="cx-library-groups">
                    <button type="button" className="cx-btn cx-btn-sm" aria-expanded={open === t.term} aria-label={`Card for ${t.term}`} onClick={() => setOpen(open === t.term ? null : t.term)}>{open === t.term ? 'Hide the card' : 'Card'}</button>
                    {open === t.term && <a className="cx-btn cx-btn-sm" href={assetUrl(t.card)} download>Download the card</a>}
                  </div>
                  {open === t.term && <AssetImage path={t.card} alt={`Card: ${t.term}`} className="cx-plate" />}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      {data && !list.length && <div className="cx-banner">No word matches “{find}”.</div>}
    </>
  );
}
