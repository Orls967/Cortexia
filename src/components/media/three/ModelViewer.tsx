import { useEffect, useState } from 'react';
import type * as THREE from 'three';
import { StudioViewport, type CameraPreset } from '../../../studios/common/StudioViewport';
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
        {current?.object && <primitive object={current.object} dispose={null} />}
      </StudioViewport>
    </div>
  );
}
