// Rules behind the Learn pages: when a flashcard comes back and whether a calculated answer is right. No React here, so tests can call it.
export interface CardState { box: number; due: string }

/** Days until a card returns. A known card moves one box up, an unknown card starts again. */
export const BOX_DAYS = [0, 1, 3, 7, 16, 35] as const;
export const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function review(state: CardState | undefined, known: boolean, today: Date): CardState {
  const box = known ? Math.min((state?.box ?? 0) + 1, BOX_DAYS.length - 1) : 0, due = new Date(today);
  due.setDate(due.getDate() + BOX_DAYS[box]!);
  return { box, due: isoDay(due) };
}

/** Cards to show today, new ones after the ones that are due. */
export function dueCards(ids: string[], states: Record<string, CardState>, today: Date): string[] {
  const day = isoDay(today), seen = ids.filter((id) => states[id] && states[id]!.due <= day).sort((a, b) => states[a]!.box - states[b]!.box);
  return [...seen, ...ids.filter((id) => !states[id])];
}

/** Reads "0,5", "-12.5 mV" and "1.2e-3". Returns null when there is no number. */
export function readNumber(text: string): number | null {
  const m = /^\s*([+\-−]?\d*[.,]?\d+(?:e[+\-−]?\d+)?)/i.exec(text.replace(/\s(?=\d{3}\b)/g, ''));
  if (!m) return null;
  const v = Number(m[1]!.replace(',', '.').replace(/−/g, '-'));
  return Number.isFinite(v) ? v : null;
}

export function judge(value: number, answer: number, tolerance: number): 'right' | 'high' | 'low' {
  if (Math.abs(value - answer) <= tolerance + 1e-9 * Math.abs(answer)) return 'right';
  return value > answer ? 'high' : 'low';
}
