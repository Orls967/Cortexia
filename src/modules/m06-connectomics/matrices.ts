import type { GeneratedGraph } from '../../kernels/models/graphs';
import { generateGraph, syntheticConnectome68 } from '../../kernels/models/graphs';
import { thresholdProportional } from '../../kernels/analytics/graph';
import { loadAssetText } from '../../data/assets';
import { parseTable } from '../../components/media/DataPreview';

/** `links`: what the 3D view draws. "sc" keeps the fibres, because this matrix holds lengths or distances and not strengths. */
export interface MatrixInfo { id: string; name: string; say: string; group: 'Connectome' | 'Activity' | 'Influence' | 'Random versions' | 'Reference networks'; path?: string; kind?: number; links?: 'sc'; dashed?: boolean }
const B = 'samples/connectome-benchmarks/mat-', X = 'samples/matrices-ext/mat-';
export const MATRICES: MatrixInfo[] = [
  { id: 'dk68', name: 'Synthetic connectome', group: 'Connectome', say: 'Strength of the links between 68 areas. Near areas and matching areas of both sides are linked more strongly.' },
  { id: 'dk68-sc-tract-length-mm', name: 'Fibre length (mm)', group: 'Connectome', links: 'sc', say: 'Estimated length of each link: straight distance × 1.3.' },
  { id: 'dk68-sc-delay-ms', name: 'Travel time (ms)', group: 'Connectome', links: 'sc', say: 'Time a signal needs along each link at 6 m/s.' },
  { id: 'dk68-shortest-path-dist', name: 'Shortest path', group: 'Connectome', links: 'sc', say: 'Distance along the best route, where strong links count as short.' },
  { id: 'dk68-communicability', name: 'Communicability', group: 'Connectome', say: 'Counts all routes between two areas, long routes less than short ones.' },
  { id: 'dk68-plv-delta-2hz', name: 'Phase locking, 2 Hz', group: 'Activity', dashed: true, say: 'How steady the phase difference between two areas is. Calculated from coupled oscillators at 2 Hz on the synthetic connectome.' },
  { id: 'dk68-plv-theta-6hz', name: 'Phase locking, 6 Hz', group: 'Activity', dashed: true, say: 'The same measure for a 6 Hz rhythm.' },
  { id: 'dk68-plv-beta-20hz', name: 'Phase locking, 20 Hz', group: 'Activity', dashed: true, say: 'The same measure for a 20 Hz rhythm. Travel times now matter more, so locking is weaker.' },
  { id: 'dk68-wpli-alpha-10hz', name: 'Weighted phase lag, 10 Hz', group: 'Activity', dashed: true, say: 'Counts only links with a time lag. This removes false links that arise when one source reaches several sensors.' },
  { id: 'dk68-aec-envelope-beta', name: 'Amplitude correlation, 20 Hz', group: 'Activity', dashed: true, say: 'Do the rhythms of two areas grow and shrink together? Here they hardly do.' },
  { id: 'dk68-effective-granger', name: 'Granger causality', group: 'Influence', say: 'Does the past of one area help to predict another, when all other areas are known? Rows send, columns receive. Exact values of a linear network.' },
  { id: 'dk68-transfer-entropy', name: 'Transfer entropy (bits)', group: 'Influence', say: 'Information that the past of one area adds about the next state of another. Here only the two areas are compared, so indirect links appear too.' },
  { id: 'null-maslov-sneppen-68', name: 'Rewired connectome', group: 'Random versions', say: 'Every node keeps its number of links, but the partners are exchanged at random.' },
  { id: 'null-erdos-renyi-68', name: 'Random network', group: 'Random versions', say: 'Every possible link has the same chance.' },
  { id: 'null-watts-strogatz-68', name: 'Small world', group: 'Random versions', say: 'A ring of neighbours with 10 % of the links moved at random.' },
  { id: 'null-barabasi-albert-68', name: 'Scale-free', group: 'Random versions', say: 'New nodes prefer nodes with many links, so hubs arise.' },
  { id: 'null-modular-sbm-68', name: 'Four modules', group: 'Random versions', say: 'Dense groups with few links between them.' },
].map((m) => (m.id === 'dk68' ? m : { ...m, path: `${B}${m.id}.csv` }) as MatrixInfo).concat([
  { id: 'smallworld', name: 'Small world, 48 nodes', kind: 2, say: 'Generated in your browser by the Watts-Strogatz rule.' },
  { id: 'scalefree', name: 'Scale-free, 48 nodes', kind: 4, say: 'Generated in your browser by the Barabási-Albert rule.' },
  { id: 'ring', name: 'Ring lattice, 48 nodes', path: `${X}ring-lattice-48.csv`, say: 'Every node is linked to its six nearest neighbours. High clustering, long paths.' },
  { id: 'ws', name: 'Weighted small world, 48 nodes', path: `${X}ws-smallworld-48.csv`, say: 'The ring with some links moved. Paths become short, clustering stays.' },
  { id: 'sw', name: 'Small world, equal weights', path: 'samples/matrices/sample-matrix-smallworld-48.csv', say: 'All links have the same strength.' },
  { id: 'er', name: 'Random, 48 nodes', path: `${X}er-random-48.csv`, say: 'Short paths, but almost no clustering.' },
  { id: 'ba', name: 'Weighted scale-free, 48 nodes', path: `${X}ba-scalefree-48.csv`, say: 'A few hubs have up to 23 links, most nodes have three or four.' },
  { id: 'rc', name: 'Rich club, 48 nodes', path: `${X}richclub-core-periphery-48.csv`, say: 'The hubs are linked to each other and form a core.' },
  { id: 'sbm', name: 'Four communities, 48 nodes', path: `${X}sbm-4community-48.csv`, say: 'Four groups that are dense inside.' },
  { id: 'mod', name: 'Modular, equal weights', path: 'samples/matrices/sample-matrix-modular-48.csv', say: 'Groups with a few bridges.' },
  { id: 'syn', name: 'Synfire chain, 5 layers', path: `${X}synfire-5layer-50.csv`, say: 'Each layer of ten cells excites only the next layer. Rows send, columns receive.' },
  { id: 'ec', name: 'Directed network, 24 nodes', path: `${X}directed-effective-ec-24.csv`, say: 'The two directions of a link differ. Rows send, columns receive.' },
].map((m) => ({ ...m, group: 'Reference networks' }) as MatrixInfo));

