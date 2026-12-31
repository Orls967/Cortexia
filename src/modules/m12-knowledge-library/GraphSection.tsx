import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AssetImage } from '../../components/media/AssetImage';
import { useLoaded } from '../../components/media/useLoaded';
import { ViewTabs } from '../../components/ui/ViewTabs';
import { assetUrl, loadAssetJson } from '../../data/assets';
import { categoryName, CATEGORY_TYPES, nodeIcon, RELATION_TYPES, relationFile, relationIcon, relationMeaning, relationName, relationVerb } from '../../data/graphWords';
import { loadKnowledgeGraph, type KnowledgeGraph } from '../../data/registry';
import { resolveEntityRoute } from '../../data/routeResolver';

const HUBS: [string, string][] = [
  ['ANAT-THALAMUS', 'Thalamus'], ['ANAT-TELENCEPHALON', 'Cerebrum'], ['ANAT-MIDBRAIN', 'Midbrain'], ['ANAT-PONS', 'Pons'], ['SYS-MOTOR', 'Movement system'], ['SYS-VISUAL', 'Visual system'],
  ['MODEL-001', 'Hodgkin–Huxley model'], ['MODEL-005', 'Integrate-and-fire model'], ['MODEL-010', 'Cable model'], ['MODEL-017', 'Wilson–Cowan model'], ['MODEL-018', 'Jansen–Rit model'], ['MODEL-021', 'Brunel network'],
  ['MODEL-023', 'Learning by firing rate'], ['MODEL-024', 'Learning by spike timing'], ['MODEL-026', 'Learning from reward'], ['MODEL-027', 'Kuramoto oscillators'], ['MODEL-028', 'Connectome model'],
  ['REF-KANDEL-2021', 'Kandel: Principles of Neural Science'], ['REF-DAYAN-2001', 'Dayan & Abbott: Theoretical Neuroscience'], ['REF-GERSTNER-2014', 'Gerstner: Neuronal Dynamics'], ['REF-HH-1952', 'Hodgkin & Huxley 1952'], ['REF-SUDHOF-2013', 'Südhof 2013'], ['REF-DESIKAN-2006', 'Desikan–Killiany atlas'], ['REF-TNA-FIPAT', 'Terminologia Neuroanatomica'],
];
const FILES: [string, string, string][] = [
  ['cortexia-kg.graphml', 'GraphML', 'for yEd, Cytoscape, NetworkX'], ['cortexia-kg.gexf', 'GEXF', 'for Gephi'], ['cortexia-kg.jsonld', 'JSON-LD', 'linked data'],
  ['cortexia-kg-edges.csv', 'CSV of all links', 'for spreadsheets'], ['cortexia-entities-master.csv', 'CSV of all entries', 'for spreadsheets'],
];
type Tab = 'explore' | 'hubs' | 'links' | 'legend';
interface HubFile { hubId: string; hubLabel: string; totalLinks: number; groups: { relationType: string; direction: 'in' | 'out'; count: number; nodes: { id: string; label: string }[] }[] }
interface RelationFile { edgeCount: number; edges: { id: string; sourceId: string; sourceLabel: string; targetId: string; targetLabel: string }[] }

