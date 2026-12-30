import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TraceCanvasPlot } from '../../components/charts/TraceCanvasPlot';
import { Calculators } from '../../components/media/Calculators';
import { VisualLibrary } from '../../components/media/VisualLibrary';
import { EntityRef } from '../../components/ui/EntityRef';
import { ProvenanceBadge } from '../../components/ui/ProvenanceBadge';
import { loadRegistry } from '../../data/registry';
import type { MechanismEntity } from '../../data/types';
import { configWith } from '../../kernels/core/config';
import { getModel } from '../../kernels/models';
import { useSelectionStore } from '../../stores/selectionStore';
import { LiveSound } from './LiveSound';
import { MechanismAtlas } from './MechanismAtlas';
import { EegPanel, Rhythms } from './Rhythms';

const AP_STAGES = [
  { id: 'MECH-001', stage: '1. Resting Potential (~−65 mV)', detail: 'K⁺ leak channels and Na⁺/K⁺-ATPase maintain polarized baseline with inward Na⁺ driving force.' },
  { id: 'MECH-007', stage: '2. Depolarization & NaV Activation', detail: 'Threshold (~−55 mV) triggers regenerative opening of fast m³ NaV gates.' },
  { id: 'MECH-008', stage: '3. Overshoot (~+35 mV) & NaV Inactivation', detail: 'Peak approaches E_Na; h gates inactivate Na⁺ current while delayed KV n⁴ gates open.' },
  { id: 'MECH-009', stage: '4. Repolarization & After-Hyperpolarization', detail: 'Persistent K⁺ efflux drives V_m toward E_K (below resting potential).' },
  { id: 'MECH-010', stage: '5. Absolute & Relative Refractory Period', detail: 'Inactivated NaV channels prevent re-excitation until h recovers and KV conductance decays.' },
];

