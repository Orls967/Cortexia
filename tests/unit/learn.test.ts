import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { LEARN_TOPICS } from '../../src/data/learnTopics';
import { CHART_TITLE } from '../../src/modules/m13-learn/chartTitles';
import { dueCards, isoDay, judge, readNumber, review } from '../../src/modules/m13-learn/practice';
import { configWith } from '../../src/kernels/core/config';
import { MODELS } from '../../src/kernels/models';
// @ts-expect-error plain script without types
import { PAGES } from '../../scripts/route-meta.mjs';

const A = join(__dirname, '../../public/assets'), json = (p: string) => JSON.parse(readFileSync(join(A, p), 'utf8'));
const ids = new Set((JSON.parse(readFileSync(join(__dirname, '../../public/data/index.json'), 'utf8')).entities as [string][]).map((e) => e[0]));

describe('learning material', () => {
  it('gives every topic its files, its page and its menu entry', () => {
    for (const t of LEARN_TOPICS) {
      for (const f of [`quizzes/quiz-${t.id}.json`, `flashcards/json/deck-${t.id}.json`, `flashcards/anki-tsv/deck-${t.id}.tsv`, `worksheets/${t.worksheet}.pdf`, `worksheets/${t.worksheet}.svg`, ...t.charts.map((c) => `posters/wall-charts/${c}.svg`), ...t.tracks.flatMap((k) => ['undergrad', 'graduate', 'research'].map((l) => `curriculum/problem-sets/pset-${k}-${l}.json`))]) expect(existsSync(join(A, f)), f).toBe(true);
      const page = (PAGES as string[][]).find((p) => p[0] === `learn/${t.id}`);
      expect(page?.[1]).toBe(`Learn: ${t.title}`);
      expect(existsSync(join(A, page![3]!)), page![3]).toBe(true);
    }
    expect(readdirSync(join(A, 'posters/wall-charts')).sort()).toEqual(Object.keys(CHART_TITLE).map((c) => `${c}.svg`).sort());
  });

  it('has quizzes with four different answers, spread evenly over the positions', () => {
    const places = [0, 0, 0, 0]; let longest = 0, n = 0;
    for (const f of readdirSync(join(A, 'quizzes'))) for (const q of json(`quizzes/${f}`).questions) {
      expect(new Set(q.options).size).toBe(4);
      for (const id of [...q.linkedEntities, ...q.references]) expect(ids.has(id), `${f}: ${id}`).toBe(true);
      places[q.correctIndex]!++; n++;
      if (q.options.every((o: string, i: number) => i === q.correctIndex || o.length < q.options[q.correctIndex].length)) longest++;
    }
    expect(n).toBe(90);
    expect(Math.max(...places) - Math.min(...places)).toBeLessThanOrEqual(1);
    // Picking the longest answer must not be a way to pass.
    expect(longest / n).toBeLessThan(0.35);
  });

  it('has flashcards with an answer and valid links', () => {
    for (const t of LEARN_TOPICS) for (const c of json(`flashcards/json/deck-${t.id}.json`).cards) {
      expect(c.front.length > 5 && c.back.length > 3, c.cardId).toBe(true);
      if (c.entityId) expect(ids.has(c.entityId), c.entityId).toBe(true);
    }
  });

  it('has problems whose preset exists and whose answer is a number', () => {
    for (const f of readdirSync(join(A, 'curriculum/problem-sets'))) for (const p of json(`curriculum/problem-sets/${f}`).problems) {
      if (p.modelId) { const m = MODELS.find((x) => x.id === p.modelId); expect(m, p.modelId).toBeDefined(); if (p.preset) expect(m!.presets.some((q) => q.label === p.preset), p.preset).toBe(true); }
      if (p.answer === undefined) expect(p.goodAnswer.length).toBeGreaterThan(1); else expect(judge(p.answer, p.answer, p.tolerance)).toBe('right');
    }
  });

  it('gives the same answer when a model is run again', () => {
    const p = json('curriculum/problem-sets/pset-track-05-plasticity-research.json').problems[0], m = MODELS.find((x) => x.id === 'MODEL-024')!;
    const change = (dt: number) => m.run(configWith(m, { params: { ...m.presets[0]!.params, delta_t: dt } })).metrics.weightChangePct!;
    expect(judge(change(40) / change(10), p.answer, p.tolerance)).toBe('right');
  });
});

describe('practice rules', () => {
  const day = new Date(2026, 0, 30);
  it('brings a known card back later and an unknown card at once', () => {
    const one = review(undefined, true, day), two = review(one, true, day);
    expect(one).toEqual({ box: 1, due: '2026-01-31' });
    expect(two).toEqual({ box: 2, due: '2026-02-02' });
    expect(review(two, false, day)).toEqual({ box: 0, due: isoDay(day) });
    expect(dueCards(['a', 'b', 'c'], { a: two, b: review(two, false, day) }, day)).toEqual(['b', 'c']);
  });
  it('reads numbers with a comma, a unit or a minus sign', () => {
    expect([readNumber('0,5'), readNumber('-12.5 mV'), readNumber('−3'), readNumber('1.2e-3'), readNumber('.5'), readNumber('abc'), readNumber('')]).toEqual([0.5, -12.5, -3, 0.0012, 0.5, null, null]);
  });
  it('says whether an answer is too high or too low', () => { expect([judge(10, 10.2, 0.3), judge(11, 10, 0.3), judge(9, 10, 0.3)]).toEqual(['right', 'high', 'low']); });
});
