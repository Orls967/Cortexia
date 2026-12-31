import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AssetImage } from '../../components/media/AssetImage';
import { useLoaded } from '../../components/media/useLoaded';
import { EntityRef } from '../../components/ui/EntityRef';
import { MathFormula } from '../../components/ui/MathFormula';
import { assetUrl, loadAssetJson, loadAssetText } from '../../data/assets';
import { loadRegistry } from '../../data/registry';
import type { EquationEntity } from '../../data/types';

interface Symbolic { dimensionalCheck: { lhsUnit: string; rhsUnit: string; consistent: boolean }; variables: { symbol: string; latex: string; meaning: string; unit: string }[] }
const NO_UNIT = /^(1|-|dimensionless)$/i;

function EquationDetail({ eq }: { eq: EquationEntity }) {
  const id = eq.id.toLowerCase(), [copied, setCopied] = useState(''), [card, setCard] = useState(false);
  const { data: sym } = useLoaded(`sym:${id}`, () => loadAssetJson<Symbolic>(`equations/symbolic/${id}.sym.json`));
  const { data: mml } = useLoaded(`mml:${id}`, () => loadAssetText(`exports/mathml/${id}.mml`).then((t) => t.replace(/^<\?xml[^>]*>\s*/, '')));
  const copy = (what: string, text: string) => { navigator.clipboard.writeText(text).then(() => setCopied(`${what} copied`)).catch(() => setCopied('Copying was blocked by the browser')); };
  return (
    <section className="cx-card cx-atlas" aria-labelledby="eq-title">
      <div className="cx-card-title"><h2 id="eq-title">{eq.name}</h2><EntityRef id={eq.id} /></div>
      <p>{eq.description}</p>
      <div className="cx-formula"><MathFormula latex={eq.latex} display label={eq.name} /></div>
      {/* The same formula as MathML, which screen readers can read part by part. */}
      {mml && <div className="sr-only" dangerouslySetInnerHTML={{ __html: mml }} />}
      {sym && (
        <div className="cx-table-wrap">
          <table className="cx-table">
            <thead><tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr></thead>
            <tbody>{sym.variables.map((v) => <tr key={v.symbol}><td><MathFormula latex={v.latex} label={v.symbol} /></td><td>{v.meaning}</td><td>{NO_UNIT.test(v.unit) ? 'no unit' : v.unit}</td></tr>)}</tbody>
          </table>
        </div>
      )}
      {sym && <p className="cx-note">Units: left side {NO_UNIT.test(sym.dimensionalCheck.lhsUnit) ? 'has no unit' : `in ${sym.dimensionalCheck.lhsUnit}`}, right side {NO_UNIT.test(sym.dimensionalCheck.rhsUnit) ? 'has no unit' : `in ${sym.dimensionalCheck.rhsUnit}`}. {sym.dimensionalCheck.consistent ? 'They agree.' : 'They do not agree.'}</p>}
      <div className="cx-library-groups">
        {eq.relatedModelIds.map((m) => <Link key={m} to={`/lab/${m}`} className="cx-btn cx-btn-sm cx-btn-primary">Use it in {m}</Link>)}
        <button type="button" className="cx-btn cx-btn-sm" onClick={() => copy('LaTeX', eq.latex)}>Copy LaTeX</button>
        {mml && <button type="button" className="cx-btn cx-btn-sm" onClick={() => copy('MathML', mml)}>Copy MathML (Word)</button>}
        <button type="button" className="cx-btn cx-btn-sm" aria-expanded={card} onClick={() => setCard((v) => !v)}>{card ? 'Hide the card' : 'Show as a card'}</button>
        <a className="cx-btn cx-btn-sm" href={assetUrl(`cards/equations/${id}.svg`)} download>Card (SVG)</a>
        <span role="status" className="cx-note">{copied}</span>
      </div>
      {card && <AssetImage path={`cards/equations/${id}.svg`} alt={`${eq.name}: formula and list of symbols`} className="cx-plate" />}
      <div className="cx-library-groups">{eq.references.map((r) => <EntityRef key={r} id={r} />)}</div>
    </section>
  );
}

export function EquationSection({ equationId }: { equationId: string | undefined }) {
  const { data } = useLoaded('equations', () => loadRegistry('equations'));
  const [domain, setDomain] = useState(''), [find, setFind] = useState('');
  const all = data ?? [], chosen = all.find((e) => e.id === equationId);
  const q = find.trim().toLowerCase();
  const list = all.filter((e) => (!domain || e.domain === domain) && (!q || `${e.id} ${e.name} ${e.description}`.toLowerCase().includes(q)));
  return (
    <>
      <h1 style={{ margin: 0, fontSize: 20 }}>{all.length || 108} equations, with every symbol explained</h1>
      {chosen && <EquationDetail key={chosen.id} eq={chosen} />}
      <div className="cx-library-groups">
        <input type="search" className="cx-input" placeholder="Find an equation…" aria-label="Find an equation" value={find} onChange={(e) => setFind(e.target.value)} />
        <select className="cx-select" aria-label="Topic" value={domain} onChange={(e) => setDomain(e.target.value)}>
          <option value="">All topics</option>
          {[...new Set(all.map((e) => e.domain))].map((d) => <option key={d}>{d}</option>)}
        </select>
        <a className="cx-btn cx-btn-sm" href={assetUrl('exports/kg-and-bib/cortexia-equations-all-108.tex')} download>All equations (LaTeX)</a>
        <span className="cx-note">{list.length} shown</span>
      </div>
      <div className="cx-grid-2">
        {list.map((eq) => (
          <div key={eq.id} className="cx-card" style={{ display: 'flex', flexDirection: 'column', gap: 6, ...(eq.id === equationId ? { borderColor: 'var(--accent-ice-blue)' } : {}) }}>
            <div className="cx-card-title"><Link to={`/knowledge/equations/${eq.id}`} onClick={() => window.scrollTo(0, 0)}>{eq.name}</Link><EntityRef id={eq.id} /></div>
            <div className="cx-formula"><MathFormula latex={eq.latex} display label={eq.name} /></div>
            <p className="cx-note">{eq.description}</p>
          </div>
        ))}
      </div>
    </>
  );
}
