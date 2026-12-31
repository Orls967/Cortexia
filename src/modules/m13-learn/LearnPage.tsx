import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AssetImage } from '../../components/media/AssetImage';
import { useLoaded } from '../../components/media/useLoaded';
import { VisualLibrary } from '../../components/media/VisualLibrary';
import { EmptyState } from '../../components/ui/EmptyState';
import { NamedRef } from '../../components/ui/NamedRef';
import { ViewTabs } from '../../components/ui/ViewTabs';
import { loadAssetJson } from '../../data/assets';
import { LEARN_TOPICS, type LearnTopic } from '../../data/learnTopics';
import { useLearnStore } from '../../stores/learnStore';
import { CardsPanel } from './CardsPanel';
import { CHART_TITLE } from './chartTitles';
import { ProblemsPanel } from './ProblemsPanel';
import { QuizPanel } from './QuizPanel';
import { Sheet, SheetsPanel } from './SheetsPanel';

const ART = ['observatory', 'neuroanatomy', 'cellular', 'molecular', 'synaptic', 'connectomics', 'neurophysiology', 'comp-lab', 'systems', 'cognitive', 'analytics', 'knowledge'];
const artOf = (t: LearnTopic) => { const n = t.id.startsWith('mod') ? Number(t.id.slice(4)) : 8; return `illustrations/modules/card-mod${String(n).padStart(2, '0')}-${ART[n - 1]}.webp`; };

interface Lesson { goals: string[]; before: string; models: string[]; lesson: { activity: string; minutes: number; page?: string; file?: string }[] }
const VIEW_OF_FILE = (file: string) => (file.startsWith('quizzes') ? 'quiz' : file.startsWith('flashcards') ? 'cards' : file.startsWith('curriculum') ? 'problems' : 'sheets');

function LessonPanel({ topic, open }: { topic: LearnTopic; open: (view: string) => void }) {
  const { data, error } = useLoaded(`syllabus:${topic.id}`, () => loadAssetJson<Lesson>(`curriculum/syllabi/syllabus-${topic.id}.json`));
  if (error) return <p className="cx-banner cx-banner-rose" role="alert">{error}</p>;
  if (!data) return <p className="cx-note">Loading the lesson…</p>;
  return (
    <section className="cx-card cx-learn-panel" aria-label="Lesson">
      <h2>After this lesson you can</h2>
      <ul>{data.goals.map((g) => <li key={g}>{g}</li>)}</ul>
      <h2>Lesson, about {topic.minutes} minutes</h2>
      <ol className="cx-learn-steps">
        {data.lesson.map((l) => (
          <li key={l.activity}><span className="cx-badge tabular">{l.minutes} min</span><span>{l.activity}</span>
            {l.page ? <Link className="cx-btn cx-btn-sm" to={l.page}>Open</Link> : l.file ? <button type="button" className="cx-btn cx-btn-sm" onClick={() => open(VIEW_OF_FILE(l.file!))}>Open</button> : null}
          </li>
        ))}
      </ol>
      <p className="cx-note">Before you start: {data.before}</p>
      <div className="cx-library-groups"><span className="cx-note">Models for this topic:</span>{data.models.map((m) => <NamedRef key={m} id={m} />)}</div>
    </section>
  );
}

