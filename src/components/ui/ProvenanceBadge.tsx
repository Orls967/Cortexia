import { AssetIcon } from '../media/AssetIcon';

const STYLE_MAP: Record<string, { label: string; color: string; bg: string; border: string }> = {
  ESTABLISHED: { label: 'Established', color: 'var(--tint-emerald)', bg: 'color-mix(in srgb, var(--status-valid-emerald) 12%, transparent)', border: 'color-mix(in srgb, var(--status-valid-emerald) 40%, transparent)' },
  ACTIVE_RESEARCH: { label: 'Active Research', color: 'var(--tint-blue)', bg: 'color-mix(in srgb, var(--accent-ice-blue) 12%, transparent)', border: 'color-mix(in srgb, var(--accent-ice-blue) 40%, transparent)' },
  THEORETICAL_MODEL: { label: 'Theoretical Model', color: 'var(--tint-violet)', bg: 'color-mix(in srgb, var(--accent-activity-violet) 14%, transparent)', border: 'color-mix(in srgb, var(--accent-activity-violet) 40%, transparent)' },
  SYNTHETIC_ILLUSTRATIVE: { label: 'Synthetic / Illustrative', color: 'var(--tint-amber)', bg: 'color-mix(in srgb, var(--accent-indicator-amber) 12%, transparent)', border: 'color-mix(in srgb, var(--accent-indicator-amber) 40%, transparent)' },
  EMPIRICAL_STRUCTURAL: { label: 'Empirical Structural', color: 'var(--tint-emerald)', bg: 'color-mix(in srgb, var(--status-valid-emerald) 12%, transparent)', border: 'color-mix(in srgb, var(--status-valid-emerald) 40%, transparent)' },
  ESTIMATED_FUNCTIONAL: { label: 'Estimated Functional', color: 'var(--tint-blue)', bg: 'color-mix(in srgb, var(--accent-ice-blue) 12%, transparent)', border: 'color-mix(in srgb, var(--accent-ice-blue) 40%, transparent)' },
  SYNTHETIC_SIMULATION: { label: 'Synthetic Simulation', color: 'var(--tint-amber)', bg: 'color-mix(in srgb, var(--accent-indicator-amber) 12%, transparent)', border: 'color-mix(in srgb, var(--accent-indicator-amber) 40%, transparent)' },
  SYNTHETIC_TOPOLOGY: { label: 'Synthetic Topology', color: 'var(--tint-amber)', bg: 'color-mix(in srgb, var(--accent-indicator-amber) 12%, transparent)', border: 'color-mix(in srgb, var(--accent-indicator-amber) 40%, transparent)' },
  SYNTHETIC_BENCHMARK: { label: 'Synthetic Benchmark', color: 'var(--tint-amber)', bg: 'color-mix(in srgb, var(--accent-indicator-amber) 12%, transparent)', border: 'color-mix(in srgb, var(--accent-indicator-amber) 40%, transparent)' },
  ATLAS_DERIVED: { label: 'Atlas Derived', color: 'var(--tint-blue)', bg: 'color-mix(in srgb, var(--accent-neural-cyan) 12%, transparent)', border: 'color-mix(in srgb, var(--accent-neural-cyan) 40%, transparent)' },
  PROCEDURAL_3D: { label: 'Procedural 3D Approx.', color: 'var(--tint-amber)', bg: 'color-mix(in srgb, var(--accent-indicator-amber) 12%, transparent)', border: 'color-mix(in srgb, var(--accent-indicator-amber) 40%, transparent)' },
  USER_IMPORTED_CSV: { label: 'User Imported CSV', color: 'var(--tint-violet)', bg: 'color-mix(in srgb, var(--accent-activity-violet) 14%, transparent)', border: 'color-mix(in srgb, var(--accent-activity-violet) 40%, transparent)' },
  USER_IMPORTED_JSON: { label: 'User Imported JSON', color: 'var(--tint-violet)', bg: 'color-mix(in srgb, var(--accent-activity-violet) 14%, transparent)', border: 'color-mix(in srgb, var(--accent-activity-violet) 40%, transparent)' },
};

const ICON: Record<string, string> = {'ESTABLISHED': 'established', 'ACTIVE_RESEARCH': 'active-research', 'THEORETICAL_MODEL': 'theoretical-model', 'SYNTHETIC_ILLUSTRATIVE': 'synthetic-illustrative', 'EMPIRICAL_STRUCTURAL': 'empirical-structural', 'ESTIMATED_FUNCTIONAL': 'estimated-functional', 'SYNTHETIC_SIMULATION': 'synthetic-simulation', 'SYNTHETIC_TOPOLOGY': 'synthetic-topology', 'SYNTHETIC_BENCHMARK': 'synthetic-benchmark', 'ATLAS_DERIVED': 'atlas-derived', 'PROCEDURAL_3D': 'procedural-3d', 'USER_IMPORTED_CSV': 'user-csv', 'USER_IMPORTED_JSON': 'user-json'};

export function ProvenanceBadge({ status, text }: { status: string; text?: string }) {
  const s = STYLE_MAP[status] ?? {
    label: status.replace(/_/g, ' '),
    color: 'var(--text-secondary)',
    bg: 'var(--bg-control-input)',
    border: 'var(--border-strong)',
  };
  return (
    <span
      className="cx-badge"
      style={{ color: s.color, background: s.bg, borderColor: s.border }}
      title={`Provenance / epistemic classification: ${status}`}
    >
      {ICON[status] && <AssetIcon path={`icons/provenance/prov-${ICON[status]}.svg`} size={12} />}
      {text ?? s.label}
    </span>
  );
}
