/** Screens of the 11 short tasks as plain shapes. The task player and the figure generator (gen-systems.mjs) draw the same ones. */
export interface Shape { el: 'rect' | 'circle' | 'path' | 'text'; a: Record<string, string | number>; text?: string }
export interface TaskScreen { k: 'fix' | 'blank' | 'text' | 'cue' | 'target' | 'dots' | 'mask' | 'squares' | 'places' | 'discs' | 'arms' | 'outcome'; ms: number; respond?: boolean; t?: string; c?: string; s?: number; dir?: number; coh?: number; seed?: number; items?: [number, number, string][]; at?: number; shape?: boolean; win?: boolean }
export interface TaskOption { id: string; key: string; label: string }
export interface TaskTrial { trial: number; condition: string; screens: TaskScreen[]; answer: string | null; rewards?: Record<string, number>; synthetic: { rtMs: number; choice: string; correct: boolean | null } | null }
export interface TaskMeasure { type: 'rt' | 'correct' | 'choice' | 'rating'; option?: string; label: string }
export interface TaskFile { cognitiveEntityId: string; paradigm: string; question: string; instruction: string; finding: string; classicStudy: string; provenance: string; generator: string; measure: TaskMeasure; conditions: { id: string; label: string }[]; options: TaskOption[]; demoTrials: number; trialCount: number; trials: TaskTrial[] }

export const SCREEN = { w: 320, h: 200 };
const INK = '#e2e8f0', SOFT = '#64748b', X = SCREEN.w / 2, Y = SCREEN.h / 2;
/** Repeatable pseudo-random number between 0 and 1. */
const rnd = (seed: number, i: number) => { const v = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453; return v - Math.floor(v); };
const box = (x: number, on = false): Shape => ({ el: 'rect', a: { x: x - 24, y: Y - 24, width: 48, height: 48, fill: 'none', stroke: on ? INK : SOFT, strokeWidth: 2, rx: 4 } });
const word = (t: string, x: number, y: number, size: number, fill = INK): Shape => ({ el: 'text', a: { x, y: y + size * 0.35, fill, fontSize: size, fontWeight: 600, textAnchor: 'middle' }, text: t });

export function shapesOf(s: TaskScreen, frame = 0): Shape[] {
  if (s.k === 'fix') return [{ el: 'path', a: { d: `M${X - 9} ${Y}H${X + 9}M${X} ${Y - 9}V${Y + 9}`, stroke: INK, strokeWidth: 2.5 } }];
  if (s.k === 'text') return (s.t ?? '').split('\n').map((l, i, all) => word(l, X, Y + (i - (all.length - 1) / 2) * (s.s ?? 34) * 1.3, s.s ?? 34, s.c));
  if (s.k === 'cue') { const d = s.dir ?? 1; return [box(60), box(260), { el: 'path', a: { d: `M${X - 26 * d} ${Y}H${X + 18 * d}M${X + 8 * d} ${Y - 11}L${X + 22 * d} ${Y}L${X + 8 * d} ${Y + 11}`, stroke: INK, strokeWidth: 4, fill: 'none', strokeLinejoin: 'round' } }]; }
  if (s.k === 'target') return [box(60), box(260), { el: 'circle', a: { cx: (s.dir ?? 1) < 0 ? 60 : 260, cy: Y, r: 11, fill: '#fbbf24' } }, ...shapesOf({ k: 'fix', ms: 0 })];
  if (s.k === 'dots') {
    const out: Shape[] = [{ el: 'circle', a: { cx: X, cy: Y, r: 84, fill: 'none', stroke: '#1e293b', strokeWidth: 2 } }], seed = s.seed ?? 1, n = 90, moving = Math.round(n * (s.coh ?? 0));
    for (let i = 0; i < n; i++) {
      // Signal dots drift together; the others jump to a new place every fourth frame.
      const jump = i < moving ? 0 : Math.floor(frame / 4), step = i < moving ? (s.dir ?? 1) * frame * 2.4 : 0;
      const x = ((((rnd(seed + jump * 17, i) * 164 + step) % 164) + 164) % 164) - 82, y = rnd(seed + jump * 29 + 5, i) * 164 - 82;
      if (x * x + y * y < 80 * 80) out.push({ el: 'circle', a: { cx: +(X + x).toFixed(1), cy: +(Y + y).toFixed(1), r: 2, fill: INK } });
    }
    return out;
  }
  if (s.k === 'mask') return Array.from({ length: 7 }, (_, i) => word('#&%8@3$'[(i + (s.seed ?? 0)) % 7]!, X + (i - 3) * 15, Y + (rnd(s.seed ?? 1, i) - 0.5) * 16, 34, SOFT));
  if (s.k === 'squares') return (s.items ?? []).map(([x, y, c]) => ({ el: 'rect' as const, a: { x: x - 14, y: y - 14, width: 28, height: 28, rx: 2, fill: c } }));
  if (s.k === 'places') return [0, 1, 2, 3].map((i) => ({ el: 'rect' as const, a: { x: 34 + i * 66, y: Y - 26, width: 54, height: 52, rx: 6, fill: i === s.at ? '#38bdf8' : 'none', stroke: SOFT, strokeWidth: 2 } }));
  if (s.k === 'discs') return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => {
    // Three quarters of a disc. The gaps face the centre when the discs form a shape, and turn away when they do not.
    const cx = X + sx! * 46, cy = Y + sy! * 46, turn = s.shape ? 0 : [90, 180, 90, 180][i]!, start = Math.atan2(-sy!, -sx!) + Math.PI / 4 + (turn * Math.PI) / 180, p = (a: number) => `${(cx + 26 * Math.cos(a)).toFixed(1)} ${(cy + 26 * Math.sin(a)).toFixed(1)}`;
    return { el: 'path' as const, a: { d: `M${cx} ${cy}L${p(start)}A26 26 0 1 1 ${p(start - Math.PI / 2)}Z`, fill: INK } };
  });
  if (s.k === 'arms') return [-1, 1].flatMap((d) => [{ el: 'rect' as const, a: { x: X + d * 66 - 40, y: Y - 48, width: 80, height: 96, rx: 10, fill: d < 0 ? '#1d4ed8' : '#b45309', stroke: s.dir === d ? INK : 'none', strokeWidth: 4 } }, word(d < 0 ? 'Left' : 'Right', X + d * 66, Y, 18, '#ffffff')]);
  if (s.k === 'outcome') return [word(s.win ? '+1 point' : 'Nothing', X, Y, 28, s.win ? '#4ade80' : '#94a3b8')];
  return [];
}
