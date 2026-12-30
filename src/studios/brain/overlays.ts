// Extra layers for Studio A that load only when the reader asks for them: surface maps, vessels and fibre bundles.
import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { assetUrl } from '../../data/assets';
import { MM } from './brainGeometry';

export const SURFACE_MAPS: [id: string, name: string][] = [
  ['map-functional-gradient-g1', 'Gradient: senses to thought'], ['map-myelin-t1w-t2w-ratio', 'Myelin'], ['map-cortical-thickness-mm', 'Thickness'], ['map-sulcal-depth-curv', 'Fold depth'],
  ['map-allometric-scaling', 'Growth with brain size'], ['map-cbf-perfusion', 'Blood flow'], ['map-metabolic-cmrglc', 'Glucose use'], ['map-cmro2-oxygen', 'Oxygen use'],
  ['map-ampar-receptor-density', 'AMPA receptors'], ['map-gaba-a-receptor-density', 'GABA-A receptors'], ['map-5ht2a-serotonin-density', 'Serotonin 5-HT2A receptors'], ['map-d1-dopamine-density', 'Dopamine D1 receptors'],
];

/** Cut presets in assets/config/studios. */
export const CLIPS: [id: string, name: string][] = [
  ['clip-mid-sagittal', 'Middle of the brain'], ['clip-cortex-hemisphere-split', 'Left hemisphere only'], ['clip-coronal-hippocampus', 'Frontal, through the hippocampus'], ['clip-axial-basal-ganglia', 'Horizontal, through the basal ganglia'], ['clip-quadrant-cutaway', 'Front right corner'], ['clip-brainstem-reveal', 'In front of the brainstem'], ['clip-ventricle-window', 'Above the ventricles'],
];

const vessel = (f: string) => `models/studio-a/vasculature/vasc-${f}.glb`;
const tract = (f: string) => `samples/tractography/tract-${f}.streamlines.json`;
export type OverlayId = 'arteries' | 'willis' | 'veins' | 'callosum' | 'projection' | 'association' | 'limbic' | 'cerebellar';
export const OVERLAYS: { id: OverlayId; name: string; files: string[] }[] = [
  { id: 'arteries', name: 'Arteries of the hemispheres', files: ['aca-territory', 'mca-territory', 'pca-territory'].map(vessel) },
  { id: 'willis', name: 'Arterial circle and brainstem arteries', files: ['circle-of-willis', 'vertebrobasilar-system'].map(vessel) },
  { id: 'veins', name: 'Venous sinuses', files: [vessel('dural-venous-sinuses')] },
  { id: 'callosum', name: 'Fibres: corpus callosum', files: ['corpus-callosum-genu', 'corpus-callosum-body', 'corpus-callosum-splenium'].map(tract) },
  { id: 'projection', name: 'Fibres: to and from the cortex', files: ['corticospinal-lh', 'corticospinal-rh', 'anterior-thalamic-radiation', 'optic-radiation'].map(tract) },
  { id: 'association', name: 'Fibres: between areas', files: ['arcuate-fasciculus-lh', 'arcuate-fasciculus-rh', 'slf-superior-longitudinal', 'ilf-inferior-longitudinal', 'ifof-inferior-fronto-occipital', 'uncinate-fasciculus'].map(tract) },
  { id: 'limbic', name: 'Fibres: fornix and cingulum', files: ['fornix-bilateral', 'cingulum-bundle'].map(tract) },
  { id: 'cerebellar', name: 'Fibres: cerebellar peduncles', files: [tract('cerebellar-peduncles')] },
];

export function useSurfaceMap(id: string): THREE.Texture | null {
  const [state, setState] = useState<{ id: string; texture: THREE.Texture } | null>(null);
  useEffect(() => {
    if (!id) return;
    let live = true, loaded: THREE.Texture | null = null;
    new THREE.TextureLoader().loadAsync(assetUrl(`textures/cortical-maps/${id}.png`)).then((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = THREE.RepeatWrapping;
      loaded = t;
      if (live) setState({ id, texture: t }); else t.dispose();
    }).catch(() => {});
    return () => { live = false; loaded?.dispose(); };
  }, [id]);
  return id && state?.id === id ? state.texture : null;
}

/** The files use the coordinates of the studio (x right, y up, z back), in metres (GLB) or millimetres (fibres). */
export function useOverlay(id: OverlayId | ''): THREE.Object3D | null {
  const [state, setState] = useState<{ id: OverlayId; object: THREE.Object3D } | null>(null);
  useEffect(() => {
    const def = OVERLAYS.find((o) => o.id === id);
    if (!def) return;
    let live = true, group: THREE.Group | null = null, free: ((o: THREE.Object3D) => void) | null = null;
    import('../../components/media/three/loadModel').then(async ({ loadModel, disposeObject }) => {
      free = disposeObject;
      const parts = await Promise.all(def.files.map(loadModel));
      group = new THREE.Group();
      for (const p of parts) {
        p.scale.setScalar(MM * (p.userData.unitMetres as number) * 1000);
        // The studio draws its own cortex and brainstem; territories would hide the vessels.
        for (const extra of p.children.filter((c) => /context-cortex|territory|brainstem/.test(c.name))) { p.remove(extra); disposeObject(extra); }
        p.traverse((c) => { c.raycast = () => null; });
        group.add(p);
      }
      if (live) setState({ id: def.id, object: group }); else disposeObject(group);
    }).catch(() => {});
    return () => { live = false; if (group && free) free(group); };
  }, [id]);
  return id && state?.id === id ? state.object : null;
}
