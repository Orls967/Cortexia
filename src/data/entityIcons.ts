import type { IndexEntity } from './types';

const BY_PREFIX: Record<string, string> = { ANAT: 'anat', CELL: 'cell', MECH: 'mech', CIRC: 'circ', COG: 'cog', DOM: 'dom', DSET: 'dset', EQ: 'eq', EXP: 'exp', MODEL: 'model', PARAM: 'param', REF: 'ref', SYS: 'sys', ANALYTIC: 'analytic' };

/** Icon of a registry entity, chosen from its id. */
export function entityIcon(id: string): string {
  const [prefix, kind] = id.split('-');
  if (id.startsWith('CELL-COMP')) return 'icons/entities/ent-cell-comp.svg';
  if (prefix === 'MOL') return `icons/entities/ent-${kind === 'CH' ? 'ion-channel' : kind === 'REC' ? 'receptor' : kind === 'NT' ? 'neurotransmitter' : kind === 'PEP' ? 'neuropeptide' : 'molecule'}.svg`;
  if (id === 'ANAT-CORTICOSPINAL-TRACT' || id === 'ANAT-SPINOTHALAMIC-TRACT') return 'icons/entities/ent-pathway.svg';
  if (/^CIRC-0(29|3[0-3])$/.test(id)) return 'icons/entities/ent-brain-network.svg';
  return `icons/entities/ent-${BY_PREFIX[prefix ?? ''] ?? 'molecule'}.svg`;
}

const CLASS_ICON: Record<string, string> = { ANAT: '3d-brain-structures', CELL: 'neuron-components', MOL: 'molecular-entities', MECH: 'synaptic-components', CIRC: 'neural-pathways', SYS: 'network-nodes', COG: 'scientific-concepts', DOM: 'scientific-concepts', MODEL: 'simulator-variables', EQ: 'scientific-equations', PARAM: 'simulator-parameters', DSET: 'dataset-fields', ANALYTIC: 'analysis-metrics', EXP: 'chart-series', REF: 'scientific-concepts' };
const GLIA = /ASTROCYTE|OLIGODENDROCYTE|SCHWANN|MICROGLIA|EPENDYMAL/;

/** Badge of the explanation class shown at the top of the inspector. */
export function classIcon(entity: Pick<IndexEntity, 'id'>): string {
  const id = entity.id;
  const name = GLIA.test(id) ? 'glial-cells' : id.startsWith('MOL-NT') || id.startsWith('MOL-PEP') ? 'neurotransmitters' : /^CIRC-0(29|3\d)$/.test(id) ? 'network-edges' : id.startsWith('ANAT-HIPPOCAMPUS-') || id.startsWith('ANAT-AMYGDALA-') || id.startsWith('ANAT-THALAMUS-') ? 'anatomical-subregions' : CLASS_ICON[id.split('-')[0]!] ?? 'scientific-concepts';
  return `icons/uces-classes/uces-${name}.svg`;
}
