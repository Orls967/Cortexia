import { useThree } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { loadEnvironment, loadPicture } from './appearance';

/** Lights the scene with a surround picture. */
export function EnvironmentLight({ file, visible }: { file: string; visible: boolean }) {
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    let live = true, loaded: THREE.Texture | null = null;
    const old = { environment: scene.environment, background: scene.background };
    loadEnvironment(file).then((t) => {
      if (!live) { t.dispose(); return; }
      loaded = t;
      scene.environment = t;
      if (visible) scene.background = t;
    }).catch(() => {});
    return () => { live = false; scene.environment = old.environment; scene.background = old.background; loaded?.dispose(); };
  }, [scene, file, visible]);
  return null;
}

/** A picture on the ground below the model. */
export function Ground({ file, y = -3.1 }: { file: string; y?: number }) {
  const [state, setState] = useState<{ file: string; texture: THREE.Texture } | null>(null);
  useEffect(() => {
    let live = true, loaded: THREE.Texture | null = null;
    loadPicture(file, true).then((t) => { loaded = t; if (live) setState({ file, texture: t }); else t.dispose(); }).catch(() => {});
    return () => { live = false; loaded?.dispose(); };
  }, [file]);
  if (state?.file !== file) return null;
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} raycast={() => null}>
      <planeGeometry args={[9, 9]} />
      <meshBasicMaterial map={state.texture} transparent opacity={0.75} side={THREE.DoubleSide} />
    </mesh>
  );
}