export function NeurophysiologyPage() {
  const { entityId } = useParams();
  const [mechanisms, setMechanisms] = useState<MechanismEntity[]>([]);
  const [apStage, setApStage] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [stimAmp, setStimAmp] = useState(10);
  const selectEntity = useSelectionStore((s) => s.selectEntity);

  useEffect(() => {
    loadRegistry('mechanisms').then(setMechanisms).catch(() => {});
  }, []);

  useEffect(() => {
    if (entityId) selectEntity(entityId, { openInspector: true, scale: 'L2' });
  }, [entityId, selectEntity]);

  // A stage of the action potential and the picker both choose the mechanism; an address with an entry wins at first.
  const mechanism = chosen ?? (entityId?.startsWith('MECH-') ? entityId : AP_STAGES[apStage]!.id);

  const hhOut = useMemo(() => {
    const m = getModel('MODEL-001');
    return m.run(configWith(m, { durationMs: 60, stimulus: { kind: 'step', amplitude: stimAmp, startMs: 8, durationMs: 40 } }));
  }, [stimAmp]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <div>
          <span className="cx-badge tabular" style={{ color: 'var(--accent-ice-blue)' }}>MOD-07 · NEUROPHYSIOLOGY & NEURAL DYNAMICS</span>
          <h1 style={{ margin: '4px 0 2px', fontSize: 20 }}>Membrane Biophysics, Action Potentials, Integration & Oscillations</h1>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <Link to="/lab/MODEL-001" className="cx-btn cx-btn-primary">Hodgkin–Huxley Lab</Link>
          <Link to="/lab/MODEL-010" className="cx-btn">Dendritic Cable Lab</Link>
          <Link to="/lab/MODEL-018" className="cx-btn">Jansen–Rit EEG Alpha</Link>
        </div>
      </div>

      <div className="cx-grid-2">
        {/* Equivalent Circuit SVG */}
        <div className="cx-card">
          <div className="cx-card-title">
            <span>Interactive Membrane Equivalent Circuit</span>
            <ProvenanceBadge status="ESTABLISHED" />
          </div>
          <svg viewBox="0 0 420 200" style={{ width: '100%', background: 'var(--bg-surface-deep)', borderRadius: 6 }} role="img" aria-label="RC Membrane Equivalent Circuit">
            {/* Top & Bottom Rails */}
            <line x1={30} y1={30} x2={390} y2={30} stroke="var(--accent-ice-blue)" strokeWidth={2} />
            <line x1={30} y1={170} x2={390} y2={170} stroke="var(--text-muted)" strokeWidth={2} />
            <text x={210} y={20} textAnchor="middle" fill="var(--text-muted)" fontSize={11}>Extracellular (0 mV ref)</text>
            <text x={210} y={190} textAnchor="middle" fill="var(--accent-ice-blue)" fontSize={11}>Intracellular V_m(t)</text>

            {/* C_m */}
            <g style={{ cursor: 'pointer' }} onClick={() => selectEntity('MECH-001')}>
              <line x1={70} y1={30} x2={70} y2={88} stroke="var(--text-secondary)" strokeWidth={2} />
              <line x1={52} y1={88} x2={88} y2={88} stroke="var(--accent-ice-blue)" strokeWidth={3} />
              <line x1={52} y1={104} x2={88} y2={104} stroke="var(--accent-ice-blue)" strokeWidth={3} />
              <line x1={70} y1={104} x2={70} y2={170} stroke="var(--text-secondary)" strokeWidth={2} />
              <rect x={48} y={122} width={44} height={20} rx={4} fill="var(--bg-surface-deep)" stroke="var(--border-strong)" strokeWidth={1} />
              <text x={70} y={136} textAnchor="middle" fill="var(--text-primary)" fontSize={11} fontWeight={600}>C_m</text>
            </g>

            {/* g_Na */}
            <g style={{ cursor: 'pointer' }} onClick={() => selectEntity('MOL-CH-NAV1-1')}>
              <line x1={165} y1={30} x2={165} y2={62} stroke="var(--text-secondary)" strokeWidth={2} />
              <rect x={148} y={62} width={34} height={42} rx={4} fill="var(--bg-control-input)" stroke="var(--accent-indicator-amber)" strokeWidth={2} />
              <text x={165} y={87} textAnchor="middle" fill="var(--accent-indicator-amber)" fontSize={11}>g_Na</text>
              <line x1={165} y1={104} x2={165} y2={170} stroke="var(--text-secondary)" strokeWidth={2} />
              <rect x={139} y={131} width={52} height={19} rx={4} fill="var(--bg-surface-deep)" stroke="var(--accent-indicator-amber)" strokeOpacity={0.5} strokeWidth={1} />
              <text x={165} y={144} textAnchor="middle" fill="var(--tint-amber)" fontSize={10}>+50 mV</text>
            </g>

            {/* g_K */}
            <g style={{ cursor: 'pointer' }} onClick={() => selectEntity('MOL-CH-KV1-1')}>
              <line x1={260} y1={30} x2={260} y2={62} stroke="var(--text-secondary)" strokeWidth={2} />
              <rect x={243} y={62} width={34} height={42} rx={4} fill="var(--bg-control-input)" stroke="var(--accent-activity-violet)" strokeWidth={2} />
              <text x={260} y={87} textAnchor="middle" fill="var(--accent-activity-violet)" fontSize={11}>g_K</text>
              <line x1={260} y1={104} x2={260} y2={170} stroke="var(--text-secondary)" strokeWidth={2} />
              <rect x={234} y={131} width={52} height={19} rx={4} fill="var(--bg-surface-deep)" stroke="var(--accent-activity-violet)" strokeOpacity={0.5} strokeWidth={1} />
              <text x={260} y={144} textAnchor="middle" fill="var(--tint-violet)" fontSize={10}>−77 mV</text>
            </g>

            {/* g_L */}
            <g style={{ cursor: 'pointer' }} onClick={() => selectEntity('MOL-CH-K2P-LEAK')}>
              <line x1={350} y1={30} x2={350} y2={62} stroke="var(--text-secondary)" strokeWidth={2} />
              <rect x={333} y={62} width={34} height={42} rx={4} fill="var(--bg-control-input)" stroke="var(--status-valid-emerald)" strokeWidth={2} />
              <text x={350} y={87} textAnchor="middle" fill="var(--status-valid-emerald)" fontSize={11}>g_L</text>
              <line x1={350} y1={104} x2={350} y2={170} stroke="var(--text-secondary)" strokeWidth={2} />
              <rect x={324} y={131} width={52} height={19} rx={4} fill="var(--bg-surface-deep)" stroke="var(--status-valid-emerald)" strokeOpacity={0.5} strokeWidth={1} />
              <text x={350} y={144} textAnchor="middle" fill="var(--tint-emerald)" fontSize={10}>−54 mV</text>
            </g>
          </svg>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
            {AP_STAGES.map((st, idx) => (
              <button key={st.stage} type="button" className={`cx-btn${apStage === idx ? ' cx-btn-primary' : ''}`} style={{ fontSize: 11, padding: '4px 8px' }} onClick={() => { setApStage(idx); setChosen(st.id); selectEntity(st.id, { openInspector: false }); }}>
                {st.stage}
              </button>
            ))}
          </div>
          <div className="cx-banner cx-banner-cyan" style={{ marginTop: 8 }}>
            {AP_STAGES[apStage]!.detail} <EntityRef id={AP_STAGES[apStage]!.id} label="Inspect Mechanism" />
          </div>
        </div>

        {/* Live HH Action Potential Response */}
        <div className="cx-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="cx-card-title" style={{ flexWrap: 'wrap' }}>
            <span>Live Hodgkin–Huxley Conductance & Voltage Dynamics</span>
            <label style={{ fontSize: 12, fontWeight: 400, display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', whiteSpace: 'nowrap', minWidth: 0 }}>
              I_stim:
              <input type="range" style={{ width: 110 }} min={0} max={25} step={1} value={stimAmp} onChange={(e) => setStimAmp(Number(e.target.value))} />
              <span className="tabular">{stimAmp} µA/cm²</span>
            </label>
          </div>
          <TraceCanvasPlot
            title="Membrane Potential V(t)"
            x={hhOut.t}
            yLabel="mV"
            series={[{ key: 'V', label: 'V(t)', unit: 'mV', data: hhOut.series.V! }]}
            thresholdY={-55}
            height={175}
          />
          <TraceCanvasPlot
            title="Gating Variables m, h, n"
            x={hhOut.t}
            yLabel="open fraction"
            series={[
              { key: 'm', label: 'm (Na⁺ act.)', data: hhOut.series.m! },
              { key: 'h', label: 'h (Na⁺ inact.)', data: hhOut.series.h! },
              { key: 'n', label: 'n (K⁺ act.)', data: hhOut.series.n!, dashed: true },
            ]}
            height={155}
          />
          <LiveSound t={hhOut.t} v={hhOut.series.V!} />
        </div>
      </div>

      <MechanismAtlas items={mechanisms} chosen={mechanism} onChoose={setChosen} />
      <Rhythms />
      <EegPanel />
      <Calculators ids={['nernst-ghk-calculator', 'hh-gating-curves', 'cable-lambda-tau', 'rall-32-branch-check', 'scale-ruler-l1-l9']} />
      <VisualLibrary page="physiology" title="Physiology library" intro="All pictures, sounds and data of this page, for viewing and download." />
    </div>
  );
}
