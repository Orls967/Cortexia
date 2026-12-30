import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, type RefObject } from 'react';
import * as THREE from 'three';
import { assetUrl } from '../../data/assets';

const UNITS: [size: number, name: string][] = [[1, 'm'], [1e-2, 'cm'], [1e-3, 'mm'], [1e-6, 'µm'], [1e-9, 'nm'], [1e-10, 'Å']];

/** Largest 1-2-5 length that is at most `metres`, with its label. */
export function niceLength(metres: number): { metres: number; label: string } {
  const power = 10 ** Math.floor(Math.log10(metres)), lead = metres / power;
  const m = (lead >= 5 ? 5 : lead >= 2 ? 2 : 1) * power;
  const [size, name] = UNITS.find(([s]) => m >= s * 0.999) ?? UNITS[UNITS.length - 1]!;
  return { metres: m, label: `${Number((m / size).toPrecision(3))} ${name}` };
}

/** Updates the scale bar (true at the distance of the orbit centre) and the anatomical axes on every frame. */
export function HudProbe({ hudRef, target, metresPerUnit }: { hudRef: RefObject<HTMLDivElement | null>; target: [number, number, number]; metresPerUnit?: number | undefined }) {
  const { camera, size } = useThree();
  const work = useMemo(() => ({ t: new THREE.Vector3(), v: new THREE.Vector3(), q: new THREE.Quaternion() }), []);
  useFrame(() => {
    const root = hudRef.current;
    if (!root) return;
    const bar = root.querySelector<HTMLElement>('[data-hud="bar"]'), label = root.querySelector('[data-hud="label"]'), axes = root.querySelector('[data-hud="axes"]');
    if (metresPerUnit && bar && label) {
      const cam = camera as THREE.PerspectiveCamera;
      const distance = cam.position.distanceTo(work.t.set(...target));
      const unitsPerPixel = (2 * Math.tan((cam.fov * Math.PI) / 360) * distance) / size.height;
      const nice = niceLength(130 * unitsPerPixel * metresPerUnit);
      bar.style.width = `${(nice.metres / metresPerUnit / unitsPerPixel).toFixed(1)}px`;
      if (label.textContent !== nice.label) label.textContent = nice.label;
    }
    if (axes) {
      work.q.copy(camera.quaternion).invert();
      for (const el of axes.children as HTMLCollectionOf<HTMLElement>) {
        const [x, y, z] = el.dataset.dir!.split(',').map(Number) as [number, number, number];
        work.v.set(x, y, z).applyQuaternion(work.q);
        el.style.transform = `translate(${(work.v.x * 24).toFixed(1)}px, ${(-work.v.y * 24).toFixed(1)}px)`;
        el.style.opacity = work.v.z < -0.3 ? '0.45' : '1';
      }
    }
  });
  return null;
}

// World frame of the brain scenes: +x right, +y superior, −z anterior.
const AXES = [['R', '1,0,0'], ['L', '-1,0,0'], ['S', '0,1,0'], ['I', '0,-1,0'], ['A', '0,0,-1'], ['P', '0,0,1']] as const;

export function ViewportHud({ hudRef, metresPerUnit, anatomical }: { hudRef: RefObject<HTMLDivElement | null>; metresPerUnit?: number | undefined; anatomical: boolean }) {
  const art = !metresPerUnit ? 'mm' : metresPerUnit > 5e-4 ? 'mm' : metresPerUnit > 5e-8 ? 'um' : 'nm';
  return (
    <div className="cx-hud" aria-hidden="true" ref={hudRef}>
      {anatomical && <div className="cx-hud-axes" data-hud="axes">{AXES.map(([l, d]) => <span key={l} data-dir={d}>{l}</span>)}</div>}
      {metresPerUnit && (
        <div className="cx-hud-scale">
          <span data-hud="label" className="tabular" />
          <div data-hud="bar" style={{ backgroundImage: `url("${assetUrl(`hud/scalebar-${art}.svg`)}")` }} />
        </div>
      )}
    </div>
  );
}