function Hubs({ onExplore }: { onExplore: (id: string) => void }) {
  const [id, setId] = useState(HUBS[0]![0]);
  const file = `graphs/ego-hubs/ego-${id.toLowerCase()}`;
  const { data } = useLoaded(file, () => loadAssetJson<HubFile>(`${file}.json`));
  return (
    <>
      <label className="cx-chooser">Entry with many links
        <select className="cx-select" value={id} onChange={(e) => setId(e.target.value)}>{HUBS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>
      </label>
      <div className="cx-strip"><AssetImage key={id} path={`${file}.svg`} alt={`${HUBS.find((h) => h[0] === id)![1]}: its links, grouped by kind`} className="cx-plate wide" /></div>
      <div className="cx-library-groups">
        <button type="button" className="cx-btn cx-btn-sm cx-btn-primary" onClick={() => onExplore(id)}>Explore from here</button>
        <Link className="cx-btn cx-btn-sm" to={resolveEntityRoute(id).knowledgePath}>Open its page</Link>
        <a className="cx-btn cx-btn-sm" href={assetUrl(`${file}.json`)} download>Links as JSON</a>
      </div>
      {data && (
        <details>
          <summary>All {data.totalLinks} links as a list</summary>
          {data.groups.map((g) => (
            <div key={`${g.relationType}${g.direction}`}>
              <h3>{relationVerb(g.relationType, g.direction)} ({g.count})</h3>
              <p className="cx-note">{g.nodes.map((n, i) => <span key={n.id}>{i > 0 && ', '}<Link to={resolveEntityRoute(n.id).knowledgePath}>{n.label}</Link></span>)}</p>
            </div>
          ))}
        </details>
      )}
    </>
  );
}

function Links() {
  const [type, setType] = useState(RELATION_TYPES[0]!);
  const [find, setFind] = useState('');
  const file = relationFile(type);
  const { data } = useLoaded(file, () => loadAssetJson<RelationFile>(`${file}.json`));
  const rows = (data?.edges ?? []).filter((e) => !find || `${e.sourceLabel} ${e.targetLabel}`.toLowerCase().includes(find.toLowerCase()));
  return (
    <>
      <label className="cx-chooser">Kind of link
        <select className="cx-select" value={type} onChange={(e) => setType(e.target.value)}>{RELATION_TYPES.map((t) => <option key={t} value={t}>{relationName(t)}</option>)}</select>
      </label>
      <div className="cx-pair both">
        <AssetImage key={type} path={`${file}.svg`} alt={`${relationName(type)}: which kinds of entries are joined, with counts`} className="cx-plate" />
        <div className="cx-atlas">
          <p>{relationMeaning(type)}</p>
          <input type="search" className="cx-input" placeholder="Find a name in this list" aria-label="Find a name in this list" value={find} onChange={(e) => setFind(e.target.value)} />
          <div className="cx-scroll-box" tabIndex={0} role="region" aria-label={`${relationName(type)}: all links`}>
            <table className="cx-table cx-table-wrap">
              <thead><tr><th>From</th><th>{relationVerb(type, 'out')}</th></tr></thead>
              <tbody>{rows.slice(0, 400).map((e) => <tr key={e.id}><td><Link to={resolveEntityRoute(e.sourceId).knowledgePath}>{e.sourceLabel}</Link></td><td><Link to={resolveEntityRoute(e.targetId).knowledgePath}>{e.targetLabel}</Link></td></tr>)}</tbody>
            </table>
          </div>
          <p className="cx-note">{rows.length > 400 ? `Showing 400 of ${rows.length} links. Type a name to narrow the list.` : `${rows.length} links`}</p>
          <a className="cx-btn cx-btn-sm" style={{ alignSelf: 'start' }} href={assetUrl(`${file}.json`)} download>These links as JSON</a>
        </div>
      </div>
    </>
  );
}

function Legend() {
  return (
    <>
      <h3>Kinds of entries</h3>
      <ul className="cx-legend-grid">{CATEGORY_TYPES.map((c) => <li key={c}><AssetImage path={nodeIcon(c)} alt="" />{categoryName(c)}</li>)}</ul>
      <h3>Kinds of links</h3>
      <ul className="cx-legend-list">{RELATION_TYPES.map((t) => <li key={t}><AssetImage path={relationIcon(t)} alt={relationName(t)} /><span>{relationMeaning(t)}</span></li>)}</ul>
      <h3>Take the graph with you</h3>
      <div className="cx-library-groups">{FILES.map(([f, n, use]) => <a key={f} className="cx-btn cx-btn-sm" href={assetUrl(`exports/kg-and-bib/${f}`)} download>{n} <span className="cx-note">{use}</span></a>)}</div>
    </>
  );
}

/** Two short lines for a label in the picture. */
function twoLines(label: string): string[] {
  const out = [''];
  for (const w of label.split(' ')) { const t = `${out[out.length - 1]} ${w}`.trim(); if (t.length <= 18 || !out[out.length - 1]) out[out.length - 1] = t; else if (out.length < 2) out.push(w); else { out[1] += '…'; break; } }
  return out;
}

interface Edge { dir: 'out' | 'in'; rel: string; id: string; label: string; category: string }

function neighbours(kg: KnowledgeGraph, id: string, rel: string): Edge[] {
  const ni = kg.indexOf.get(id);
  if (ni === undefined) return [];
  const list = (idx: number[] | undefined, dir: 'out' | 'in') => (idx ?? []).map((ei) => {
    const e = kg.raw.edges[ei]!, n = kg.raw.nodes[dir === 'out' ? e[1] : e[0]]!;
    return { dir, rel: kg.raw.relTypes[e[2]]!, id: n[0], label: n[1], category: kg.raw.categories[n[2]]! };
  });
  return [...list(kg.out[ni], 'out'), ...list(kg.inc[ni], 'in')].filter((e) => rel === 'ALL' || e.rel === rel);
}

export function GraphSection({ entityId }: { entityId: string | undefined }) {
  const [kg, setKg] = useState<KnowledgeGraph | null>(null);
  const [tab, setTab] = useState<Tab>('explore');
  const [picked, setPicked] = useState<{ route: string | undefined; id: string } | null>(null);
  const [text, setText] = useState('');
  const [rel, setRel] = useState('ALL');
  useEffect(() => { loadKnowledgeGraph().then(setKg).catch(() => {}); }, []);
  const focus = picked && picked.route === entityId ? picked.id : entityId ?? 'ANAT-HIPPOCAMPUS';
  const go = (id: string) => { setPicked({ route: entityId, id }); setText(''); };
  const edges = useMemo(() => (kg ? neighbours(kg, focus, rel) : []), [kg, focus, rel]);
  const node = kg?.raw.nodes[kg.indexOf.get(focus) ?? -1];
  const matches = useMemo(() => {
    const q = text.trim().toLowerCase();
    return !kg || q.length < 2 ? [] : kg.raw.nodes.filter((n) => n[1].toLowerCase().includes(q) || n[0].toLowerCase().includes(q)).slice(0, 8);
  }, [kg, text]);
  const linked = edges.filter((e, i) => edges.findIndex((o) => o.id === e.id) === i), shown = linked.slice(0, 14);

  return (
    <section className="cx-card cx-atlas" aria-labelledby="kg-title">
      <h1 id="kg-title" style={{ margin: 0, fontSize: 20 }}>Knowledge graph: how {kg?.raw.nodes.length ?? 774} entries belong together</h1>
      <ViewTabs<Tab> label="Graph views" tabs={[['explore', 'Explore'], ['hubs', 'Best-connected entries'], ['links', 'Kinds of links'], ['legend', 'Symbols and downloads']]} value={tab} onChange={setTab} />
      {tab === 'hubs' && <Hubs onExplore={(id) => { go(id); setTab('explore'); }} />}
      {tab === 'links' && <Links />}
      {tab === 'legend' && <Legend />}
      {tab === 'explore' && (
        <>
          <div className="cx-library-groups">
            <input type="search" className="cx-input" placeholder="Start from another entry…" aria-label="Start from another entry" value={text} onChange={(e) => setText(e.target.value)} style={{ minWidth: 220 }} />
            <select className="cx-select" value={rel} onChange={(e) => setRel(e.target.value)} aria-label="Show only one kind of link">
              <option value="ALL">All kinds of links</option>
              {RELATION_TYPES.map((t) => <option key={t} value={t}>{relationName(t)}</option>)}
            </select>
          </div>
          {matches.length > 0 && <div className="cx-library-groups" role="group" aria-label="Matching entries">{matches.map((n) => <button key={n[0]} type="button" className="cx-btn cx-btn-sm" onClick={() => go(n[0])}>{n[1]}</button>)}</div>}
          <div className="cx-grid-2">
            <svg viewBox="0 0 640 480" className="cx-kg-map" role="img" aria-label={`${node?.[1] ?? focus} and ${shown.length} linked entries. The list beside it has the same links.`}>
              {shown.map((e, i) => {
                const a = (i / Math.max(1, shown.length)) * Math.PI * 2 - Math.PI / 2, far = i % 2 === 1 && shown.length > 8;
                const x = 320 + Math.cos(a) * (far ? 250 : 165), y = 232 + Math.sin(a) * (far ? 188 : 122);
                const words = twoLines(e.label);
                return (
                  <g key={`${e.dir}${e.rel}${e.id}`} style={{ cursor: 'pointer' }} onClick={() => go(e.id)}>
                    <title>{`${relationVerb(e.rel, e.dir)}: ${e.label}`}</title>
                    <line x1={320} y1={232} x2={x} y2={y} stroke="var(--border-strong)" strokeWidth={1.4} />
                    <image href={assetUrl(nodeIcon(e.category))} x={x - 15} y={y - 15} width={30} height={30} />
                    <text x={x} y={y + 28} textAnchor="middle" fill="var(--text-secondary)" fontSize={11}>{words.map((w, j) => <tspan key={j} x={x} dy={j ? 13 : 0}>{w}</tspan>)}</text>
                  </g>
                );
              })}
              {node && <image href={assetUrl(nodeIcon(kg!.raw.categories[node[2]]!))} x={292} y={204} width={56} height={56} />}
            </svg>
            <div className="cx-atlas">
              <div>
                <strong>{node?.[1] ?? focus}</strong>
                <div className="cx-note">{node ? `${categoryName(kg!.raw.categories[node[2]]!)}, ${edges.length} links` : kg ? 'This entry has no links in the graph.' : 'Loading…'}</div>
              </div>
              <div className="cx-scroll-box" style={{ maxHeight: 360 }} tabIndex={0} role="region" aria-label="Links of this entry">
                <table className="cx-table cx-table-wrap">
                  <thead><tr><th>Link</th><th>Entry</th><th><span className="sr-only">Page</span></th></tr></thead>
                  <tbody>
                    {edges.map((e) => (
                      <tr key={`${e.dir}${e.rel}${e.id}`}>
                        <td>{relationVerb(e.rel, e.dir)}</td>
                        <td><button type="button" className="cx-link" onClick={() => go(e.id)}>{e.label}</button></td>
                        <td><Link to={resolveEntityRoute(e.id).knowledgePath} aria-label={`Page of ${e.label}`}>Page</Link></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="cx-note">Click an entry to continue from there. {linked.length > shown.length ? `The picture shows the first ${shown.length} entries; the list has all links.` : ''}</p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
