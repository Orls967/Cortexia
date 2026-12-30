// Turns 3D shapes into clean 2D drawings: an orthographic depth buffer, then smooth outlines of every labelled area.
import { r } from './svg.mjs';

/** Draws triangles into a depth buffer. `tris` is a flat list of 9 numbers per triangle in screen space (x, y down, z towards the viewer). */
export class Canvas3 {
  constructor(w, h) { this.w = w; this.h = h; this.z = new Float32Array(w * h).fill(-Infinity); this.id = new Int32Array(w * h).fill(-1); this.data = new Float32Array(w * h * 4); }
  draw(tris, id, extra) {
    const { w, h } = this;
    for (let t = 0; t < tris.length; t += 9) {
      const [ax, ay, az, bx, by, bz, cx, cy, cz] = tris.slice(t, t + 9), D = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy); if (Math.abs(D) < 1e-9) continue;
      const x0 = Math.max(0, Math.floor(Math.min(ax, bx, cx))), x1 = Math.min(w - 1, Math.ceil(Math.max(ax, bx, cx))), y0 = Math.max(0, Math.floor(Math.min(ay, by, cy))), y1 = Math.min(h - 1, Math.ceil(Math.max(ay, by, cy)));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const u = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / D, v = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / D, q = 1 - u - v; if (u < -1e-4 || v < -1e-4 || q < -1e-4) continue;
        const z = u * az + v * bz + q * cz, k = y * w + x; if (z <= this.z[k]) continue;
        this.z[k] = z; this.id[k] = id; if (extra) { const e = (t / 9) * 12; for (let c = 0; c < 4; c++) this.data[k * 4 + c] = u * extra[e + c] + v * extra[e + 4 + c] + q * extra[e + 8 + c]; }
      }
    }
    return this;
  }
}

/** Outlines of all cells for which `test(k)` is true, as one SVG path. Boundaries are smoothed; `k` scales grid cells to output units. */
export function outline(w, h, test, { k = 1, ox = 0, oy = 0, smooth = 3, minCells = 8 } = {}) {
  const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && test(y * w + x), next = new Map(), W = w + 1, add = (a, b) => { const l = next.get(a); if (l) l.push(b); else next.set(a, [b]); };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (on(x, y)) { const a = y * W + x, b = a + 1, c = b + W, d = a + W; if (!on(x, y - 1)) add(a, b); if (!on(x + 1, y)) add(b, c); if (!on(x, y + 1)) add(c, d); if (!on(x - 1, y)) add(d, a); }
  let out = '';
  while (next.size) {
    const start = next.keys().next().value, loop = []; let at = start, from = null;
    do { const l = next.get(at); let i = 0; if (l.length > 1 && from !== null) { const dx = (at % W) - (from % W), dy = Math.floor(at / W) - Math.floor(from / W); i = l.findIndex((b) => { const ex = (b % W) - (at % W), ey = Math.floor(b / W) - Math.floor(at / W); return dx * ey - dy * ex > 0; }); if (i < 0) i = 0; } const b = l.splice(i, 1)[0]; if (!l.length) next.delete(at); loop.push([at % W, Math.floor(at / W)]); from = at; at = b; } while (at !== start && next.has(at));
    let area = 0; for (let i = 0; i < loop.length; i++) { const [a, b] = loop[i], [c, d] = loop[(i + 1) % loop.length]; area += a * d - c * b; } if (Math.abs(area) / 2 < minCells) continue;
    let p = loop; const n = p.length; for (let s = 0; s < smooth; s++) p = p.map((_, i) => { const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n]; return [(a[0] + 2 * b[0] + c[0]) / 4, (a[1] + 2 * b[1] + c[1]) / 4]; });
    const keep = simplify([...p, p[0]], 0.22); if (keep.length < 4) continue;
    out += `M${keep.slice(0, -1).map(([x, y]) => `${r(ox + x * k)} ${r(oy + y * k)}`).join('L')}Z`;
  }
  return out;
}
function simplify(p, tol) { // Douglas-Peucker
  const keep = new Uint8Array(p.length); keep[0] = keep[p.length - 1] = 1; const st = [[0, p.length - 1]]; if (p.length > 4) { const m = p.length >> 1; keep[m] = 1; st.splice(0, 1, [0, m], [m, p.length - 1]); }
  while (st.length) { const [a, b] = st.pop(), [x0, y0] = p[a], dx = p[b][0] - x0, dy = p[b][1] - y0, L = Math.hypot(dx, dy) || 1e-9; let best = tol, at = -1; for (let i = a + 1; i < b; i++) { const d = Math.abs((p[i][0] - x0) * dy - (p[i][1] - y0) * dx) / L; if (d > best) { best = d; at = i; } } if (at > 0) { keep[at] = 1; st.push([a, at], [at, b]); } }
  return p.filter((_, i) => keep[i]);
}

/** Named meshes of a GLB written by mesh.mjs: [{ name, color, opacity, tris (flat xyz) }]. */
export function readGlb(buf) {
  const n = buf.readUInt32LE(12), j = JSON.parse(buf.subarray(20, 20 + n)), bin = buf.subarray(28 + n), get = (i) => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], T = { 5126: Float32Array, 5123: Uint16Array, 5125: Uint32Array }[a.componentType], c = a.count * (a.type === 'VEC3' ? 3 : 1), o = (v.byteOffset ?? 0) + (a.byteOffset ?? 0); return new T(bin.buffer.slice(bin.byteOffset + o, bin.byteOffset + o + c * T.BYTES_PER_ELEMENT)); };
  return j.nodes.filter((x) => x.mesh !== undefined).map((x) => { const p = j.meshes[x.mesh].primitives[0], P = get(p.attributes.POSITION), I = get(p.indices), m = j.materials[p.material].pbrMetallicRoughness.baseColorFactor, tris = new Float32Array(I.length * 3); for (let i = 0; i < I.length; i++) for (let c = 0; c < 3; c++) tris[i * 3 + c] = P[I[i] * 3 + c]; const hex = (v) => Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)).toString(16).padStart(2, '0'); return { name: x.name, color: `#${m.slice(0, 3).map(hex).join('')}`, opacity: m[3], tris, extras: j.asset.extras }; });
}
