import { useMemo, useState } from 'react';
import { useLoaded } from '../../components/media/useLoaded';
import { assetUrl, loadAssetText } from '../../data/assets';
import { parseSwc, steadyTree } from '../../kernels/models/cableTree';

const CELLS = [
  ['l5-pyramidal-rall-matched', 'Layer 5 pyramidal cell, matched branches'], ['l23-pyramidal-canonical', 'Layer 2/3 pyramidal cell'], ['ca1-pyramidal-schaffer', 'CA1 pyramidal cell'], ['ca3-pyramidal-thorny', 'CA3 pyramidal cell'], ['dg-granule-bipolar', 'Granule cell'], ['purkinje-planar-arbor', 'Purkinje cell'],
  ['pv-basket-multipolar', 'Basket cell (PV)'], ['sst-martinotti-ascending', 'Martinotti cell (SST)'], ['spinal-alpha-motoneuron', 'Motor neuron'], ['striatal-msn-radiate', 'Medium spiny neuron'], ['thalamic-tc-bushy', 'Thalamic relay cell'], ['unbranched-cylinder-val', 'Straight cylinder (test case)'],
] as const;
const STOPS = [[59, 82, 139], [33, 145, 140], [94, 201, 98], [253, 231, 37]] as const;
const color = (f: number) => { const x = Math.max(0, Math.min(1, f)) * 3, i = Math.min(2, Math.floor(x)); return `rgb(${STOPS[i]!.map((a, k) => Math.round(a + (STOPS[i + 1]![k]! - a) * (x - i))).join()})`; };

/** A steady current enters the cell body. The cable equation gives the voltage in every branch. */
export function CableTree() {
  const [id, setId] = useState<string>(CELLS[0][0]);
  const [rm, setRm] = useState(20);
  const [ri, setRi] = useState(150);
  const path = `models/swc-compartments/cable-${id}.swc`;
  const { data, error } = useLoaded(path, () => loadAssetText(path).then(parseSwc));
  const res = useMemo(() => (data ? steadyTree(data, rm, ri) : null), [data, rm, ri]);
  if (error) return <div className="cx-banner cx-banner-rose">{error}</div>;
  const X = data?.map((n) => n.x) ?? [0], Y = data?.map((n) => -n.y) ?? [0], x0 = Math.min(...X), y0 = Math.min(...Y), size = Math.max(Math.max(...X) - x0, Math.max(...Y) - y0, 100), w = Math.max(Math.max(...X) - x0, size * 0.4), h = Math.max(Math.max(...Y) - y0, size * 0.4), m = size * 0.05;
  const cx = (Math.max(...X) + x0) / 2, cy = (Math.max(...Y) + y0) / 2;
  let far = 0;
  if (data && res) data.forEach((n, i) => { if (n.type !== 2 && res.path[i]! > res.path[far]!) far = i; });
  return (
    <>
      <p className="cx-note">A steady current enters the cell body. The colour shows how much of its voltage is left in each branch. Reduced shapes made for teaching, not traced cells; axons are cut short.</p>
      <div className="cx-studio-selects">
        <label>Cell<select className="cx-select" value={id} onChange={(e) => setId(e.target.value)}>{CELLS.map(([i, n]) => <option key={i} value={i}>{n}</option>)}</select></label>
        <label>Membrane resistance: {rm} kΩ·cm²<input type="range" min={2} max={60} step={1} value={rm} onChange={(e) => setRm(Number(e.target.value))} /></label>
        <label>Resistance inside: {ri} Ω·cm<input type="range" min={50} max={300} step={5} value={ri} onChange={(e) => setRi(Number(e.target.value))} /></label>
      </div>
      {data && res && (
        <>
          <svg className="cx-tree" viewBox={`${cx - w / 2 - m} ${cy - h / 2 - m} ${w + 2 * m} ${h + 2 * m}`} role="img" aria-label={`${CELLS.find((c) => c[0] === id)![1]}: ${Math.round(res.v[far]! * 100)} percent of the voltage reaches the farthest tip`}>
            {data.map((n, i) => { if (n.parent < 0) return null; const p = data[n.parent]!; return <line key={i} x1={p.x} y1={-p.y} x2={n.x} y2={-n.y} stroke={color(res.v[i]!)} strokeWidth={Math.max(2 * n.r, size / 260)} strokeLinecap="round" />; })}
            <circle cx={data[0]!.x} cy={-data[0]!.y} r={Math.max(data[0]!.r, size / 90)} fill={color(1)} />
          </svg>
          <p className="cx-tree-legend"><span>0 %</span><i /><span>100 %</span></p>
          <p aria-live="polite">The farthest tip is {Math.round(res.path[far]!)} µm away and gets <strong>{(res.v[far]! * 100).toFixed(0)} %</strong> of the voltage. Input resistance: <strong>{res.inputMOhm.toFixed(0)} MΩ</strong>.</p>
          <a className="cx-note" href={assetUrl(path)} download>Download this shape (SWC)</a>
        </>
      )}
    </>
  );
}
