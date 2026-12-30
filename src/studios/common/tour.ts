import * as THREE from 'three';

/** Files in assets/config/studios, written by scripts/assets/gen-studio-config.mjs. */
export interface StudioTour {
  tourId: string; title: string; durationSec: number; setup: Record<string, unknown>;
  keyframes: { timeSec: number; position: [number, number, number]; lookAt: [number, number, number]; caption: string }[];
}
export interface StudioClip { presetId: string; title: string; view: string; cut: { x?: number; y?: number; z?: number }; corner: boolean; planeNormal: [number, number, number]; planeConstant: number }
interface RigLight { type: string; color?: string; skyColor?: string; groundColor?: string; intensity: number; position?: [number, number, number] }
export interface LightingRig { background: string; toneMappingExposure: number; lights: RigLight[] }

export const TOURS: Record<string, [id: string, title: string][]> = {
  A: [['whole-brain-lobes', 'Around the lobes'], ['medial-callosum-sagittal', 'Cut through the middle'], ['limbic-hippocampus-amygdala', 'Memory and emotion'], ['subcortical-basal-ganglia', 'Basal ganglia and thalamus'], ['brainstem-cranial-nerves', 'Brainstem and nerves'], ['tractography-dti-bundles', 'Fibre bundles'], ['multiscale-l7-to-l1', 'From brain to nucleus']],
  B: [['pyramidal-soma-to-ais', 'From dendrite to axon'], ['myelin-node-of-ranvier', 'Myelin and nodes'], ['dendritic-spine-closeup', 'Dendritic spines']],
  C: [['tripartite-synapse-cleft', 'Three-part synapse'], ['snare-vesicle-fusion', 'Release of a vesicle'], ['nmda-mg-pore-flythrough', 'NMDA and magnesium'], ['nav16-voltage-sensor', 'Voltage-gated channels']],
  D: [['dk68-connectome-orbit', 'Around the connectome'], ['rsn-dmn-dan-switch', 'Two alternating networks']],
};
export const LIGHTING: Record<string, string> = { A: 'lighting-studio-a-brain', B: 'lighting-studio-b-cellular', C: 'lighting-studio-c-synaptic', D: 'lighting-studio-d-network' };

/** Used until the file has loaded, and in viewers without a studio. */
export const DEFAULT_RIG: LightingRig = {
  background: '#080d17', toneMappingExposure: 1.15,
  lights: [
    { type: 'AmbientLight', color: '#ffffff', intensity: 0.65 },
    { type: 'DirectionalLight', color: '#f8fafc', intensity: 1.45, position: [12, 16, -10] },
    { type: 'DirectionalLight', color: '#7dd3fc', intensity: 0.7, position: [-12, 6, 12] },
    { type: 'DirectionalLight', color: '#a855f7', intensity: 0.45, position: [0, -10, -12] },
    { type: 'HemisphereLight', skyColor: '#bae6fd', groundColor: '#0f172a', intensity: 0.55 },
  ],
};

export interface TourPath { at: (t: number, position: THREE.Vector3, target: THREE.Vector3) => void; stop: (t: number) => number; end: number }

/** Smooth camera path through the stops. With reduced motion the camera jumps from stop to stop. */
export function tourPath(tour: StudioTour, reducedMotion: boolean): TourPath {
  const k = tour.keyframes, end = k[k.length - 1]!.timeSec + 5;
  const stop = (t: number) => { let i = 0; while (i + 1 < k.length && k[i + 1]!.timeSec <= t) i++; return i; };
  const p = new THREE.CatmullRomCurve3(k.map((f) => new THREE.Vector3(...f.position)));
  const q = new THREE.CatmullRomCurve3(k.map((f) => new THREE.Vector3(...f.lookAt)));
  return {
    end, stop,
    at: (t, position, target) => {
      const i = stop(t), next = k[i + 1];
      // The camera rests for the first part of each stop so that the caption can be read.
      const f = next && !reducedMotion ? THREE.MathUtils.smoothstep((t - k[i]!.timeSec) / (next.timeSec - k[i]!.timeSec), 0.35, 1) : 0;
      const u = Math.min(1, (i + f) / (k.length - 1));
      p.getPoint(u, position); q.getPoint(u, target);
    },
  };
}
