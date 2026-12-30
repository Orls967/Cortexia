import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { entityIcon } from '../../data/entityIcons';
import { loadIndex, type EntityIndex } from '../../data/registry';
import { loadSearchAliases } from '../../data/searchAliases';
import { resolveEntityRoute, searchEntities } from '../../data/routeResolver';
import { useSelectionStore } from '../../stores/selectionStore';
import { AssetIcon } from '../media/AssetIcon';
import { EmptyState } from '../ui/EmptyState';

export function CommandSearchModal() {
  const open = useSelectionStore((s) => s.searchOpen);
  const setOpen = useSelectionStore((s) => s.setSearchOpen);
  const selectEntity = useSelectionStore((s) => s.selectEntity);
  const navigate = useNavigate();

  const [index, setIndex] = useState<EntityIndex | null>(null);
  const [aliases, setAliases] = useState<Map<string, string[]> | null>(null);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      loadIndex().then(setIndex).catch(() => {});
      loadSearchAliases().then(setAliases).catch(() => { /* names and definitions still work */ });
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const close = () => {
    setQuery('');
    setActiveIdx(0);
    setOpen(false);
  };

  const results = useMemo(() => (index ? searchEntities(index, query, 24, aliases) : []), [index, query, aliases]);

  if (!open) return null;

  const choose = (id: string, mode: 'inspect' | 'page') => {
    close();
    selectEntity(id, { openInspector: mode === 'inspect' });
    if (mode === 'page') navigate(resolveEntityRoute(id).knowledgePath);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global Scientific Search"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: 'rgba(2, 6, 23, 0.72)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingTop: '10vh',
      }}
      onClick={close}
    >
      <div
        className="cx-card"
        style={{ width: 640, maxWidth: 'calc(100vw - 24px)', padding: 14, boxShadow: 'var(--shadow-popover)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
          <input
            ref={inputRef}
            type="search"
            className="cx-input"
            style={{ flex: 1 }}
            placeholder="Search structures, cells, genes, models, equations, authors…"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveIdx(0); }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') close();
              else if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIdx((i) => Math.min(results.length - 1, i + 1)); }
              else if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIdx((i) => Math.max(0, i - 1)); }
              else if (e.key === 'Enter' && results[activeIdx]) {
                e.preventDefault();
                choose(results[activeIdx]!.id, e.shiftKey ? 'page' : 'inspect');
              }
            }}
          />
          <button type="button" className="cx-btn" onClick={close}>Esc</button>
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>
          Prefixes: <code>anat:</code> <code>cell:</code> <code>mol:</code> <code>mech:</code> <code>circ:</code> <code>model:</code> <code>eq:</code> <code>analytic:</code> <code>dset:</code> <code>ref:</code> · Enter = Inspect · Shift+Enter = Full Page
        </div>
        <div style={{ maxHeight: '52vh', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {results.map((item, idx) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                padding: '7px 10px',
                borderRadius: 6,
                background: idx === activeIdx ? 'color-mix(in srgb, var(--accent-ice-blue) 14%, transparent)' : 'var(--bg-surface-sub)',
                border: idx === activeIdx ? '1px solid color-mix(in srgb, var(--accent-ice-blue) 45%, transparent)' : '1px solid transparent',
              }}
            >
              <button
                type="button"
                style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', flex: 1, minWidth: 0 }}
                onClick={() => choose(item.id, 'inspect')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <AssetIcon path={entityIcon(item.id)} size={15} />
                  <strong style={{ fontSize: 13 }}>{item.name}</strong>
                  <span className="cx-badge tabular" style={{ fontSize: 10 }}>{item.id}</span>
                  <span className="cx-badge tabular" style={{ fontSize: 10 }}>{item.scale}</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.shortDefinition}
                </div>
              </button>
              <button type="button" className="cx-btn" style={{ padding: '4px 8px', fontSize: 11 }} onClick={() => choose(item.id, 'page')}>
                Full Page
              </button>
            </div>
          ))}
          {index && results.length === 0 && (
            <EmptyState image="illustrations/states/state-empty-search.svg" title={`Nothing found for “${query}”`} role="status">
              <p>Try a shorter word, an Indonesian, Spanish or German name, a gene symbol, or a prefix such as anat: or model:.</p>
            </EmptyState>
          )}
        </div>
      </div>
    </div>
  );
}
