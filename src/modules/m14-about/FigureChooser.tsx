import { useState } from 'react';
import { AssetImage } from '../../components/media/AssetImage';
import { DownloadLinks } from '../../components/media/AssetViewer';
import { ABOUT_FIGURES, type FigureList } from '../../data/aboutFigures';

/** One diagram at a time from a list written by scripts/assets/gen-docs.mjs. */
export function FigureChooser({ title, list, intro }: { title: string; list: FigureList; intro?: string }) {
  const options = ABOUT_FIGURES[list], [path, setPath] = useState<string>(options[0]![0]), name = options.find(([p]) => p === path)![1];
  return (
    <section className="cx-card" aria-label={title}>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
      <label className="cx-chooser">Show <select className="cx-select" value={path} onChange={(e) => setPath(e.target.value)}>{options.map(([p, l]) => <option key={p} value={p}>{l}</option>)}</select></label>
      <AssetImage path={path} alt={`${title}: ${name}`} className="cx-plate" />
      <DownloadLinks files={[path]} />
    </section>
  );
}
