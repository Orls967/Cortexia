import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EmptyState } from '../../components/ui/EmptyState';
import { ErrorBoundary } from '../../components/ui/ErrorBoundary';
import { ProvenanceBadge } from '../../components/ui/ProvenanceBadge';
import { assetUrl, loadAssetJson } from '../../data/assets';
import { AssetIcon } from '../../components/media/AssetIcon';
import { AssetImage } from '../../components/media/AssetImage';
import { useLoaded } from '../../components/media/useLoaded';
import { ensureBvh } from './bvh';
import { DEFAULT_RIG, LIGHTING, TOURS, tourPath, type LightingRig, type StudioTour } from './tour';
import { HudProbe, ViewportHud } from './ViewportHud';

export interface CameraPreset {
  id: string;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
  /** Library icon of the view, as a path in public/assets. */
  icon?: string;
}

function OrbitRig({
  preset,
  orbitDelta,
  tour,
  onTourStop,
}: {
  preset: CameraPreset;
  tour: StudioTour | null;
  /** Called with the number of each stop, and with -1 at the end. */
  onTourStop: (i: number) => void;
  orbitDelta: { dAzimuth: number; dPolar: number; dZoom: number; seq: number };
}) {
  const { camera, gl } = useThree();
  const controlsRef = useRef<OrbitControls | null>(null);
  const desiredPos = useRef(new THREE.Vector3(...preset.position));
  const desiredTarget = useRef(new THREE.Vector3(...preset.target));
  const flying = useRef(false);

  const reducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  const path = useMemo(() => (tour ? tourPath(tour, reducedMotion) : null), [tour, reducedMotion]);
  const clock = useRef({ t: 0, stop: -1 });
  useEffect(() => { clock.current = { t: 0, stop: -1 }; if (path) flying.current = false; }, [path]);

  useEffect(() => {
    const ctrl = new OrbitControls(camera, gl.domElement);
    ctrl.enableDamping = true;
    ctrl.dampingFactor = 0.08;
    ctrl.minDistance = 1.2;
    ctrl.maxDistance = 45;
    ctrl.target.set(...preset.target);
    camera.position.set(...preset.position);
    ctrl.update();
    controlsRef.current = ctrl;
    return () => {
      ctrl.dispose();
      controlsRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [camera, gl]);

  useEffect(() => {
    desiredPos.current.set(...preset.position);
    desiredTarget.current.set(...preset.target);
    if (reducedMotion && controlsRef.current) {
      camera.position.copy(desiredPos.current);
      controlsRef.current.target.copy(desiredTarget.current);
      controlsRef.current.update();
      flying.current = false;
    } else {
      flying.current = true;
    }
  }, [preset, camera, reducedMotion]);

  useEffect(() => {
    const ctrl = controlsRef.current;
    if (!ctrl || orbitDelta.seq === 0) return;
    flying.current = false;
    const offset = camera.position.clone().sub(ctrl.target);
    const sph = new THREE.Spherical().setFromVector3(offset);
    sph.theta += orbitDelta.dAzimuth;
    sph.phi = Math.max(0.1, Math.min(Math.PI - 0.1, sph.phi + orbitDelta.dPolar));
    sph.radius = Math.max(1.5, Math.min(40, sph.radius * (1 + orbitDelta.dZoom)));
    offset.setFromSpherical(sph);
    camera.position.copy(ctrl.target).add(offset);
    ctrl.update();
  }, [orbitDelta, camera]);

  useFrame((_, delta) => {
    const ctrl = controlsRef.current;
    if (!ctrl) return;
    if (path && clock.current.stop !== -2) {
      const c = clock.current;
      c.t += Math.min(delta, 0.1);
      if (c.t >= path.end) { c.stop = -2; onTourStop(-1); return; }
      path.at(c.t, desiredPos.current, desiredTarget.current);
      // Ease in from wherever the reader left the camera.
      const k = reducedMotion ? 1 : Math.min(1, 0.06 + c.t * 0.3);
      camera.position.lerp(desiredPos.current, k);
      ctrl.target.lerp(desiredTarget.current, k);
      ctrl.update();
      const i = path.stop(c.t);
      if (i !== c.stop) { c.stop = i; onTourStop(i); }
      return;
    }
    if (flying.current) {
      camera.position.lerp(desiredPos.current, 0.14);
      ctrl.target.lerp(desiredTarget.current, 0.14);
      if (camera.position.distanceTo(desiredPos.current) < 0.03) flying.current = false;
    }
    ctrl.update();
  });

  return null;
}

interface StudioViewportProps {
  title: string;
  studioTag: string;
  presets: CameraPreset[];
  activePreset: CameraPreset;
  onSelectPreset: (p: CameraPreset) => void;
  disclosure: string;
  height?: number | string;
  children: ReactNode;
  fallback2D?: ReactNode;
  /** Real length of one world unit. Leave it out for scenes that are not to scale; they get no scale bar. */
  metresPerUnit?: number | undefined;
  /** Shows the anatomical axes (R/L, A/P, S/I). */
  anatomical?: boolean;
  /** Prepares the scene for a guided tour (layers, cuts, cell). */
  onTour?: ((setup: Record<string, unknown>) => void) | undefined;
}

export function StudioViewport({
  title,
  studioTag,
  presets,
  activePreset,
  onSelectPreset,
  disclosure,
  height = 460,
  children,
  fallback2D,
  metresPerUnit,
  anatomical = false,
  onTour,
}: StudioViewportProps) {
  ensureBvh();
  const [contextLost, setContextLost] = useState(false);
  const [mode2D, setMode2D] = useState(false);
  const [orbitDelta, setOrbitDelta] = useState({ dAzimuth: 0, dPolar: 0, dZoom: 0, seq: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [showDisclosure, setShowDisclosure] = useState(false);
  const disclosureId = useId();
  const guideId = useId();
  const letter = /^STUDIO ([A-D])/.exec(studioTag)?.[1];
  const { data: guides } = useLoaded(letter ? 'studio-guides' : null, () => loadAssetJson<{ entries: { id: string; longDescription: string }[] }>('accessibility/a11y-studios-4.json'));
  const guide = guides?.entries.find((g) => g.id === `STUDIO-${letter}`)?.longDescription;
  const { data: rigFile } = useLoaded(letter ? `rig-${letter}` : null, () => loadAssetJson<LightingRig>(`config/studios/${LIGHTING[letter!]}.json`));
  const rig = rigFile ?? DEFAULT_RIG;
  const [tour, setTour] = useState<{ data: StudioTour; stop: number } | null>(null);
  const startTour = (id: string) => {
    if (!id) { setTour(null); return; }
    loadAssetJson<StudioTour>(`config/studios/cam-tour-${id}.json`).then((data) => { setMode2D(false); onTour?.(data.setup); setTour({ data, stop: 0 }); }).catch(() => {});
  };
  const hudRef = useRef<HTMLDivElement | null>(null);
  const [cursor, setCursor] = useState<'inspect-reticle' | 'orbit' | 'pan'>('inspect-reticle');
  // In flat mode (2D schematic or lost context) the header is part of the flow so it cannot cover the fallback content.
  const flat = contextLost || mode2D;

  return (
    <ErrorBoundary title={`${title} 3D Viewport`}>
      <div className="cx-studio" data-tour="studio">
        {/* Header in normal flow: it never covers the scene or the 2D schematic. */}
        <div className="cx-studio-bar">
          <div className="cx-studio-id">
            <span className="cx-badge tabular">{studioTag}</span>
            <ProvenanceBadge status="PROCEDURAL_3D" />
            <button type="button" className="cx-btn cx-studio-info" aria-expanded={showDisclosure} aria-controls={disclosureId} onClick={() => setShowDisclosure((v) => !v)}>
              {showDisclosure ? 'Hide geometry note' : 'About this geometry'}
            </button>
          </div>
          <div className="cx-studio-presets" data-tour="studio-layers" role="group" aria-label={`${title} camera views`}>
            {presets.map((p) => (
              <button key={p.id} type="button" aria-pressed={!flat && activePreset.id === p.id} className={`cx-btn${!flat && activePreset.id === p.id ? ' cx-btn-primary' : ''}`} onClick={() => { setMode2D(false); setTour(null); onSelectPreset(p); }}>
                {p.icon && <AssetIcon path={p.icon} size={15} />}{p.label}
              </button>
            ))}
            {letter && (
              <select className="cx-select cx-studio-tour" aria-label="Guided camera tour" value={tour ? tour.data.tourId.replace('cam-tour-', '') : ''} onChange={(e) => startTour(e.target.value)}>
                <option value="">{tour ? 'Stop the tour' : 'Guided tour…'}</option>
                {TOURS[letter]!.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
              </select>
            )}
            {fallback2D && (
              <button type="button" className={`cx-btn${mode2D ? ' cx-btn-primary' : ''}`} onClick={() => setMode2D((m) => !m)}>
                {mode2D ? '3D View' : '2D Schematic'}
              </button>
            )}
          </div>
        </div>
        <div id={disclosureId} className="cx-studio-disclosure" hidden={!showDisclosure}>
          {anatomical && showDisclosure && <AssetImage path="hud/orientation-cube-ras.svg" alt="Axes: left and right, anterior, superior" />}
          <p>{disclosure}</p>
        </div>
        {guide && <p id={guideId} className="sr-only">{guide}</p>}

        <div
          ref={containerRef}
          tabIndex={0}
          role="region"
          aria-label={`${title} 3D Interactive Viewport`}
          className="cx-studio-stage"
          {...(guide ? { 'aria-describedby': guideId } : {})}
          onPointerDown={(e) => { setTour(null); setCursor(e.button === 2 || e.shiftKey ? 'pan' : 'orbit'); }}
          onPointerUp={() => setCursor('inspect-reticle')}
          onPointerLeave={() => setCursor('inspect-reticle')}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setTour(null);
            const step = (5 * Math.PI) / 180;
            if (e.key === 'ArrowLeft') { e.preventDefault(); setOrbitDelta((d) => ({ dAzimuth: -step, dPolar: 0, dZoom: 0, seq: d.seq + 1 })); }
            else if (e.key === 'ArrowRight') { e.preventDefault(); setOrbitDelta((d) => ({ dAzimuth: step, dPolar: 0, dZoom: 0, seq: d.seq + 1 })); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); setOrbitDelta((d) => ({ dAzimuth: 0, dPolar: -step, dZoom: 0, seq: d.seq + 1 })); }
            else if (e.key === 'ArrowDown') { e.preventDefault(); setOrbitDelta((d) => ({ dAzimuth: 0, dPolar: step, dZoom: 0, seq: d.seq + 1 })); }
            else if (e.key === '+' || e.key === '=') { e.preventDefault(); setOrbitDelta((d) => ({ dAzimuth: 0, dPolar: 0, dZoom: -0.12, seq: d.seq + 1 })); }
            else if (e.key === '-') { e.preventDefault(); setOrbitDelta((d) => ({ dAzimuth: 0, dPolar: 0, dZoom: 0.12, seq: d.seq + 1 })); }
          }}
          style={{ height: flat ? 'auto' : height, maxHeight: flat ? height : undefined, overflowY: flat ? 'auto' : 'hidden', ...(flat ? {} : { cursor: `url("${assetUrl(`cursors/cursor-${cursor}.svg`)}") 16 16, ${cursor === 'inspect-reticle' ? 'default' : 'grabbing'}` }) }}
        >
          {flat ? (
            <div style={{ padding: 10 }}>
              {contextLost && (
                <EmptyState image="illustrations/states/state-webgl-context-lost.svg" title="The 3D view was interrupted" tone="amber" role="status">
                  <p>The browser took back the graphics memory. The 2D schematic below shows the same content.</p>
                  <button type="button" className="cx-btn" onClick={() => setContextLost(false)}>Restore 3D</button>
                </EmptyState>
              )}
              {fallback2D ?? <div className="cx-banner">2D fallback view active.</div>}
            </div>
          ) : (
            <Canvas
              dpr={[1, 2]}
              gl={{ antialias: true, powerPreference: 'high-performance', stencil: true, localClippingEnabled: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
              camera={{ position: activePreset.position, fov: 40, near: 0.1, far: 200 }}
              onCreated={({ gl }) => {
                gl.localClippingEnabled = true;
                const el = gl.domElement;
                // React Three Fiber releases the context when the canvas unmounts (switching to the 2D schematic or leaving
                // the page). That is intentional, so only a loss on a canvas still in the document is reported.
                el.addEventListener('webglcontextlost', (ev) => {
                  if (!el.isConnected) return;
                  ev.preventDefault();
                  setContextLost(true);
                });
                el.addEventListener('webglcontextrestored', () => { if (el.isConnected) setContextLost(false); });
              }}
            >
              <color attach="background" args={[rig.background]} />
              {rig.lights.map((l, i) => (l.type === 'AmbientLight' ? <ambientLight key={i} intensity={l.intensity} color={l.color ?? '#ffffff'} />
                : l.type === 'HemisphereLight' ? <hemisphereLight key={i} args={[l.skyColor ?? '#ffffff', l.groundColor ?? '#000000', l.intensity]} />
                : <directionalLight key={i} position={l.position ?? [0, 10, 0]} intensity={l.intensity} color={l.color ?? '#ffffff'} />))}
              <OrbitRig preset={activePreset} orbitDelta={orbitDelta} tour={tour?.data ?? null} onTourStop={(i) => setTour((t) => (t && i >= 0 ? { ...t, stop: i } : null))} />
              <HudProbe hudRef={hudRef} target={activePreset.target} metresPerUnit={metresPerUnit} />
              {children}
            </Canvas>
          )}
          {!flat && <ViewportHud hudRef={hudRef} metresPerUnit={metresPerUnit} anatomical={anatomical} />}
          {!flat && tour && (
            <div className="cx-studio-caption" role="status">
              <span className="tabular">{tour.stop + 1}/{tour.data.keyframes.length}</span> {tour.data.keyframes[tour.stop]?.caption}
            </div>
          )}
          {!flat && !tour && <div className="cx-studio-hint">Drag to orbit · scroll to zoom · arrow keys and +/− move the camera · hover or click a structure to explain it</div>}
        </div>
      </div>
    </ErrorBoundary>
  );
}
