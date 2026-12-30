import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { assetUrl, extOf, kindOf, loadAltTexts, type AssetItem } from '../../data/assets';
import { resolveEntityRoute } from '../../data/routeResolver';
import { ProvenanceBadge } from '../ui/ProvenanceBadge';
import { TablePreview, TextPreview } from './DataPreview';
import { useLoaded } from './useLoaded';

const ModelViewer = lazy(() => import('./three/ModelViewer').then((m) => ({ default: m.ModelViewer })));
const LottiePlayer = lazy(() => import('./LottiePlayer'));

const EXT_LABEL: Record<string, string> = { mml: 'MathML', nml: 'NeuroML', mod: 'NMODL', jl: 'Julia', m: 'Octave', py: 'Python', ipynb: 'Jupyter', bib: 'BibTeX', ris: 'RIS', tex: 'LaTeX' };
const formatName = (path: string) => EXT_LABEL[extOf(path)] ?? extOf(path).toUpperCase();

export function DownloadLinks({ files }: { files: string[] }) {
  return (
    <div className="cx-downloads">
      {files.map((f) => (
        <a key={f} className="cx-btn cx-btn-sm" href={assetUrl(f)} download={f.split('/').pop()}>
          Download {formatName(f)}
        </a>
      ))}
    </div>
  );
}

export function AssetImage({ path, alt, className, eager }: { path: string; alt: string; className?: string; eager?: boolean }) {
  return <img src={assetUrl(path)} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

/** Shows one asset with the right viewer for its type: zoomable image, 3D model, video, audio, table, code or mini-app. */
export function AssetViewer({ item, height = 380 }: { item: AssetItem; height?: number }) {
  const [actualSize, setActualSize] = useState(false);
  const { data: alts } = useLoaded(item.entityId ? 'alts' : null, loadAltTexts);
  const alt = (item.entityId && alts?.[item.entityId]) || item.label;
  const main = item.files.find((f) => !f.includes('-poster.')) ?? item.files[0]!;
  const kind = kindOf(main);

  return (
    <div className="cx-asset">
      {kind === 'image' && (
        <>
          <div className={`cx-asset-image${actualSize ? ' actual' : ''}`} {...(actualSize ? { tabIndex: 0, role: 'region', 'aria-label': `${item.label}, full size` } : {})}>
            <AssetImage path={main} alt={alt} eager />
          </div>
          <button type="button" className="cx-btn cx-btn-sm" aria-pressed={actualSize} onClick={() => setActualSize((v) => !v)}>{actualSize ? 'Fit to panel' : 'Show at full size'}</button>
        </>
      )}
      {kind === 'model' && <Suspense fallback={<div className="cx-banner">Loading 3D viewer…</div>}><ModelViewer path={main} title={item.label} height={height} /></Suspense>}
      {kind === 'video' && (
        <video controls loop muted playsInline preload="metadata" className="cx-asset-video" aria-label={item.label} {...(item.poster ? { poster: assetUrl(item.poster) } : {})}>
          {item.files.filter((f) => kindOf(f) === 'video').map((f) => <source key={f} src={assetUrl(f)} />)}
        </video>
      )}
      {kind === 'audio' && (
        <audio controls preload="none" aria-label={item.label} style={{ width: '100%' }}>
          {item.files.filter((f) => kindOf(f) === 'audio').map((f) => <source key={f} src={assetUrl(f)} />)}
        </audio>
      )}
      {kind === 'lottie' && <Suspense fallback={null}><LottiePlayer path={main} label={item.label} size={200} /></Suspense>}
      {kind === 'widget' && <iframe src={assetUrl(main)} title={item.label} className="cx-asset-frame" sandbox="allow-scripts" loading="lazy" />}
      {kind === 'pdf' && <a className="cx-btn cx-btn-primary" href={assetUrl(main)} target="_blank" rel="noreferrer">Open the PDF</a>}
      {kind === 'table' && <TablePreview path={main} title={item.label} />}
      {kind === 'text' && <TextPreview path={main} title={item.label} />}
      {kind === 'binary' && <div className="cx-banner">This {formatName(main)} file has no preview in the browser. Download it to use it in other software.</div>}
      <div className="cx-asset-foot">
        {item.synthetic && <ProvenanceBadge status="SYNTHETIC_ILLUSTRATIVE" />}
        {item.entityId && <Link className="cx-btn cx-btn-sm" to={resolveEntityRoute(item.entityId).knowledgePath}>About {item.entityId}</Link>}
        <DownloadLinks files={item.files} />
      </div>
    </div>
  );
}

/** Modal viewer with previous and next. Uses the native dialog, so focus stays inside and Escape closes it. */
export function AssetDialog({ items, index, onIndex, onClose }: { items: AssetItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement | null>(null);
  const item = items[index];
  useEffect(() => { const d = ref.current; if (d && !d.open) d.showModal(); }, []);
  if (!item) return null;
  return (
    <dialog ref={ref} className="cx-dialog" aria-label={item.label} onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest('.cx-studio-stage, video, audio, input, select, pre')) return;
        if (e.key === 'ArrowRight' && index < items.length - 1) onIndex(index + 1);
        if (e.key === 'ArrowLeft' && index > 0) onIndex(index - 1);
      }}>
      <div className="cx-dialog-body">
        <div className="cx-dialog-head">
          <h2>{item.label}</h2>
          <div className="cx-dialog-nav">
            <span className="cx-note tabular">{index + 1} / {items.length}</span>
            <button type="button" className="cx-btn cx-btn-sm" disabled={index === 0} onClick={() => onIndex(index - 1)}>Previous</button>
            <button type="button" className="cx-btn cx-btn-sm" disabled={index === items.length - 1} onClick={() => onIndex(index + 1)}>Next</button>
            <button type="button" className="cx-btn cx-btn-sm" onClick={() => ref.current?.close()}>Close</button>
          </div>
        </div>
        <AssetViewer key={item.key} item={item} />
      </div>
    </dialog>
  );
}
