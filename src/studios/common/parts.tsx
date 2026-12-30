import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { loadModel } from '../../components/media/three/loadModel';
import { useLoaded } from '../../components/media/useLoaded';
import { assetUrl } from '../../data/assets';

/** A small picture that always faces the reader: ions and vesicle contents. */
export function Sprite({ file, at, size = 0.5, bob = 0 }: { file: string; at: [number, number, number]; size?: number; bob?: number }) {
  const ref = useRef<THREE.Sprite | null>(null);
  const { data: map } = useLoaded(`sprite-${file}`, () => new THREE.TextureLoader().loadAsync(assetUrl(`textures/${file}.png`)).then((t) => { t.colorSpace = THREE.SRGBColorSpace; return t; }));
  useFrame(({ clock }) => { if (ref.current && bob) ref.current.position.y = at[1] + bob * ((clock.getElapsedTime() * 0.6 + at[0]) % 1); });
  return map ? <sprite ref={ref} position={at} scale={[size, size, size]} raycast={() => null}><spriteMaterial map={map} transparent depthWrite={false} toneMapped={false} /></sprite> : null;
}

const meshes = (o: THREE.Object3D) => { const out: THREE.Mesh[] = []; o.traverse((c) => { if ((c as THREE.Mesh).isMesh) out.push(c as THREE.Mesh); }); return out; };

/** Shape of the first mesh in a file, for parts that are drawn many times. */
export function useShape(path: string | null): THREE.BufferGeometry | null {
  return useLoaded(path, () => loadModel(path!).then((o) => meshes(o)[0]!.geometry)).data;
}

/** A model file placed in a studio. `skip` leaves out parts by the start of their name. */
export function ModelPart({ path, scale = 1, skip, only }: { path: string; scale?: number; skip?: string; only?: string }) {
  const { data } = useLoaded(path, () => loadModel(path));
  const shown = useMemo(() => {
    if (!data) return null;
    for (const m of meshes(data)) { m.visible = !(skip && m.name.startsWith(skip)) && (!only || m.name.startsWith(only)); m.raycast = () => {}; const mat = m.material as THREE.Material; if (mat.transparent) mat.depthWrite = false; }
    return data;
  }, [data, skip, only]);
  return shown ? <primitive object={shown} scale={scale} /> : null;
}
