/* global window, document */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
const { files, cols, S } = window.sheet, grid = document.getElementById('g'), r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }), loader = new GLTFLoader();
grid.style.gridTemplateColumns = `repeat(${cols}, ${S}px)`; r.setSize(S, S);
for (const f of files) {
  const { scene } = await loader.loadAsync(`/public/assets/${f}`), s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 0.01, 100), b = new THREE.Box3().setFromObject(scene), c = b.getCenter(new THREE.Vector3()), k = 2 / b.getSize(new THREE.Vector3()).length();
  scene.position.copy(c).multiplyScalar(-k); scene.scale.setScalar(k); s.add(scene, new THREE.HemisphereLight('#ffffff', '#334155', 2.2)); const d = new THREE.DirectionalLight('#ffffff', 2); d.position.set(2, 3, 4); s.add(d); s.background = new THREE.Color('#0b1220'); cam.position.set(1.5, 0.9, 2.7); cam.lookAt(0, 0, 0); r.render(s, cam);
  const e = document.createElement('div'), im = new window.Image(); im.src = r.domElement.toDataURL(); await im.decode(); im.style.display = 'block'; e.append(im); const t = document.createElement('div'); t.textContent = f.split('/').pop(); t.style.cssText = 'color:#cbd5e1;font:12px sans-serif;height:18px;padding-left:6px'; e.append(t); grid.append(e);
}
window.done = true;