function TopicPage({ topic }: { topic: LearnTopic }) {
  const [search, setSearch] = useSearchParams(), i = LEARN_TOPICS.indexOf(topic), next = LEARN_TOPICS[i + 1];
  const views = [...(topic.id.startsWith('mod') ? [['lesson', 'Lesson'] as const] : []), ['quiz', 'Quiz'] as const, ['cards', 'Flashcards'] as const, ...(topic.tracks.length ? [['problems', 'Problems'] as const] : []), ['sheets', 'Print'] as const];
  const view = views.find(([v]) => v === search.get('view'))?.[0] ?? views[0]![0];
  const open = (v: string) => setSearch((p) => { const n = new URLSearchParams(p); n.set('view', v); return n; }, { replace: true });
  return (
    <div className="cx-learn">
      <header>
        <p className="cx-note"><Link to="/learn">All topics</Link></p>
        <h1>{topic.title}</h1>
        <p>{topic.goal}</p>
        <div className="cx-library-groups"><Link className="cx-btn" to={topic.page}>Open this part of the app</Link></div>
      </header>
      <ViewTabs label="Ways to learn" tabs={views} value={view} onChange={open} />
      {view === 'lesson' && <LessonPanel topic={topic} open={open} />}
      {view === 'quiz' && <QuizPanel key={topic.id} topic={topic.id} />}
      {view === 'cards' && <CardsPanel key={topic.id} topic={topic.id} />}
      {view === 'problems' && <ProblemsPanel key={topic.id} tracks={topic.tracks} />}
      {view === 'sheets' && <SheetsPanel topic={topic} />}
      {next && <nav aria-label="Next topic"><Link className="cx-btn" to={`/learn/${next.id}`}>Next topic: {next.title}</Link></nav>}
    </div>
  );
}

function TopicCard({ topic }: { topic: LearnTopic }) {
  const quiz = useLearnStore((s) => s.quiz[topic.id]);
  return (
    <Link to={`/learn/${topic.id}`} className="cx-card cx-learn-topic">
      <AssetImage path={artOf(topic)} alt="" />
      <div>
        <strong>{topic.id.startsWith('mod') ? `${Number(topic.id.slice(4))}. ` : ''}{topic.title.replace('Digital Twin: ', '')}</strong>
        <span>{topic.goal}</span>
        <span className="cx-note">{topic.minutes} minutes{quiz ? `. Quiz: ${quiz.best} of ${quiz.total} right` : ''}</span>
      </div>
    </Link>
  );
}

export function LearnPage() {
  const { topicId } = useParams(), topic = LEARN_TOPICS.find((t) => t.id === topicId);
  const quiz = useLearnStore((s) => s.quiz), cards = useLearnStore((s) => s.cards), reset = useLearnStore((s) => s.reset);
  if (topic) return <TopicPage key={topic.id} topic={topic} />;
  if (topicId) return <EmptyState image="illustrations/states/state-empty-search.svg" title="There is no such topic"><Link to="/learn">See all topics</Link></EmptyState>;
  const started = Object.keys(quiz).length + Object.keys(cards).length > 0;
  return (
    <div className="cx-learn">
      <header>
        <h1>Learn</h1>
        <p>Twelve topics, one for each part of the app, and three topics on the Digital Twin. Each has a quiz, flashcards and a worksheet. You need no account.</p>
        {started && <p className="cx-note">Quizzes done: {Object.keys(quiz).length} of {LEARN_TOPICS.length}. Cards seen: {Object.keys(cards).length}. <button type="button" className="cx-btn cx-btn-sm" onClick={() => { if (window.confirm('Delete your progress in this browser?')) reset(); }}>Delete my progress</button></p>}
      </header>
      <section aria-labelledby="learn-topics"><h2 id="learn-topics">Topics</h2><div className="cx-grid-auto">{LEARN_TOPICS.filter((t) => t.id.startsWith('mod')).map((t) => <TopicCard key={t.id} topic={t} />)}</div></section>
      <section aria-labelledby="learn-twin"><h2 id="learn-twin">Digital Twin</h2><div className="cx-grid-auto">{LEARN_TOPICS.filter((t) => t.id.startsWith('twin')).map((t) => <TopicCard key={t.id} topic={t} />)}</div></section>
      <section aria-labelledby="learn-charts"><h2 id="learn-charts">Wall charts</h2><p>Twelve posters for the classroom. They print well on A3 paper.</p><div className="cx-sheets">{Object.entries(CHART_TITLE).map(([file, title]) => <Sheet key={file} title={title} path={`posters/wall-charts/${file}.svg`} files={[`posters/wall-charts/${file}.svg`]} />)}</div></section>
      <VisualLibrary page="learn" title="All learning material" intro="Every quiz, deck, lesson plan, problem set, worksheet and sheet as a file, for your own course." />
    </div>
  );
}
