import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { ScenePoster } from '../../components/media/ScenePoster';
import { Link, useParams } from 'react-router-dom';
import { HeatmapCanvas } from '../../components/charts/HeatmapCanvas';
import { EntityRef } from '../../components/ui/EntityRef';
import { ProvenanceBadge } from '../../components/ui/ProvenanceBadge';
import { loadRegistry } from '../../data/registry';
import type { CircuitEntity } from '../../data/types';
import { smallWorldness, summarizeGraph } from '../../kernels/analytics/graph';
import { AssetImage } from '../../components/media/AssetImage';
import { useLoaded } from '../../components/media/useLoaded';
import { VisualLibrary } from '../../components/media/VisualLibrary';
import { CircuitAtlas } from './CircuitAtlas';
import { loadMatrix, MATRICES } from './matrices';
import { useSelectionStore } from '../../stores/selectionStore';

const StudioDNetwork = lazy(() => import('../../studios/StudioDNetwork').then((m) => ({ default: m.StudioDNetwork })));

export function ConnectomicsPage() {
  const { entityId } = useParams();
  const [circuits, setCircuits] = useState<CircuitEntity[]>([]);
  const [layer, setLayer] = useState('dk68');
  const { data: matrix, error } = useLoaded(layer, () => loadMatrix(MATRICES.find((m) => m.id === layer)!));
  const info = MATRICES.find((m) => m.id === layer)!;
  const selectEntity = useSelectionStore((s) => s.selectEntity);

  useEffect(() => {
    loadRegistry('circuits').then(setCircuits).catch(() => {});
  }, []);

  useEffect(() => {
    if (entityId) selectEntity(entityId, { openInspector: true, scale: 'L5' });
  }, [entityId, selectEntity]);

  const activeGraph = matrix?.graph ?? null;
  const metrics = useMemo(() => {
    if (!activeGraph) return null;
    return { ...summarizeGraph(activeGraph.weights, activeGraph.n, 1), sigma: smallWorldness(activeGraph.weights, activeGraph.n, 1, 8).sigma };
  }, [activeGraph]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <div>
          <span className="cx-badge tabular" style={{ color: 'var(--accent-ice-blue)' }}>MOD-06 · NEURAL CIRCUITS & CONNECTOMICS</span>
          <h1 style={{ margin: '4px 0 2px', fontSize: 20 }}>Microcircuits, Structural/Functional Graphs & Connectome Topology</h1>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          <ProvenanceBadge status="SYNTHETIC_TOPOLOGY" text="Synthetic Topology (Distinguished from Empirical SC)" />
          <Link to="/lab/MODEL-028" className="cx-btn cx-btn-primary">Open MODEL-028 Lab</Link>
        </div>
      </div>

      <div className="cx-banner cx-banner-amber">
        <strong>Provenance Distinction:</strong> In-browser 3D graphs and matrices below are <strong>synthetic simulation topologies</strong> (<code>SYNTHETIC_TOPOLOGY</code>); empirical human tractography or individual fMRI/EEG functional connectivity is never fabricated.
      </div>

      {/* Graph Topology Layer Selector */}
      <section className="cx-card cx-atlas" aria-labelledby="matrix-title">
        <div className="cx-studio-selects">
          <label id="matrix-title">Network
            <select className="cx-select" value={layer} onChange={(e) => setLayer(e.target.value)}>
              {[...new Set(MATRICES.map((m) => m.group))].map((g) => <optgroup key={g} label={g}>{MATRICES.filter((m) => m.group === g).map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</optgroup>)}
            </select>
          </label>
        </div>
        <p className="cx-note" aria-live="polite" style={{ margin: 0 }}>{info.say}{matrix?.thinned ? ' The 3D view and the numbers below use the strongest 25 % of the pairs.' : ''}{info.links === 'sc' ? ' The 3D view and the numbers below show the connectome itself.' : ''}</p>
        <details className="cx-details">
          <summary>Compare 16 matrices</summary>
          <div className="cx-mx-grid">
            {MATRICES.filter((m) => m.path?.startsWith('samples/connectome-benchmarks/')).map((m) => (
              <button key={m.id} type="button" aria-pressed={m.id === layer} className="cx-mx" onClick={() => setLayer(m.id)}>
                <AssetImage path={`previews/connectome-benchmarks/mat-${m.id}.png`} alt="" /><span>{m.name}</span>
              </button>
            ))}
          </div>
        </details>
      </section>

      {error && <div className="cx-banner cx-banner-rose">{error}</div>}
      {/* Graph Metrics Row */}
      <div className="cx-kpi-grid">
        {metrics && [
          ['Nodes / Edges', `${metrics.nodes} / ${metrics.edges}`],
          ['Density', metrics.density.toFixed(3)],
          ['Mean Clustering C', metrics.clustering.toFixed(3)],
          ['Path Length L', metrics.pathLength.toFixed(3)],
          ['Global Efficiency', metrics.globalEfficiency.toFixed(3)],
          ['Modularity Q (Louvain)', `${metrics.modularity.toFixed(3)} (${metrics.communities} mod)`],
          ['Small-World σ', Number.isFinite(metrics.sigma) ? metrics.sigma.toFixed(2) : '—'],
        ].map(([k, v]) => (
          <div key={String(k)} className="cx-card" style={{ padding: 10 }}>
            <div className="tabular" style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent-ice-blue)' }}>{v}</div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{k}</div>
          </div>
        ))}
      </div>

      <div className="cx-grid-2">
        <Suspense fallback={<ScenePoster id="ASSET-NET-CONNECTOME-68" />}>
          <StudioDNetwork mode="connectome68" externalGraph={layer === 'dk68' ? null : activeGraph} height={380} dashed={info.dashed ?? false} />
        </Suspense>
        {matrix && (
          <HeatmapCanvas
            title={`${matrix.info.name} (${matrix.n}×${matrix.n})`}
            rows={matrix.n}
            cols={matrix.n}
            data={matrix.full}
            xLabel={info.group === 'Influence' || layer === 'syn' || layer === 'ec' ? 'Receives' : 'Node'}
            yLabel={info.group === 'Influence' || layer === 'syn' || layer === 'ec' ? 'Sends' : 'Node'}
            {...(matrix.labels ? { rowLabels: matrix.labels, colLabels: matrix.labels } : {})}
            height={380}
          />
        )}
      </div>

      <CircuitAtlas circuits={circuits} start={entityId} />

      {/* Circuits & Pathways Registry */}
      <div className="cx-card">
        <div className="cx-card-title">Canonical Neural Circuits & Pathways ({circuits.length})</div>
        <div className="cx-grid-auto">
          {circuits.map((c) => (
            <div key={c.id} className="cx-card" style={{ background: 'var(--bg-surface-sub)', padding: 10, display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                <EntityRef id={c.id} label={c.canonicalName} />
              </div>
              <ProvenanceBadge status={c.connectivityProvenance} />
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{c.functionalSummary}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {c.orderedNodeIds.slice(0, 6).map((nid) => <EntityRef key={nid} id={nid} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
      <VisualLibrary page="circuits" title="Circuit library" intro="Every diagram, matrix, map and 3D model of this module." />
    </div>
  );
}
