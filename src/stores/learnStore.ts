// Progress on the Learn pages. It stays in this browser.
import { create } from 'zustand';
import { review, type CardState } from '../modules/m13-learn/practice';

export interface QuizResult { best: number; total: number }
interface Saved { quiz: Record<string, QuizResult>; cards: Record<string, CardState> }
interface LearnState extends Saved {
  saveQuiz: (topic: string, right: number, total: number) => void;
  rateCard: (id: string, known: boolean) => void;
  reset: () => void;
}

const KEY = 'cortexia-learn', EMPTY: Saved = { quiz: {}, cards: {} };
function read(): Saved {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Saved> | null;
    return { quiz: v?.quiz ?? {}, cards: v?.cards ?? {} };
  } catch { return EMPTY; }
}
const write = (s: Saved) => { try { localStorage.setItem(KEY, JSON.stringify({ quiz: s.quiz, cards: s.cards })); } catch { /* private mode: progress lasts for this visit */ } };

export const useLearnStore = create<LearnState>((set, get) => ({
  ...read(),
  saveQuiz: (topic, right, total) => { set((s) => ({ quiz: { ...s.quiz, [topic]: { best: Math.max(right, s.quiz[topic]?.best ?? 0), total } } })); write(get()); },
  rateCard: (id, known) => { set((s) => ({ cards: { ...s.cards, [id]: review(s.cards[id], known, new Date()) } })); write(get()); },
  reset: () => { set(EMPTY); write(EMPTY); },
}));
