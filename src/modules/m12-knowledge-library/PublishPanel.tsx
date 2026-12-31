import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLoaded } from '../../components/media/useLoaded';
import { EmptyState } from '../../components/ui/EmptyState';
import { loadAssetText } from '../../data/assets';
import { fillTemplate } from '../../data/publication';
import { loadRegistryMap } from '../../data/registry';
import type { ModelOutput } from '../../kernels/core/types';
import { getModel } from '../../kernels/models';
import { getCachedRunOutput, useResearchStore } from '../../stores/researchStore';
import { submitSimJob } from '../../workers/pools';

const DIR = 'templates/publication/';
const GROUPS: [string, [string, string][]][] = [
  ['Report', [['report-markdown-template.md', 'Markdown'], ['report-lab-template.qmd', 'Quarto, with Python chart'], ['report-lab-template.Rmd', 'R Markdown, with chart'], ['report-ieee-template.tex', 'LaTeX, IEEE paper']]],
  ['Slides', [['slides-standalone-lecture.html', 'Web page'], ['slides-marp-reveal-deck.md', 'Markdown (Marp)'], ['slides-beamer-cortexia.tex', 'LaTeX (Beamer)']]],
  ['Poster', [['poster-a0-portrait-light.svg', 'A0 portrait, light'], ['poster-a0-portrait-dark.svg', 'A0 portrait, dark'], ['poster-a0-landscape-light.svg', 'A0 landscape, light'], ['poster-a0-landscape-dark.svg', 'A0 landscape, dark'], ['poster-48x36in-light.svg', '48 × 36 inches, light'], ['poster-48x36in-dark.svg', '48 × 36 inches, dark']]],
  ['Figure', [['fig-nature-1col-89mm.svg', 'One column, 89 mm'], ['fig-nature-2col-183mm.svg', 'Two columns, 183 mm'], ['fig-ieee-2col-trans.svg', 'IEEE two columns, 182 mm'], ['fig-jneurosci-ephys-panel.svg', 'Recording, 176 mm'], ['fig-elife-plos-fullpage.svg', 'Full page, 190 mm'], ['fig-neuroimage-multimodal.svg', 'Brain map and traces, 190 mm']]],
];
const MIME: Record<string, string> = { svg: 'image/svg+xml', html: 'text/html', tex: 'application/x-tex' };

