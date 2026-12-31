// Steady voltage in a passive tree with sealed ends and constant current at the root (Rall). Every sample of an SWC file is one cylinder to its parent.
export interface SwcNode { type: number; x: number; y: number; z: number; r: number; parent: number }

/** Reads an SWC file. Parents are returned as array indices, -1 for the root; a parent always comes before its children. */
export function parseSwc(text: string): SwcNode[] {
  const rows = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l) => l.split(/\s+/).map(Number));
  const at = new Map(rows.map((r, i) => [r[0]!, i]));
  return rows.map(([, type, x, y, z, r, p], i) => {
    const parent = p === -1 ? -1 : at.get(p!) ?? NaN;
    if (!(parent < i)) throw new Error('This SWC file has a loop or a missing parent: every point must come after its parent.');
    return { type: type!, x: x!, y: y!, z: z!, r: r!, parent };
  });
}

export interface TreeResult { /** Voltage relative to the root, 0 to 1. */ v: Float64Array; /** Path distance to the root in µm. */ path: Float64Array; /** Input resistance at the root in MΩ. */ inputMOhm: number }

/** Rm in kΩ·cm², Ri in Ω·cm, lengths and radii in µm. */
export function steadyTree(nodes: SwcNode[], rmKOhmCm2: number, riOhmCm: number): TreeResult {
  const n = nodes.length, load = new Float64Array(n), v = new Float64Array(n), path = new Float64Array(n), lam = new Float64Array(n), len = new Float64Array(n), gInf = new Float64Array(n);
  const rm = rmKOhmCm2 * 1000;
  for (let i = 0; i < n; i++) {
    const a = nodes[i]!;
    if (a.parent < 0) { load[i] = (4 * Math.PI * (a.r * 1e-4) ** 2) / rm; continue; }
    const b = nodes[a.parent]!, rootward = b.parent < 0 ? a.r : (a.r + b.r) / 2, rad = rootward * 1e-4;
    len[i] = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) * 1e-4;
    lam[i] = Math.sqrt((rad / 2) * (rm / riOhmCm));
    gInf[i] = (Math.PI * rad * rad) / (riOhmCm * lam[i]!);
    path[i] = path[a.parent]! + len[i]! * 1e4;
  }
  // From the tips to the root: what each cylinder looks like from its near end.
  for (let i = n - 1; i > 0; i--) {
    const T = Math.tanh(len[i]! / lam[i]!), g = gInf[i]!, gl = load[i]!;
    load[nodes[i]!.parent]! += (g * (gl + g * T)) / (g + gl * T);
  }
  v[0] = 1;
  for (let i = 1; i < n; i++) { const L = len[i]! / lam[i]!; v[i] = v[nodes[i]!.parent]! / (Math.cosh(L) + (load[i]! / gInf[i]!) * Math.sinh(L)); }
  return { v, path, inputMOhm: 1e-6 / load[0]! };
}
