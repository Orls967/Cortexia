import { lazy, Suspense, useEffect, useState } from 'react';
import { GUIDED_PATH, stepIndex } from '../../data/learningPath';
import { LEARN_TOPICS } from '../../data/learnTopics';
import { Link, NavLink, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { SCALES, SCALE_INFO } from '../../data/types';
import { resolveEntityRoute } from '../../data/routeResolver';
import { useJobStatusStore } from '../../stores/jobStatusStore';
import { assetUrl } from '../../data/assets';
import { playEvent } from '../../data/sound';
import { useSelectionStore } from '../../stores/selectionStore';
import { useUiStore } from '../../stores/uiStore';
import { AssetIcon } from '../media/AssetIcon';
import { UCESInspectorDrawer } from '../uces/UCESInspectorDrawer';
import { UCESTooltipPortal } from '../uces/UCESTooltipPortal';
import { ErrorBoundary } from '../ui/ErrorBoundary';
import { CommandSearchModal } from './CommandSearchModal';
import { PreferencesMenu } from './PreferencesMenu';

const HelpDialog = lazy(() => import('./HelpDialog'));
const TourOverlay = lazy(() => import('./TourOverlay'));

const ENVIRONMENTS = [
  { key: 'explore', label: 'Explore', to: '/explore/observatory', icon: 'env-explore' },
  { key: 'lab', label: 'Laboratory', to: '/lab', icon: 'env-lab' },
  { key: 'analytics', label: 'Analytics', to: '/analytics/signals', icon: 'env-analytics' },
  { key: 'knowledge', label: 'Knowledge', to: '/knowledge', icon: 'env-knowledge' },
  { key: 'research', label: 'Research', to: '/research', icon: 'env-research' },
  { key: 'learn', label: 'Learn', to: '/learn', icon: 'env-learn' },
] as const;

const MODULE_ICON: Record<string, string> = { 'MOD-01': 'mod-01-observatory', 'MOD-02': 'mod-02-anatomy', 'MOD-03': 'mod-03-cellular', 'MOD-04': 'mod-04-molecular', 'MOD-05': 'mod-05-synaptic', 'MOD-06': 'mod-06-connectomics', 'MOD-07': 'mod-07-physiology', 'MOD-08': 'mod-08-lab', 'MOD-09': 'mod-09-systems', 'MOD-10': 'mod-10-cognitive', 'MOD-11': 'mod-11-analytics', 'MOD-12': 'mod-12-knowledge' };

const SUB_RAILS: Record<string, { label: string; to: string; tag: string }[]> = {
  explore: [
    { label: 'Observatory', to: '/explore/observatory', tag: 'MOD-01' },
    { label: 'Neuroanatomy (Studio A)', to: '/explore/anatomy', tag: 'MOD-02' },
    { label: 'Cellular (Studio B)', to: '/explore/cellular', tag: 'MOD-03' },
    { label: 'Molecular (Studio C)', to: '/explore/molecular', tag: 'MOD-04' },
    { label: 'Synaptic & Plasticity', to: '/explore/synapses', tag: 'MOD-05' },
    { label: 'Circuits & Connectomics', to: '/explore/circuits', tag: 'MOD-06' },
    { label: 'Neurophysiology', to: '/explore/physiology', tag: 'MOD-07' },
    { label: 'Systems Neuroscience', to: '/explore/systems', tag: 'MOD-09' },
    { label: 'Cognitive Neuroscience', to: '/explore/cognition', tag: 'MOD-10' },
  ],
  lab: [
    { label: '1 · Simulate a model', to: '/lab/MODEL-001', tag: 'MOD-08' },
    { label: '2 · Chain models (Digital Twin)', to: '/lab/digital-twin/EXP-040', tag: 'TWIN' },
    { label: '   Exp A: Excitability → rhythm', to: '/lab/digital-twin/EXP-040', tag: 'EXP-040' },
    { label: '   Exp B: STDP → recall', to: '/lab/digital-twin/EXP-041', tag: 'EXP-041' },
    { label: '   Exp C: Connectome phase-locking', to: '/lab/digital-twin/EXP-042', tag: 'EXP-042' },
  ],
  analytics: [
    { label: 'EEG & Signal Lab', to: '/analytics/signals', tag: 'MOD-11' },
    { label: 'Spike Train Suite', to: '/analytics/spikes', tag: 'SPIKE' },
    { label: 'Network & Graph Suite', to: '/analytics/networks', tag: 'GRAPH' },
    { label: 'Statistics & Inference', to: '/analytics/stats', tag: 'STATS' },
    { label: 'Open Your Own Data', to: '/analytics/import', tag: 'CSV' },
  ],
  knowledge: [
    { label: 'Library Home', to: '/knowledge', tag: 'MOD-12' },
    { label: 'Knowledge Graph', to: '/knowledge/graph', tag: 'KG' },
    { label: 'Equations & Units', to: '/knowledge/equations', tag: 'EQ-*' },
    { label: 'Dataset Catalog', to: '/knowledge/datasets', tag: 'DSET-*' },
    { label: 'Validation Reports', to: '/knowledge/validation', tag: 'VAL-*' },
    { label: 'Scientific References', to: '/knowledge/references', tag: 'REF-*' },
    { label: 'Glossary', to: '/knowledge/glossary', tag: 'A–Z' },
  ],
  research: [
    { label: 'Runs & Comparisons', to: '/research', tag: 'RUN-*' },
    { label: 'Research Notebooks', to: '/research/notebook', tag: 'NB' },
    { label: 'Ready-made Examples', to: '/research/examples', tag: 'EXP' },
    { label: 'Report, Slides, Poster', to: '/research/publish', tag: 'PUB' },
  ],
  about: [
    { label: 'Overview', to: '/about', tag: 'START' },
    { label: 'How it works', to: '/about/design', tag: 'DESIGN' },
    { label: 'Checks', to: '/about/checks', tag: 'QA' },
    { label: 'Files', to: '/about/files', tag: 'FILES' },
  ],
  learn: [
    { label: 'All topics', to: '/learn', tag: 'START' },
    ...LEARN_TOPICS.map((t) => ({ label: t.title, to: `/learn/${t.id}`, tag: t.id.startsWith('mod') ? t.id.toUpperCase() : `EXP-${t.id.slice(-3)}` })),
  ],
};

function currentEnv(pathname: string): keyof typeof SUB_RAILS {
  if (pathname.startsWith('/lab')) return 'lab';
  if (pathname.startsWith('/analytics')) return 'analytics';
  if (pathname.startsWith('/knowledge')) return 'knowledge';
  if (pathname.startsWith('/research')) return 'research';
  if (pathname.startsWith('/learn')) return 'learn';
  if (pathname.startsWith('/about')) return 'about';
  return 'explore';
}

function NextStep({ pathname }: { pathname: string }) {
  const i = stepIndex(pathname);
  const next = i >= 0 ? GUIDED_PATH[i + 1] : undefined;
  const prev = i > 0 ? GUIDED_PATH[i - 1] : undefined;
  if (i < 0) return null;
  return (
    <nav className="cx-nextstep" aria-label="Guided route">
      <span className="cx-nextstep-pos tabular">Step {i + 1} of {GUIDED_PATH.length}</span>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {prev && <Link to={prev.to} className="cx-btn">← {prev.title}</Link>}
        {next && <Link to={next.to} className="cx-btn cx-btn-primary">Next: {next.title} →</Link>}
        {!next && <Link to="/explore/observatory" className="cx-btn">Back to the start</Link>}
      </div>
    </nav>
  );
}

/** The lesson that belongs to the open page. The longest address wins, so each Digital Twin experiment finds its own topic. */
function TopicLink({ pathname }: { pathname: string }) {
  const root = (p: string) => (p.startsWith('/lab/digital-twin/') || p.startsWith('/explore/') ? p : `/${p.split('/')[1]}`);
  const topic = LEARN_TOPICS.filter((t) => pathname === root(t.page) || pathname.startsWith(`${root(t.page)}/`)).sort((a, b) => root(b.page).length - root(a.page).length)[0];
  return topic ? <p className="cx-topic-link">Lesson, quiz and flashcards for this page: <Link to={`/learn/${topic.id}`}>{topic.title}</Link></p> : null;
}

export function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileRailOpen, setMobileRailOpen] = useState(false);
  const [desktopRailCollapsed, setDesktopRailCollapsed] = useState(false);

  const activeScale = useSelectionStore((s) => s.activeScale);
  const setActiveScale = useSelectionStore((s) => s.setActiveScale);
  const selectedId = useSelectionStore((s) => s.selectedEntityId);
  const selectEntity = useSelectionStore((s) => s.selectEntity);
  const inspectorOpen = useSelectionStore((s) => s.inspectorOpen);
  const toggleInspector = useSelectionStore((s) => s.toggleInspector);
  const setSearchOpen = useSelectionStore((s) => s.setSearchOpen);
  const notifications = useSelectionStore((s) => s.notifications);
  const dismissNotification = useSelectionStore((s) => s.dismissNotification);

  const help = useUiStore((s) => s.help);
  const tour = useUiStore((s) => s.tour);
  const setHelp = useUiStore((s) => s.setHelp);

  const jobStatus = useJobStatusStore((s) => s.jobStatus);
  const progress = useJobStatusStore((s) => s.progress);
  const progressLabel = useJobStatusStore((s) => s.progressLabel);
  const cancelActiveJob = useJobStatusStore((s) => s.cancel);

  useEffect(() => { if (jobStatus === 'COMPLETED') playEvent(useJobStatusStore.getState().progressLabel.startsWith('EXP-') ? 'twin-complete' : 'sim-job-complete'); }, [jobStatus]);

  const env = currentEnv(location.pathname);
  // On narrow screens the bar scrolls sideways: keep the open environment in view.
  useEffect(() => {
    const link = document.querySelector<HTMLElement>('.cx-env-link.active'), nav = link?.parentElement;
    if (link && nav) nav.scrollLeft = link.offsetLeft - nav.offsetLeft - (nav.clientWidth - link.clientWidth) / 2;
  }, [env]);
  const railLinks = SUB_RAILS[env] ?? SUB_RAILS.explore!;

  // Sync URL ?inspect=<id> → store on load/navigation
  useEffect(() => {
    const inspectParam = searchParams.get('inspect');
    if (inspectParam && inspectParam !== selectedId) {
      selectEntity(inspectParam, { openInspector: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Sync store selectedId -> URL ?inspect=<id>
  useEffect(() => {
    const curr = searchParams.get('inspect');
    if (selectedId && inspectorOpen && curr !== selectedId) {
      const next = new URLSearchParams(searchParams);
      next.set('inspect', selectedId);
      setSearchParams(next, { replace: true });
    } else if ((!inspectorOpen || !selectedId) && curr) {
      const next = new URLSearchParams(searchParams);
      next.delete('inspect');
      setSearchParams(next, { replace: true });
    }
  }, [selectedId, inspectorOpen, searchParams, setSearchParams]);

  // Global keyboard shortcuts (Cmd/Ctrl+K, Cmd/Ctrl+I, K for full page)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'i') {
        e.preventDefault();
        toggleInspector();
      } else if (!inInput && e.key === '?') {
        e.preventDefault();
        setHelp('keys');
      } else if (!inInput && !e.metaKey && !e.ctrlKey && e.key.toLowerCase() === 'k' && selectedId) {
        e.preventDefault();
        navigate(resolveEntityRoute(selectedId).knowledgePath);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen, setHelp, toggleInspector, selectedId, navigate]);

  // The drawer closes on Escape, on its backdrop and when one of its links is followed.
  useEffect(() => {
    if (!mobileRailOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileRailOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileRailOpen]);

  const segments = location.pathname.split('/').filter(Boolean);

  return (
    <div className="cx-shell">
      <header className="cx-topbar" data-tour="topbar">
        <div className="cx-topbar-left">
          <button
            type="button"
            className="cx-btn cx-rail-toggle"
            aria-label="Toggle module navigation"
            aria-expanded={mobileRailOpen}
            aria-controls="module-rail"
            onClick={() => setMobileRailOpen((o) => !o)}
          >
            <AssetIcon path="icons/ui/ui-menu.svg" size={16} />
          </button>
          <Link to="/" className="cx-brand" aria-label="CORTEXIA home">
            <img src={assetUrl('brand/cortexia-mark-color.svg')} alt="" width={22} height={22} /> CORTEXIA
          </Link>
          <nav className="cx-env-nav" aria-label="Work Environments">
            {ENVIRONMENTS.map((item) => (
              <NavLink
                key={item.key}
                to={item.to}
                className={() => `cx-env-link${env === item.key ? ' active' : ''}`}
              >
                <AssetIcon path={`icons/environments/${item.icon}.svg`} size={14} /> {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="cx-topbar-actions">
          <button
            type="button"
            className="cx-btn"
            onClick={() => setSearchOpen(true)}
            aria-label="Open Global Scientific Search"
          >
            <AssetIcon path="icons/ui/ui-search.svg" size={14} /> Search <kbd className="tabular cx-kbd-hint" style={{ color: 'var(--text-secondary)', fontSize: 10 }}>⌘K</kbd>
          </button>
          <button
            type="button"
            className={`cx-btn${inspectorOpen ? ' cx-btn-primary' : ''}`}
            onClick={toggleInspector}
            aria-pressed={inspectorOpen}
            aria-label="Toggle UCES Inspector"
            data-tour="inspector"
          >
            <AssetIcon path="icons/ui/ui-inspector.svg" size={14} /> Inspector
          </button>
          <PreferencesMenu />
        </div>
      </header>

      <div className="cx-subbar">
        <nav className="cx-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/explore/observatory">CORTEXIA</Link>
          {segments.map((seg, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ opacity: 0.45 }}>/</span>
              <span style={{ color: i === segments.length - 1 ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                {decodeURIComponent(seg)}
              </span>
            </span>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="cx-scale-strip" role="group" aria-label="Biological scale context">
            {SCALES.map((sc) => (
              <button
                key={sc}
                type="button"
                className={`cx-scale-pill${activeScale === sc ? ' active' : ''}`}
                title={`${sc} ${SCALE_INFO[sc].name} (${SCALE_INFO[sc].span})`}
                onClick={() => setActiveScale(sc)}
              >
                {sc}
              </button>
            ))}
          </div>
          <span className="cx-badge" title="Educational & computational research software only; not for clinical diagnosis.">
            Educational / Non-Clinical
          </span>
        </div>
      </div>

      <div className="cx-body">
        {mobileRailOpen && (
          <button type="button" className="cx-rail-backdrop" aria-label="Close module navigation" onClick={() => setMobileRailOpen(false)} />
        )}
        <aside id="module-rail" className={`cx-rail${mobileRailOpen ? ' cx-rail-drawer' : ''}${desktopRailCollapsed ? ' cx-rail-collapsed' : ''}`} aria-label="Module Navigation">
          <button
            type="button"
            className="cx-btn cx-rail-collapse-btn"
            aria-label={desktopRailCollapsed ? 'Expand module rail' : 'Collapse module rail'}
            aria-expanded={!desktopRailCollapsed}
            title={desktopRailCollapsed ? 'Expand module rail' : 'Collapse module rail'}
            onClick={() => setDesktopRailCollapsed((c) => !c)}
          >
            <AssetIcon path={`icons/ui/ui-rail-${desktopRailCollapsed ? 'expand' : 'collapse'}.svg`} size={14} />
          </button>
          <div className="cx-rail-section">{env === 'about' ? 'About' : env === 'learn' ? 'Topics' : `${env} modules`}</div>
          {railLinks.map((item) => (
            <NavLink
              key={item.to + item.label}
              to={item.to}
              end={item.to === '/lab' || item.to === '/knowledge' || item.to === '/research' || item.to === '/learn' || item.to === '/about'}
              className={({ isActive }) => `cx-rail-link${isActive ? ' active' : ''}`}
              onClick={() => setMobileRailOpen(false)}
            >
              <span>{MODULE_ICON[item.tag] && <><AssetIcon path={`icons/modules/${MODULE_ICON[item.tag]}.svg`} size={15} /> </>}{item.label}</span>
              <span className="tabular" style={{ fontSize: 10, color: 'var(--text-secondary)', whiteSpace: 'nowrap', flexShrink: 0 }}>{item.tag}</span>
            </NavLink>
          ))}
          <div className="cx-rail-section" style={{ marginTop: 10 }}>Scale Scope ({activeScale})</div>
          <div style={{ padding: '4px 8px', fontSize: 11, color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{SCALE_INFO[activeScale].name}</strong>
            <div className="tabular" style={{ fontSize: 10, color: 'var(--accent-neural-cyan)', margin: '2px 0' }}>
              {SCALE_INFO[activeScale].span} · {SCALE_INFO[activeScale].time}
            </div>
            <div>{SCALE_INFO[activeScale].scope}</div>
          </div>
        </aside>

        <main className="cx-main" id="main-content" data-tour="viewport">
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
          <TopicLink pathname={location.pathname} />
          <NextStep pathname={location.pathname} />
        </main>

        <UCESInspectorDrawer />
      </div>

      <footer className="cx-telemetry">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="tabular">
            Worker: <strong>{jobStatus}</strong>
            {jobStatus === 'RUNNING' ? ` (${Math.round(progress * 100)}%) — ${progressLabel}` : progressLabel ? ` · ${progressLabel}` : ''}
          </span>
          {jobStatus === 'RUNNING' && (
            <button type="button" className="cx-btn cx-btn-danger" style={{ padding: '2px 8px', fontSize: 10 }} onClick={() => cancelActiveJob?.()}>
              Cancel
            </button>
          )}
        </div>
        <div className="tabular cx-telemetry-meta" style={{ color: 'var(--text-muted)' }}>
          CORTEXIA v1.0 · Deterministic Client-Side Neuroscience Runtime
        </div>
      </footer>

      {notifications.length > 0 && (
        <div style={{ position: 'fixed', bottom: 44, right: 16, zIndex: 85, display: 'flex', flexDirection: 'column', gap: 6, maxWidth: 340 }}>
          {notifications.map((n) => (
            <div key={n.id} className={`cx-banner cx-banner-${n.kind === 'error' ? 'rose' : n.kind === 'warning' ? 'amber' : n.kind === 'success' ? 'emerald' : 'cyan'}`} style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <div>
                <strong style={{ fontSize: 12 }}>{n.title}</strong>
                {n.detail && <div style={{ fontSize: 11 }}>{n.detail}</div>}
              </div>
              <button type="button" className="cx-btn" style={{ padding: '2px 6px', fontSize: 10, height: 22 }} onClick={() => dismissNotification(n.id)} aria-label="Dismiss"><AssetIcon path="icons/ui/ui-close.svg" size={11} /></button>
            </div>
          ))}
        </div>
      )}

      <UCESTooltipPortal />
      <CommandSearchModal />
      <Suspense fallback={null}>
        {help !== 'closed' && <HelpDialog />}
        {tour && <TourOverlay key={tour} id={tour} />}
      </Suspense>
    </div>
  );
}
