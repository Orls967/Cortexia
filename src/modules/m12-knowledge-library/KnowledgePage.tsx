import { useEffect, useMemo, useState } from 'react';
import { equationSection, withoutShown } from '../../components/uces/explain';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AssetImage } from '../../components/media/AssetImage';
import { EntityMedia } from '../../components/media/EntityMedia';
import { VisualLibrary } from '../../components/media/VisualLibrary';
import { EntityRef } from '../../components/ui/EntityRef';
import { MathFormula } from '../../components/ui/MathFormula';
import { ProvenanceBadge } from '../../components/ui/ProvenanceBadge';
import { loadExplanation, loadIndex, loadRegistryMap, type EntityIndex } from '../../data/registry';
import { resolveEntityRoute, searchEntities } from '../../data/routeResolver';
import type { EquationEntity, ExplanationRecord, ParameterEntity, ReferenceEntity } from '../../data/types';
import { useSelectionStore } from '../../stores/selectionStore';
import { DatasetSection } from './DatasetSection';
import { EquationSection } from './EquationSection';
import { GlossarySection } from './GlossarySection';
import { GraphSection } from './GraphSection';
import { ReferenceSection } from './ReferenceSection';
import { ValidationSection } from './ValidationSection';

const SECTIONS = [
  ['browse', '/knowledge', 'Encyclopedia'], ['graph', '/knowledge/graph', 'Knowledge graph'], ['equations', '/knowledge/equations', 'Equations'], ['datasets', '/knowledge/datasets', 'Datasets'],
  ['validation', '/knowledge/validation', 'Validation'], ['references', '/knowledge/references', 'References'], ['glossary', '/knowledge/glossary', 'Glossary'],
] as const;

