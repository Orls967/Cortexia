import { lazy, Suspense, useState } from 'react';
import { AssetImage } from '../../components/media/AssetImage';
import { ProvenanceBadge } from '../../components/ui/ProvenanceBadge';
import { ViewTabs } from '../../components/ui/ViewTabs';
import type { SystemEntity } from '../../data/types';

const ModelViewer = lazy(() => import('../../components/media/three/ModelViewer').then((m) => ({ default: m.ModelViewer })));
const TABS = [['path', 'Pathway'], ['3d', 'Pathway in 3D'], ['ring', 'How its parts are linked']] as const;

/** Pathway picture, 3D pathway and ring diagram of one system. */
export function SystemAtlas({ system }: { system: SystemEntity }) {
  const [tab, setTab] = useState<(typeof TABS)[number][0]>('path');
  const slug = system.id.toLowerCase();
  return (
    <section className="cx-card cx-atlas" aria-labelledby="system-atlas-title">
      <div className="cx-card-title"><h2 id="system-atlas-title">Pathway of the system</h2><ProvenanceBadge status="SYNTHETIC_ILLUSTRATIVE" /></div>
      <ViewTabs label="View of the system" tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'path' && <AssetImage key={slug} path={`illustrations/systems/${slug}.svg`} alt={`Pathway: ${system.canonicalName}. ${system.systemSummary}`} className="cx-plate" />}
      {tab === '3d' && <Suspense fallback={<div className="cx-banner">Loading 3D viewer…</div>}><ModelViewer key={slug} path={`models/studio-a/systems-3d/${slug}.glb`} title={system.canonicalName} height={440} /></Suspense>}
      {tab === 'ring' && <AssetImage key={slug} path={`connectograms/systems/${slug}-chord.svg`} alt={`Ring diagram: regions, circuits, mechanisms and models of the ${system.canonicalName}`} className="cx-plate" />}
    </section>
  );
}