function save(name: string, data: Blob) {
  const url = URL.createObjectURL(data), a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
/** Figures are saved with 300 dots per inch, posters with 100. */
async function savePng(name: string, svg: string, dpi: number) {
  const size = /width="([\d.]+)mm" height="([\d.]+)mm"/.exec(svg)!, w = Math.round((Number(size[1]) / 25.4) * dpi), h = Math.round((Number(size[2]) / 25.4) * dpi);
  const img = new Image(); img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace(/width="[\d.]+mm" height="[\d.]+mm"/, `width="${w}" height="${h}"`))}`; await img.decode();
  const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h; canvas.getContext('2d')!.drawImage(img, 0, 0, w, h);
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, 'image/png')); if (!blob) throw new Error('The browser could not make this image.');
  save(name, blob);
}

/** Turns one recorded run into a report, slides, a poster or a figure. */
export function PublishPanel() {
  const runs = useResearchStore((s) => s.runs);
  const [runId, setRunId] = useState(''), [group, setGroup] = useState('Report'), [file, setFile] = useState('report-markdown-template.md');
  const [f, setF] = useState({ title: '', author: '', question: '', conclusion: '' });
  const [again, setAgain] = useState<Record<string, ModelOutput>>({}), [busy, setBusy] = useState(false), [error, setError] = useState<string | null>(null);
  const run = runs.find((r) => r.runId === runId) ?? runs[0], model = run && getModel(run.modelId);
  const { data: template } = useLoaded(DIR + file, () => loadAssetText(DIR + file));
  const { data: css } = useLoaded(file.endsWith('.html') ? 'slides-css' : null, () => loadAssetText(`${DIR}slides-cortexia-theme.css`));
  const { data: refs } = useLoaded('refmap', () => loadRegistryMap('references'));
  const { data: models } = useLoaded('modelmap', () => loadRegistryMap('models'));
  const output = run ? again[run.runId] ?? getCachedRunOutput(run.runId) ?? null : null;
  const text = useMemo(() => {
    if (!run || !model || !template || (file.endsWith('.html') && !css)) return null;
    const m = models?.get(model.id), r = m?.references.map((id) => refs?.get(id)).find(Boolean);
    return fillTemplate(file, template, {
      title: f.title || model.name, author: f.author, question: f.question, conclusion: f.conclusion, limits: model.kernelLimitations[0] ?? 'The model is a simplification of real nerve tissue.',
      date: run.createdAt.slice(0, 10), link: `https://orls967.github.io/Cortexia/lab/${model.id}`, reference: r ? `${r.authors} (${r.year}). ${r.title}. ${r.venue}.${r.doi ? ` https://doi.org/${r.doi}` : ''}` : model.name, run, model, output,
    }, css ?? '');
  }, [run, model, template, css, file, f, output, refs, models]);

  if (!run || !model) return <EmptyState image="illustrations/states/state-empty-research-runs.svg" title="No runs yet"><p>Run a model first, or load a ready-made example. Then you can turn it into a report, slides, a poster or a figure.</p><Link className="cx-btn cx-btn-primary" to="/lab">Go to the Lab</Link></EmptyState>;
  const ext = file.split('.').pop()!, name = `${run.modelId.toLowerCase()}-${file.replace(/-template|-lab|-cortexia|-standalone|-reveal/g, '')}`, svg = ext === 'svg', list = GROUPS.find((g) => g[0] === group)![1];
  const field = (k: keyof typeof f, label: string, hint: string, max: number) => <label className="cx-form-row">{label}<input type="text" className="cx-input" maxLength={max} placeholder={hint} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></label>;
  const recalc = () => { setBusy(true); setError(null); submitSimJob({ kind: 'run', modelId: run.modelId, config: run.config }).promise.then(({ result }) => { setAgain((a) => ({ ...a, [run.runId]: result })); }).catch((e: unknown) => setError(e instanceof Error ? e.message : String(e))).finally(() => setBusy(false)); };
  return (
    <section className="cx-card cx-atlas" aria-labelledby="publish-title">
      <h2 id="publish-title">Turn a run into something to show</h2>
      <div className="cx-pair both">
        <div className="cx-atlas">
          <label className="cx-form-row">Run<select className="cx-select" value={run.runId} onChange={(e) => setRunId(e.target.value)}>{runs.map((r) => <option key={r.runId} value={r.runId}>{r.modelName} ({r.runId.replace('RUN-', '')})</option>)}</select></label>
          <div className="cx-library-groups" role="group" aria-label="What to make">{GROUPS.map(([g, l]) => <button key={g} type="button" aria-pressed={g === group} className={`cx-btn cx-btn-sm${g === group ? ' cx-btn-primary' : ''}`} onClick={() => { setGroup(g); setFile(l[0]![0]); }}>{g}</button>)}</div>
          <label className="cx-form-row">Format<select className="cx-select" value={file} onChange={(e) => setFile(e.target.value)}>{list.map(([id, n]) => <option key={id} value={id}>{n}</option>)}</select></label>
          {field('title', 'Title', model.name, 90)}
          {group !== 'Figure' && <>{field('author', 'Your name', 'Appears only in the file you save', 80)}{field('question', 'Question', 'What did you want to find out?', 240)}{field('conclusion', 'What you learned', 'One or two sentences', 300)}</>}
          <div className="cx-library-groups">
            <button type="button" className="cx-btn cx-btn-primary" disabled={!text} onClick={() => save(name, new Blob([text!], { type: MIME[ext] ?? 'text/markdown' }))}>Save as {ext === 'svg' ? 'SVG' : `.${ext}`}</button>
            {svg && <button type="button" className="cx-btn" disabled={!text} onClick={() => { savePng(name.replace('.svg', '.png'), text!, group === 'Figure' ? 300 : 100).catch((e: unknown) => setError(e instanceof Error ? e.message : String(e))); }}>Save as PNG</button>}
          </div>
          {(svg || ext === 'html') && !output && <div className="cx-banner cx-banner-cyan">The charts need the full time course, which is not stored with the run. <button type="button" className="cx-btn cx-btn-sm" disabled={busy} onClick={recalc}>{busy ? 'Calculating…' : 'Calculate it again'}</button></div>}
          {error && <div className="cx-banner cx-banner-rose" role="alert">{error}</div>}
          <p className="cx-note">{svg ? 'The file opens in Inkscape, Illustrator and Affinity. Check the size rules of your journal or conference.' : 'The file is plain text. Everything stays on your computer.'}</p>
        </div>
        <div>
          {!text && <div className="cx-banner" role="status">Loading…</div>}
          {text && svg && <img className="cx-publish-preview" src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`} alt={`Preview: ${list.find((x) => x[0] === file)?.[1]}`} />}
          {text && ext === 'html' && <iframe className="cx-asset-frame" title="Preview of the slides" sandbox="allow-scripts" srcDoc={text} />}
          {text && !svg && ext !== 'html' && <pre className="cx-scroll-box cx-publish-text" tabIndex={0} aria-label="Preview of the file">{text}</pre>}
        </div>
      </div>
    </section>
  );
}