export interface LoadedMatrix { info: MatrixInfo; graph: GeneratedGraph; full: Float64Array; n: number; labels: string[] | undefined; thinned: boolean }
export async function loadMatrix(info: MatrixInfo): Promise<LoadedMatrix> {
  const sc = info.id === 'dk68' || info.id.startsWith('dk68-') ? syntheticConnectome68(42, 0.25) : null;
  if (!info.path) { const g = sc ?? generateGraph(info.kind!, 48, 42); return { info, graph: g, full: g.weights, n: g.n, labels: g.labels, thinned: false }; }
  const t = parseTable(await loadAssetText(info.path), ',');
  if (!t.matrix) throw new Error(`${info.name}: not a square table`);
  const n = t.rows.length, dense = t.matrix.reduce((s, v) => s + (v > 0 ? 1 : 0), 0) > 0.6 * n * n, w = Float64Array.from(t.matrix, (v, i) => (i % (n + 1) === 0 ? 0 : v));
  const weights = info.links === 'sc' ? sc!.weights : dense ? thresholdProportional(w, n, 0.25) : w;
  const graph: GeneratedGraph = { n, weights, provenance: 'SYNTHETIC_TOPOLOGY', description: info.say, labels: sc?.labels ?? (t.labels.length ? t.labels : Array.from({ length: n }, (_, i) => `Node ${i + 1}`)), ...(sc ? { positions: sc.positions! } : {}) };
  return { info, graph, full: t.matrix, n, labels: graph.labels, thinned: dense && info.links !== 'sc' };
}
