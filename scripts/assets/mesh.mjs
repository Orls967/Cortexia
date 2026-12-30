// Small mesh kit for the 3D generators: coloured named parts, common shapes and a dependency-free GLB writer.
import { writeFileSync } from 'node:fs';
import * as THREE from 'three';
import { MeshoptSimplifier } from 'three/examples/jsm/libs/meshopt_simplifier.module.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const V = (p) => new THREE.Vector3(...p);
export const place = (g, p = [0, 0, 0], s = null, rot = null) => { if (s) g.scale(...(Array.isArray(s) ? s : [s, s, s])); if (rot) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot))); g.translate(...p); return g; };
export const ball = (p, r, seg = 12) => place(new THREE.SphereGeometry(1, seg, Math.max(6, Math.round(seg * 0.7))), p, r);
export const box = (p, s, rot) => place(new THREE.BoxGeometry(...s), p, null, rot);
export const ring = (p, R, r, rot = [Math.PI / 2, 0, 0], seg = 28, arc = Math.PI * 2) => place(new THREE.TorusGeometry(R, r, 8, seg, arc), p, null, rot);
/** Cylinder or cone between two points. */
export function rod(a, b, r0, r1 = r0, seg = 8) { const A = V(a), B = V(b), d = B.clone().sub(A), L = d.length() || 1e-6, g = new THREE.CylinderGeometry(r1, r0, L, seg, 1); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.divideScalar(L))); g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); return g; }
export function tube(pts, r, { seg = pts.length * 5, sides = 8, closed = false } = {}) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V), closed, 'catmullrom', 0.5), seg, r, sides, closed); }
/** Helical ribbon (alpha helix) between two points. */
export function helix(a, b, R = 0.23, turns = null, r = 0.09) { const A = V(a), B = V(b), d = B.clone().sub(A), L = d.length(), n = Math.max(2, Math.round((turns ?? L / 0.54))), z = d.clone().divideScalar(L), x = new THREE.Vector3(0, 0, 1).cross(z); if (x.length() < 0.1) x.set(1, 0, 0).cross(z); x.normalize(); const y = z.clone().cross(x), P = []; for (let i = 0; i <= n * 6; i++) { const t = i / (n * 6), th = t * n * 2 * Math.PI; P.push(A.clone().addScaledVector(d, t).addScaledVector(x, R * Math.cos(th)).addScaledVector(y, R * Math.sin(th)).toArray()); } return tube(P, r, { seg: n * 6, sides: 5 }); }
export function lathe(profile, seg = 24, p = [0, 0, 0]) { return place(new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), seg), p); }
/** Extruded outline given as [x, y] points; thickness along z. */
export function slab(points, depth, z = 0, holes = []) { const sh = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y))); for (const h of holes) sh.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y)))); return new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }).translate(0, 0, z); }
export const oval = (cx, cy, rx, ry, n = 40, rot = 0, wob = 0) => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n, k = 1 + wob * Math.sin(5 * a), x = rx * k * Math.cos(a), y = ry * k * Math.sin(a); return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]; });
export const mirror = (g) => { const c = g.clone().scale(-1, 1, 1); if (c.index) { const i = c.index.array; for (let k = 0; k < i.length; k += 3) { const t = i[k]; i[k] = i[k + 1]; i[k + 1] = t; } } else for (const a of Object.values(c.attributes)) { const n = a.itemSize, d = a.array; for (let k = 0; k < a.count; k += 3) for (let q = 0; q < n; q++) { const t = d[k * n + q]; d[k * n + q] = d[(k + 1) * n + q]; d[(k + 1) * n + q] = t; } } return c; };
export const polar = (R, a, y = 0) => [R * Math.cos(a), y, R * Math.sin(a)];
export const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));

