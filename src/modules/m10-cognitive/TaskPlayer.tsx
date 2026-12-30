import { createElement, useEffect, useRef, useState } from 'react';
import { SCREEN, shapesOf, type TaskFile, type TaskMeasure, type TaskScreen, type TaskTrial } from './taskScreens';

interface Given { trial: TaskTrial; choice: string | null; rtMs: number }

const nextFrame = () => new Promise<number>((done) => requestAnimationFrame(done));
/** Waits on the screen's own frames, so that short pictures last as close to the wanted time as the display allows. */
async function hold(ms: number, signal: AbortSignal) {
  const start = await nextFrame();
  for (let now = start; now - start < ms - 5 && !signal.aborted; now = await nextFrame());
}

/** Runs the trials one after the other. `ask` resolves with the option and the time of the key press. */
async function runTrials(trials: TaskTrial[], signal: AbortSignal, show: (s: TaskScreen, index: number) => void, ask: (ms: number) => Promise<{ choice: string; at: number } | null>): Promise<Given[]> {
  const given: Given[] = [];
  for (const [index, trial] of trials.entries()) {
    let choice: string | null = null, rtMs = 0;
    for (const screen of trial.screens) {
      if (signal.aborted) return given;
      show(screen.k === 'outcome' ? { ...screen, win: choice !== null && trial.rewards?.[choice] === 1 } : screen, index);
      if (!screen.respond) { await hold(screen.ms, signal); continue; }
      await nextFrame();
      const onset = await nextFrame(), a = await ask(screen.ms);
      if (a) { choice = a.choice; rtMs = Math.max(0, a.at - onset); }
    }
    given.push({ trial, choice, rtMs });
    show({ k: 'blank', ms: 250 }, index);
    await hold(250, signal);
  }
  return given;
}

function score(measure: TaskMeasure, rows: { choice: string | null; rtMs: number; answer: string | null }[]): string {
  const q = rows.filter((x) => x.choice !== null);
  if (measure.type === 'rt') { const ok = q.filter((x) => x.choice === x.answer); return ok.length ? String(Math.round(ok.reduce((s, x) => s + x.rtMs, 0) / ok.length)) : '–'; }
  if (!q.length) return '–';
  if (measure.type === 'rating') return (q.reduce((s, x) => s + Number(x.choice), 0) / q.length).toFixed(1);
  return String(Math.round((100 * q.filter((x) => x.choice === (measure.type === 'choice' ? measure.option : x.answer)).length) / q.length));
}

function Screen({ screen }: { screen: TaskScreen }) {
  const [frame, setFrame] = useState(0);
  const moving = screen.k === 'dots';
  useEffect(() => {
    if (!moving) return;
    let id = 0, n = 0;
    const tick = () => { n += 1; if (n % 2 === 0) setFrame(n / 2); id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [moving, screen]);
  return (
    <svg className="cx-task-screen" viewBox={`0 0 ${SCREEN.w} ${SCREEN.h}`} aria-hidden="true">
      {shapesOf(screen, moving ? frame : 0).map((s, i) => createElement(s.el, { key: i, ...s.a }, s.text))}
    </svg>
  );
}

/** A short version of the experiment to try. Answers stay in this tab and are gone when it closes. */
export function TaskPlayer({ task }: { task: TaskFile }) {
  const [now, setNow] = useState<{ screen: TaskScreen; index: number } | null>(null);
  const [result, setResult] = useState<Given[] | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const run = useRef<{ stop: AbortController; answer: ((choice: string, at: number) => void) | null } | null>(null);
  const trials = task.trials.slice(0, task.demoTrials);

  useEffect(() => () => run.current?.stop.abort(), []);

  const start = async () => {
    const me = { stop: new AbortController(), answer: null as ((choice: string, at: number) => void) | null };
    run.current?.stop.abort();
    run.current = me;
    setResult(null);
    setNow({ screen: { k: 'blank', ms: 600 }, index: 0 });
    frame.current?.focus();
    await hold(600, me.stop.signal);
    const given = await runTrials(trials, me.stop.signal, (screen, index) => { if (!me.stop.signal.aborted) setNow({ screen, index }); }, (ms) => new Promise((done) => {
      const finish = (v: { choice: string; at: number } | null) => { clearTimeout(timer); me.answer = null; me.stop.signal.removeEventListener('abort', cancel); done(v); };
      const cancel = () => finish(null), timer = setTimeout(cancel, ms);
      me.stop.signal.addEventListener('abort', cancel);
      me.answer = (choice, at) => finish({ choice, at });
    }));
    if (me.stop.signal.aborted) return;
    setNow(null);
    setResult(given);
  };
  const stop = () => { run.current?.stop.abort(); setNow(null); };
  const missed = result?.filter((g) => g.trial.answer !== null && g.choice === null).length ?? 0;
  const mine = (id: string) => score(task.measure, (result ?? []).filter((g) => g.trial.condition === id).map((g) => ({ choice: g.choice, rtMs: g.rtMs, answer: g.trial.answer })));
  const typical = (id: string) => score(task.measure, task.trials.flatMap((t) => (t.condition === id && t.synthetic ? [{ ...t.synthetic, answer: t.answer }] : [])));

  return (
    <div
      ref={frame} className="cx-task" role="group" aria-label={`Task: ${task.paradigm}`} tabIndex={-1}
      onKeyDown={(e) => {
        if (!now || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
        if (e.key === 'Escape') { e.stopPropagation(); stop(); return; }
        const o = task.options.find((x) => x.key === e.key.toLowerCase());
        if (o) { e.preventDefault(); e.stopPropagation(); run.current?.answer?.(o.id, e.timeStamp); }
      }}
    >
      <p>{task.instruction}</p>
      <div className="cx-task-frame">
        {now ? <Screen screen={now.screen} /> : (
          <div className="cx-task-start">
            <button type="button" className="cx-btn cx-btn-primary" onClick={() => void start()}>{result ? 'Do it again' : `Start (${trials.length} rounds)`}</button>
          </div>
        )}
      </div>
      <div className="cx-library-groups" role="group" aria-label="Answers">
        {task.options.map((o) => (
          <button key={o.id} type="button" className="cx-btn" disabled={!now} onPointerDown={(e) => { if (e.button === 0) { e.preventDefault(); run.current?.answer?.(o.id, e.timeStamp); } }} onClick={(e) => { if (e.detail === 0) run.current?.answer?.(o.id, e.timeStamp); }}>
            {o.label}{o.label.toLowerCase() !== o.key && <kbd>{o.key.toUpperCase()}</kbd>}
          </button>
        ))}
        {now && <button type="button" className="cx-btn" onClick={stop}>Stop</button>}
        {now && <span className="cx-note tabular">Round {now.index + 1} of {trials.length}</span>}
      </div>
      {result && (
        <div role="status">
          <div className="cx-table-wrap" tabIndex={0} role="region" aria-label="Your result">
            <table className="cx-table"><thead><tr><th>{task.measure.label}</th><th>You</th><th>Typical values</th></tr></thead>
              <tbody>{task.conditions.map((c) => <tr key={c.id}><td>{c.label}</td><td>{mine(c.id)}</td><td>{typical(c.id)}</td></tr>)}</tbody></table>
          </div>
          <p>{task.finding}</p>
          <p className="cx-note">{missed > 0 && `${missed} rounds without an answer were left out. `}A few rounds vary a lot by chance, and this is not a test of your health. The typical values are invented, not measured. Your answers are not stored.</p>
        </div>
      )}
    </div>
  );
}
