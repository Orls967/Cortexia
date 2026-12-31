import { AssetImage } from '../../components/media/AssetImage';
import { DownloadLinks } from '../../components/media/AssetViewer';
import { assetUrl } from '../../data/assets';
import type { LearnTopic } from '../../data/learnTopics';
import { CHART_TITLE } from './chartTitles';

export function Sheet({ title, path, files }: { title: string; path: string; files: string[] }) {
  return (
    <figure className="cx-card cx-sheet">
      <figcaption>{title}</figcaption>
      <a href={assetUrl(path)} target="_blank" rel="noreferrer" aria-label={`Open “${title}” in full size (new tab)`}><AssetImage path={path} alt={title} /></a>
      <DownloadLinks files={files} />
    </figure>
  );
}

/** Pages to print: worksheet, terms in two languages, wall charts. */
export function SheetsPanel({ topic }: { topic: LearnTopic }) {
  const ws = `worksheets/${topic.worksheet}`, terms = `cheatsheets/bilingual/sheet-${topic.id}-en-id.svg`;
  return (
    <section className="cx-sheets" aria-label="Pages to print">
      <Sheet title="Worksheet" path={`${ws}.svg`} files={[`${ws}.pdf`, `${ws}.svg`]} />
      {topic.id.startsWith('mod') && <Sheet title="Terms in English and Indonesian" path={terms} files={[terms]} />}
      {topic.charts.map((c) => <Sheet key={c} title={`Wall chart: ${CHART_TITLE[c] ?? c}`} path={`posters/wall-charts/${c}.svg`} files={[`posters/wall-charts/${c}.svg`]} />)}
    </section>
  );
}