export function KnowledgePage({ section = 'browse' }: { section?: 'browse' | 'entity' | 'graph' | 'equations' | 'datasets' | 'validation' | 'references' | 'glossary' }) {
  const params = useParams();
  const entityId = params.entityId ?? params.equationId ?? params.datasetId;

  const [index, setIndex] = useState<EntityIndex | null>(null);
  const [paramMap, setParamMap] = useState<Map<string, ParameterEntity> | null>(null);
  const [refMap, setRefMap] = useState<Map<string, ReferenceEntity> | null>(null);
  const [eqMap, setEqMap] = useState<Map<string, EquationEntity> | null>(null);
  const [record, setRecord] = useState<ExplanationRecord | null>(null);

  // The search is part of the address, so a result list can be shared as a link.
  const [search, setSearch] = useSearchParams();
  const query = search.get('q') ?? '', prefixFilter = search.get('kind') ?? 'ALL';
  const setFilter = (key: 'q' | 'kind', value: string) => setSearch((p) => { const n = new URLSearchParams(p); if (value && value !== 'ALL') n.set(key, value); else n.delete(key); return n; }, { replace: true });

  const selectEntity = useSelectionStore((s) => s.selectEntity);

  useEffect(() => {
    loadIndex().then(setIndex).catch(() => {});
    loadRegistryMap('parameters').then(setParamMap).catch(() => {});
    loadRegistryMap('references').then(setRefMap).catch(() => {});
    loadRegistryMap('equations').then(setEqMap).catch(() => {});
  }, []);

  useEffect(() => {
    if (section === 'entity' && entityId) {
      loadExplanation(entityId).then(setRecord).catch(() => setRecord(null));
    }
  }, [section, entityId]);

  const browseResults = useMemo(() => {
    if (!index) return [];
    const list = query ? searchEntities(index, query, 400) : index.list;
    return prefixFilter === 'ALL' ? list : list.filter((e) => e.id.startsWith(prefixFilter));
  }, [index, query, prefixFilter]);

  const tabs = (
    <nav className="cx-library-groups" aria-label="Knowledge library">
      {SECTIONS.map(([id, path, name]) => <Link key={id} to={path} className={`cx-btn${section === id ? ' cx-btn-primary' : ''}`} {...(section === id ? { 'aria-current': 'page' as const } : {})}>{name}</Link>)}
    </nav>
  );

  // TIER C: DEDICATED ENTITY PAGE (/knowledge/:entityId)
  if (section === 'entity' && entityId) {
    const idxEntry = index?.byId.get(entityId);
    const routes = resolveEntityRoute(entityId, record?.associatedModels);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 960 }}>
        {tabs}
        {record ? (
          <article className="cx-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                  <span className="cx-badge tabular">{record.id}</span>
                  <span className="cx-badge tabular">{record.primaryScale}</span>
                  <span className="cx-badge">{record.entityType}</span>
                  <ProvenanceBadge status={record.epistemicStatus} />
                </div>
                <h1 style={{ margin: 0, fontSize: 22 }}>{record.canonicalName}</h1>
                {record.aliases.length > 0 && (
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                    Also known as: {record.aliases.join(', ')}
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {routes.explorePath && <Link to={routes.explorePath} className="cx-btn">Open in 3D Explore</Link>}
                {routes.labPath && <Link to={routes.labPath} className="cx-btn cx-btn-primary">Launch Simulator</Link>}
                <Link to={`/knowledge/graph/${encodeURIComponent(record.id)}`} className="cx-btn">Open in KG</Link>
              </div>
            </div>

            <div className="cx-banner cx-banner-cyan">{record.shortDefinition}</div>

            <EntityMedia key={record.id} id={record.id} title="Pictures, 3D and files" />

            {(() => {
              // Each registry statement is shown once, even when several fields repeat it.
              const shown = new Set<string>();
              withoutShown(record.shortDefinition, shown);
              const overview = [withoutShown(record.overview, shown), withoutShown(record.biologicalContext, shown), withoutShown(record.anatomicalContext, shown)].filter(Boolean);
              const mechanism = [withoutShown(record.detailedMechanism, shown), withoutShown(record.functionalSignificance, shown)].filter(Boolean);
              return (
                <>
                  {overview.length > 0 && (
                    <section>
                      <h2 style={{ fontSize: 15, margin: '0 0 6px' }}>Scientific Overview & Context</h2>
                      {overview.map((t, i) => <p key={i} style={{ margin: '0 0 8px', color: i === 0 ? undefined : 'var(--text-secondary)' }}>{t}</p>)}
                    </section>
                  )}
                  {mechanism.length > 0 && (
                    <section>
                      <h2 style={{ fontSize: 15, margin: '0 0 6px' }}>Biological Mechanism & Functional Significance</h2>
                      {mechanism.map((t, i) => <p key={i} style={{ margin: '0 0 8px', color: i === 0 ? undefined : 'var(--text-secondary)' }}>{t}</p>)}
                    </section>
                  )}
                </>
              );
            })()}

            {record.equations && record.equations.length > 0 && (
              <section>
                <h2 style={{ fontSize: 15, margin: '0 0 6px' }}>{equationSection(record.entityType).title}</h2>
                {equationSection(record.entityType).note && <p style={{ margin: '0 0 8px', fontSize: 12, color: 'var(--text-secondary)' }}>{equationSection(record.entityType).note}</p>}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {record.equations.map((eqId) => {
                    const eq = eqMap?.get(eqId);
                    return (
                      <div key={eqId} className="cx-card" style={{ background: 'var(--bg-surface-deep)', padding: 10 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong>{eq?.name ?? eqId}</strong>
                          <Link to={`/knowledge/equations/${encodeURIComponent(eqId)}`} className="cx-badge">{eqId}</Link>
                        </div>
                        {eq?.latex && <MathFormula latex={eq.latex} display />}
                        {eq?.description && <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--text-secondary)' }}>{eq.description}</p>}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {record.parameters && record.parameters.length > 0 && (
              <section>
                <h2 style={{ fontSize: 15, margin: '0 0 6px' }}>Parameters & Physical Units</h2>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-strong)', color: 'var(--text-secondary)' }}>
                      <th style={{ padding: 6 }}>ID</th>
                      <th style={{ padding: 6 }}>Parameter</th>
                      <th style={{ padding: 6 }}>Default</th>
                      <th style={{ padding: 6 }}>Range</th>
                      <th style={{ padding: 6 }}>Biological Meaning</th>
                    </tr>
                  </thead>
                  <tbody>
                    {record.parameters.map((pid) => {
                      const pr = paramMap?.get(pid);
                      return (
                        <tr key={pid} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                          <td className="tabular" style={{ padding: 6 }}><EntityRef id={pid} /></td>
                          <td style={{ padding: 6 }}>{pr?.name ?? pid}</td>
                          <td className="tabular" style={{ padding: 6 }}>{pr ? `${pr.defaultValue} ${pr.unit}` : '—'}</td>
                          <td className="tabular" style={{ padding: 6 }}>{pr ? `[${pr.minValue}, ${pr.maxValue}]` : '—'}</td>
                          <td style={{ padding: 6, color: 'var(--text-secondary)' }}>{pr?.biologicalMeaning ?? '—'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                </div>
              </section>
            )}

            <section>
              <h2 style={{ fontSize: 15, margin: '0 0 6px' }}>Knowledge Graph Relationships ({record.relationships.length})</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {record.relationships.map((r, i) => (
                  <Link key={`${r.targetId}-${i}`} to={resolveEntityRoute(r.targetId).knowledgePath} className="cx-entity-chip">
                    <span>{r.relationType}:</span>
                    <strong>{index?.byId.get(r.targetId)?.name ?? r.targetId}</strong>
                  </Link>
                ))}
              </div>
            </section>

            <section className="cx-banner cx-banner-amber">
              <strong>Assumptions & Limitations ({record.abstractionLevel}):</strong>
              <ul style={{ margin: '4px 0 0 16px', padding: 0, fontSize: 12 }}>
                {record.assumptions.map((a, i) => <li key={`a-${i}`}>{a}</li>)}
                {record.limitations.map((l, i) => <li key={`l-${i}`}>{l}</li>)}
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: 15, margin: '0 0 6px' }}>Scientific References</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {record.references.map((rid) => {
                  const ref = refMap?.get(rid);
                  return (
                    <div key={rid} className="cx-card" style={{ background: 'var(--bg-surface-sub)', padding: 9, fontSize: 12 }}>
                      <strong className="tabular">{rid}</strong> — {ref ? `${ref.authors} (${ref.year}). ${ref.title}. ${ref.venue}.` : 'Registry reference'}
                      {ref?.doi && (
                        <> · <a href={`https://doi.org/${ref.doi}`} target="_blank" rel="noreferrer">https://doi.org/{ref.doi}</a></>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </article>
        ) : (
          <div className="cx-card">
            <h1 style={{ margin: '0 0 6px', fontSize: 20 }}>{idxEntry?.name ?? entityId}</h1>
            <div className="cx-badge tabular" style={{ marginBottom: 8 }}>{entityId}</div>
            <p>{idxEntry?.shortDefinition ?? 'Detailed encyclopedia record not present for this auxiliary ID; see Inspector or Knowledge Graph.'}</p>
            <button type="button" className="cx-btn cx-btn-primary" onClick={() => selectEntity(entityId)}>
              Show details beside the page
            </button>
            <div style={{ marginTop: 14 }}><EntityMedia key={entityId} id={entityId} title="Pictures, 3D and files" /></div>
          </div>
        )}
      </div>
    );
  }

  if (section !== 'browse' && section !== 'entity') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {tabs}
        {section === 'graph' && <GraphSection entityId={entityId} />}
        {section === 'equations' && <EquationSection equationId={entityId} />}
        {section === 'datasets' && <DatasetSection datasetId={entityId} />}
        {section === 'validation' && <ValidationSection />}
        {section === 'references' && <ReferenceSection />}
        {section === 'glossary' && <GlossarySection />}
      </div>
    );
  }

  // DEFAULT BROWSE / ENCYCLOPEDIA (/knowledge)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {tabs}
      <div>
        <span className="cx-badge tabular" style={{ color: 'var(--accent-ice-blue)' }}>MOD-12 · SCIENTIFIC KNOWLEDGE & RESEARCH LIBRARY</span>
        <h1 style={{ margin: '4px 0 6px', fontSize: 20 }}>Searchable Neuroscience Encyclopedia ({index?.list.length ?? 0} Indexed Entities)</h1>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input
          type="search"
          className="cx-input"
          placeholder="Search any anatomical region, cell, channel, equation, model, or reference…"
          value={query}
          aria-label="Search the encyclopedia"
          onChange={(e) => setFilter('q', e.target.value)}
          style={{ flex: 1, minWidth: 220 }}
        />
        <select className="cx-select" value={prefixFilter} onChange={(e) => setFilter('kind', e.target.value)} aria-label="Filter entity prefix">
          <option value="ALL">All Categories</option>
          <option value="ANAT-">Anatomy</option>
          <option value="CELL-">Cells</option>
          <option value="MOL-">Molecular</option>
          <option value="MECH-">Mechanisms</option>
          <option value="CIRC-">Circuits</option>
          <option value="SYS-">Systems</option>
          <option value="COG-">Cognition</option>
          <option value="MODEL-">Models</option>
          <option value="EQ-">Equations</option>
          <option value="ANALYTIC-">Analytics</option>
          <option value="DSET-">Datasets</option>
          <option value="REF-">References</option>
          <option value="ASSET-">3D scenes</option>
          <option value="EXP-">Experiments</option>
          <option value="VAL-">Validation cases</option>
        </select>
      </div>

      <div className="cx-grid-auto">
        {browseResults.slice(0, 80).map((item) => (
          <div key={item.id} className="cx-card" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
              <span className="cx-badge tabular" style={{ fontSize: 10 }}>{item.id}</span>
              <span className="cx-badge tabular" style={{ fontSize: 10 }}>{item.scale}</span>
            </div>
            <Link to={resolveEntityRoute(item.id).knowledgePath} style={{ fontWeight: 600, fontSize: 14 }}>
              {item.name}
            </Link>
            {item.id.startsWith('ASSET-') && <AssetImage path={`previews/assets-3d/${item.id.toLowerCase()}.svg`} alt={`Preview of the 3D scene: ${item.name}`} className="cx-plate" />}
            <p style={{ margin: 0, fontSize: 12, color: 'var(--text-secondary)' }}>{item.shortDefinition}</p>
            <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
              <button type="button" className="cx-btn" style={{ fontSize: 11, padding: '3px 8px' }} onClick={() => selectEntity(item.id)}>
                Inspect
              </button>
              <Link to={resolveEntityRoute(item.id).knowledgePath} className="cx-btn cx-btn-primary" style={{ fontSize: 11, padding: '3px 8px' }}>
                Full Page
              </Link>
            </div>
          </div>
        ))}
      </div>
      {browseResults.length > 80 && <p className="cx-note">Showing 80 of {browseResults.length} entries. Type a word to narrow the list.</p>}
      {index && browseResults.length === 0 && <div className="cx-banner">No entry matches “{query}”.</div>}

      <VisualLibrary page="knowledge" title="All pictures and files of the library" intro="Cards, graphs, exports and posters from every part of the library, for download." />
    </div>
  );
}