export function part(name, color, geoms, { opacity = 1, metal = 0.05, rough = 0.6 } = {}) {
  const list = (Array.isArray(geoms) ? geoms.flat(3) : [geoms]).map((g) => { const c = g.index ? g.toNonIndexed() : g.clone(); if (!c.attributes.normal) c.computeVertexNormals(); for (const k of Object.keys(c.attributes)) if (k !== 'position' && k !== 'normal') c.deleteAttribute(k); return c; });
  let g = list.length === 1 ? list[0] : mergeGeometries(list); g = mergeVertices(g, 1e-5); return { name, color, opacity, metal, rough, g };
}
await MeshoptSimplifier.ready;
/** Light version of the same parts for distant views: about `keep` of the triangles, every part kept. */
export const light = (parts, keep = 0.15, error = 0.02) => parts.map((p) => {
  const idx = Uint32Array.from(p.g.index.array), pos = Float32Array.from(p.g.attributes.position.array), want = Math.max(36, Math.floor((idx.length * keep) / 3) * 3); if (idx.length <= want) return p;
  // normals split vertices at sharp edges; weld by position first so the surface stays closed
  const w = new THREE.BufferGeometry(); w.setAttribute('position', new THREE.BufferAttribute(pos, 3)); w.setIndex(new THREE.BufferAttribute(idx, 1)); const m = mergeVertices(w, 1e-6), P = Float32Array.from(m.attributes.position.array), [out] = MeshoptSimplifier.simplify(Uint32Array.from(m.index.array), P, 3, want, error, []);
  const g = new THREE.BufferGeometry(), map = new Map(), v = [], ix = []; for (const i of out.length ? out : m.index.array) { if (!map.has(i)) { map.set(i, map.size); v.push(P[3 * i], P[3 * i + 1], P[3 * i + 2]); } ix.push(map.get(i)); } g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); return { ...p, g };
});
export const triangles = (parts) => parts.reduce((s, p) => s + p.g.index.count / 3, 0);

export function writeGlb(path, parts, extras) {
  const chunks = [], views = [], acc = [], meshes = [], mats = [], nodes = []; let off = 0;
  const push = (arr, target) => { const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength), pad = (4 - (b.length % 4)) % 4; views.push({ buffer: 0, byteOffset: off, byteLength: b.length, target }); chunks.push(b, Buffer.alloc(pad)); off += b.length + pad; return views.length - 1; };
  parts.forEach((p, i) => {
    const pos = Float32Array.from(p.g.attributes.position.array), nor = Float32Array.from(p.g.attributes.normal.array), n = pos.length / 3, idx = n < 65536 ? Uint16Array.from(p.g.index.array) : Uint32Array.from(p.g.index.array), lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let k = 0; k < pos.length; k++) { if (!Number.isFinite(pos[k])) throw new Error(`${path}: ${p.name} has an invalid vertex`); lo[k % 3] = Math.min(lo[k % 3], pos[k]); hi[k % 3] = Math.max(hi[k % 3], pos[k]); }
    for (let k = 0; k < n; k++) { const L = Math.hypot(nor[3 * k], nor[3 * k + 1], nor[3 * k + 2]); if (L > 1e-6) for (let q = 0; q < 3; q++) nor[3 * k + q] /= L; else { nor[3 * k] = 0; nor[3 * k + 1] = 1; nor[3 * k + 2] = 0; } }
    const a = acc.length; acc.push({ bufferView: push(pos, 34962), componentType: 5126, count: n, type: 'VEC3', min: lo, max: hi }, { bufferView: push(nor, 34962), componentType: 5126, count: n, type: 'VEC3' }, { bufferView: push(idx, 34963), componentType: idx.BYTES_PER_ELEMENT === 2 ? 5123 : 5125, count: idx.length, type: 'SCALAR' });
    const c = new THREE.Color(p.color); mats.push({ name: `${p.name}-material`, pbrMetallicRoughness: { baseColorFactor: [c.r, c.g, c.b, p.opacity].map((v) => +v.toFixed(4)), metallicFactor: p.metal, roughnessFactor: p.rough }, doubleSided: true, ...(p.opacity < 1 ? { alphaMode: 'BLEND' } : {}) });
    meshes.push({ name: p.name, primitives: [{ attributes: { POSITION: a, NORMAL: a + 1 }, indices: a + 2, material: i }] }); nodes.push({ mesh: i, name: p.name });
  });
  const j = { asset: { version: '2.0', generator: 'CORTEXIA scripts/assets', copyright: 'MIT. Educational schematic model, not for clinical use.', extras }, scene: 0, scenes: [{ nodes: nodes.map((_, i) => i) }], nodes, meshes, materials: mats, accessors: acc, bufferViews: views, buffers: [{ byteLength: off }] };
  let t = Buffer.from(JSON.stringify(j)); t = Buffer.concat([t, Buffer.alloc((4 - (t.length % 4)) % 4, 32)]); const bin = Buffer.concat(chunks), head = Buffer.alloc(12), h1 = Buffer.alloc(8), h2 = Buffer.alloc(8);
  head.writeUInt32LE(0x46546c67, 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(28 + t.length + bin.length, 8); h1.writeUInt32LE(t.length, 0); h1.writeUInt32LE(0x4e4f534a, 4); h2.writeUInt32LE(bin.length, 0); h2.writeUInt32LE(0x004e4942, 4);
  writeFileSync(path, Buffer.concat([head, h1, t, h2, bin])); return 28 + t.length + bin.length;
}
