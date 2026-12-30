import { useState } from 'react';
import { AssetImage } from '../../components/media/AssetImage';
import { Picker } from '../../components/media/PlatePicker';
import { useLoaded } from '../../components/media/useLoaded';
import { ProvenanceBadge } from '../../components/ui/ProvenanceBadge';
import { ViewTabs } from '../../components/ui/ViewTabs';
import { assetUrl, loadAssetJson } from '../../data/assets';
import { TaskPlayer } from './TaskPlayer';
import type { TaskFile } from './taskScreens';

type View = 'network' | 'theories' | 'task' | 'try';
const THEORIES = [['consciousness-theories-comparison-matrix', 'Four theories side by side'], ['consciousness-gnw-framework', 'Global neuronal workspace'], ['consciousness-iit-phi-framework', 'Integrated information theory'], ['consciousness-predictive-processing', 'Predictive processing'], ['consciousness-recurrent-processing', 'Recurrent processing']] as const;

/** Regions behind a mental function, the experiment used to study it, and a short version to try. */
export function ConceptAtlas({ id, name }: { id: string; name: string }) {
  const [view, setView] = useState<View>('network');
  const slug = id.toLowerCase(), conscious = id === 'COG-CONSCIOUSNESS';
  const { data: task, error } = useLoaded(slug, () => loadAssetJson<TaskFile>(`samples/cognitive-tasks/task-${slug}.json`));
  const shown = view === 'theories' && !conscious ? 'network' : view;
  const tabs: (readonly [View, string])[] = [['network', 'Brain regions'], ...(conscious ? [['theories', 'Theories'] as const] : []), ['task', 'How it is studied'], ['try', 'Try it yourself']];
  return (
    <section className="cx-card cx-atlas" aria-labelledby="concept-atlas-title">
      <div className="cx-card-title"><h2 id="concept-atlas-title">{name}: regions and experiment</h2><ProvenanceBadge status="SYNTHETIC_ILLUSTRATIVE" /></div>
      <ViewTabs label="View" tabs={tabs} value={shown} onChange={setView} />
      {shown === 'network' && <AssetImage key={slug} path={`illustrations/cognition/${slug}.svg`} alt={`Brain regions that take part in ${name}`} className="cx-plate" />}
      {shown === 'theories' && <Picker label="Theory" options={THEORIES} image={(i) => `diagrams/conceptual-frameworks/${i}.svg`} />}
      {shown === 'task' && (
        <>
          <AssetImage key={slug} path={`diagrams/cognitive-paradigms/paradigm-${slug}.svg`} alt={task ? `${task.paradigm}. ${task.instruction} ${task.finding}` : `Experiment on ${name}`} className="cx-plate" />
          <p className="cx-note">{task?.generator} <a href={assetUrl(`samples/cognitive-tasks/task-${slug}.json`)} download>Download the trial list (JSON)</a></p>
        </>
      )}
      {shown === 'try' && (task ? <TaskPlayer key={slug} task={task} /> : <div className="cx-banner" role="status">{error ? 'The task could not be loaded. Reload the page to try again.' : 'Loading the task…'}</div>)}
    </section>
  );
}
