import { useEffect, useState } from 'react';
import type * as THREE from 'three';
import { StudioViewport, type CameraPreset } from '../../../studios/common/StudioViewport';
import { applyStyle, GROUNDS, LIGHTS, STYLES } from './appearance';
import { EnvironmentLight, Ground } from './SceneExtras';
import { EFFECTS, ScreenEffect } from './ScreenEffect';
import { disposeObject, fitObject, loadModel } from './loadModel';

const VIEWS: CameraPreset[] = [
  { id: 'persp', label: 'Perspective', position: [5.4, 3.6, 7.2], target: [0, 0, 0] },
  { id: 'front', label: 'Front', position: [0, 0, 9.6], target: [0, 0, 0] },
  { id: 'side', label: 'Side', position: [9.6, 0, 0], target: [0, 0, 0] },
  { id: 'top', label: 'Top', position: [0, 9.6, 0.01], target: [0, 0, 0] },
];

export function ModelViewer({ path, title, note, height = 380 }: { path: string; title: string; note?: string | undefined; height?: number }) {
  const [state, setState] = useState<{ path: string; object?: THREE.Object3D; error?: string } | null>(null);
  const [view, setView] = useState(VIEWS[0]!);

  useEffect(() => {
    let live = true;
    let loaded: THREE.Object3D | null = null;
    loadModel(path).then((o) => {
      loaded = o;
      if (live) setState({ path, object: fitObject(o) }); else disposeObject(o);
    }).catch((e: unknown) => { if (live) setState({ path, error: e instanceof Error ? e.message : String(e) }); });
    return () => { live = false; if (loaded) disposeObject(loaded); };
  }, [path]);

  const current = state?.path === path ? state : null;
  const object = current?.object;
  const [style, setStyle] = useState('');
  const [light, setLight] = useState('');
  const [surround, setSurround] = useState(false);
  const [ground, setGround] = useState('');
  const [effect, setEffect] = useState('');

  useEffect(() => {
    if (!object || !style) return;
    let live = true, undo: (() => void) | null = null;
    applyStyle(object, style).then((u) => { if (live) undo = u; else u(); }).catch(() => {});
    return () => { live = false; undo?.(); };
  }, [object, style]);
  return (
    <div>
      {current?.error && <div className="cx-banner cx-banner-rose" role="alert">This model could not be loaded: {current.error}</div>}
      {!current && <div className="cx-banner" role="status">Loading {title}…</div>}
      <StudioViewport
        title={title}
        studioTag="MODEL"
        presets={VIEWS}
        activePreset={view}
        onSelectPreset={setView}
        height={height}
        metresPerUnit={current?.object?.userData.metresPerUnit as number | undefined}
        anatomical={path.startsWith('models/studio-a/')}
        disclosure={note ?? 'Simplified teaching geometry. Shapes, proportions and colours are schematic and are not reconstructed from a scan.'}
      >
        {object && <primitive object={object} dispose={null} />}
        {light && <EnvironmentLight file={light} visible={surround} />}
        {ground && <Ground file={ground} />}
        {effect && <ScreenEffect id={effect} />}
      </StudioViewport>
      <details className="cx-appearance">
        <summary>Appearance</summary>
        <div className="cx-studio-selects">
          <label>Surface
            <select className="cx-select" value={style} onChange={(e) => setStyle(e.target.value)}>
              <option value="">Colours of the parts</option>
              {(['Render style', 'Tissue'] as const).map((g) => <optgroup key={g} label={g}>{STYLES.filter((s) => s.group === g).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</optgroup>)}
            </select>
          </label>
          <label>Light
            <select className="cx-select" value={light} onChange={(e) => setLight(e.target.value)}>
              <option value="">Studio lamps</option>
              {LIGHTS.map(([f, name]) => <option key={f} value={f}>{name}</option>)}
            </select>
          </label>
          <label>Ground
            <select className="cx-select" value={ground} onChange={(e) => setGround(e.target.value)}>
              <option value="">None</option>
              {GROUNDS.map(([f, name]) => <option key={f} value={f}>{name}</option>)}
            </select>
          </label>
          <label>Screen effect
            <select className="cx-select" value={effect} onChange={(e) => setEffect(e.target.value)}>
              <option value="">None</option>
              {EFFECTS.map(([i, name]) => <option key={i} value={i}>{name}</option>)}
            </select>
          </label>
          {light && <label className="cx-check"><input type="checkbox" checked={surround} onChange={(e) => setSurround(e.target.checked)} /> Show the surroundings</label>}
        </div>
      </details>
    </div>
  );
}
