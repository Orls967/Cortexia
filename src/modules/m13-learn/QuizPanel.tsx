import { useState } from 'react';
import { NamedRef } from '../../components/ui/NamedRef';
import { useLoaded } from '../../components/media/useLoaded';
import { loadAssetJson } from '../../data/assets';
import { useLearnStore } from '../../stores/learnStore';

interface Question { id: string; difficulty: string; stem: string; options: string[]; correctIndex: number; rationale: string; linkedEntities: string[]; references: string[] }
interface QuizFile { questions: Question[]; passingScore: number }

/** One question at a time. The explanation follows every answer, right or wrong. */
export function QuizPanel({ topic }: { topic: string }) {
  const { data, error } = useLoaded(`quiz:${topic}`, () => loadAssetJson<QuizFile>(`quizzes/quiz-${topic}.json`));
  const [at, setAt] = useState(0), [answers, setAnswers] = useState<number[]>([]);
  const save = useLearnStore((s) => s.saveQuiz), best = useLearnStore((s) => s.quiz[topic]);
  if (error) return <p className="cx-banner cx-banner-rose" role="alert">{error}</p>;
  if (!data) return <p className="cx-note">Loading the quiz…</p>;
  const total = data.questions.length, right = answers.filter((a, i) => a === data.questions[i]!.correctIndex).length, q = data.questions[at];

  if (!q) {
    const passed = right / total >= data.passingScore;
    return (
      <section className="cx-card cx-learn-panel" aria-label="Quiz result">
        <h2>{right} of {total} right</h2>
        <p>{passed ? 'Well done. You know the main ideas of this topic.' : 'Look at the questions below again, then try once more.'}{best && best.best > right ? ` Your best result is ${best.best} of ${best.total}.` : ''}</p>
        <ol className="cx-learn-review">
          {data.questions.map((x, i) => <li key={x.id}><strong>{answers[i] === x.correctIndex ? '✓ Right' : '✗ Wrong'}:</strong> {x.stem} {answers[i] !== x.correctIndex && <><br />Answer: {x.options[x.correctIndex]}. {x.rationale}</>}</li>)}
        </ol>
        <div><button type="button" className="cx-btn cx-btn-primary" onClick={() => { setAt(0); setAnswers([]); }}>Try again</button></div>
      </section>
    );
  }
  const picked = answers[at], done = picked !== undefined;
  return (
    <section className="cx-card cx-learn-panel" aria-label="Quiz">
      <p className="cx-note">Question {at + 1} of {total}, {q.difficulty}{best ? `. Best result so far: ${best.best} of ${best.total}` : ''}</p>
      <progress value={at + (done ? 1 : 0)} max={total} aria-label="Quiz progress" />
      <h2 id="quiz-question">{q.stem}</h2>
      <div className="cx-learn-options" role="group" aria-labelledby="quiz-question">
        {q.options.map((o, i) => (
          <button key={o} type="button" aria-disabled={done} data-state={!done ? undefined : i === q.correctIndex ? 'right' : i === picked ? 'wrong' : 'other'} className="cx-learn-option"
            onClick={() => { if (!done) setAnswers([...answers, i]); }}>
            <span aria-hidden="true">{done && i === q.correctIndex ? '✓' : done && i === picked ? '✗' : 'ABCD'[i]}</span>{o}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {done && (
          <div className={`cx-banner ${picked === q.correctIndex ? 'cx-banner-emerald' : 'cx-banner-amber'}`}>
            <strong>{picked === q.correctIndex ? 'Right.' : `Not quite. The answer is “${q.options[q.correctIndex]}”.`}</strong> {q.rationale}
          </div>
        )}
      </div>
      {done && (
        <>
          <div className="cx-library-groups"><span className="cx-note">Read more:</span>{[...q.linkedEntities, ...q.references].map((id) => <NamedRef key={id} id={id} />)}</div>
          <div><button type="button" className="cx-btn cx-btn-primary" onClick={() => { if (at + 1 === total) save(topic, right, total); setAt(at + 1); }}>{at + 1 === total ? 'See the result' : 'Next question'}</button></div>
        </>
      )}
    </section>
  );
}
