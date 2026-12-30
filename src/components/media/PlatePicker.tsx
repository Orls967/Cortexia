import { lazy, Suspense, useState } from 'react';
import { AssetImage } from './AssetImage';

const ModelViewer = lazy(() => import('./three/ModelViewer').then((m) => ({ default: m.ModelViewer })));

/** A picture with the matching 3D model, which loads when the reader asks for it. */
function Pair({ image, alt, model, title, height = 360 }: { image?: string; alt: string; model?: string | undefined; title: string; height?: number }) {
  const [open, setOpen] = useState(!image);
  return (
    <div className={`cx-pair${open && model && image ? ' both' : ''}`}>
      {image && <AssetImage path={image} alt={alt} className="cx-plate" />}
      {model && (open
        ? <Suspense fallback={<div className="cx-banner">Loading 3D viewer…</div>}><ModelViewer path={model} title={title} height={height} /></Suspense>
        : <button type="button" className="cx-btn" onClick={() => setOpen(true)}>Show in 3D</button>)}
    </div>
  );
}

function Chooser({ label, options, value, onChange }: { label: string; options: readonly (readonly [string, string, ...unknown[]])[]; value: string; onChange: (v: string) => void }) {
  return (
    <label className="cx-chooser">{label}
      <select className="cx-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select>
    </label>
  );
}

/** One picture at a time, chosen from a list, with its 3D partner where one exists. */
export function Picker({ label, options, image, model }: { label: string; options: readonly (readonly [string, string, string?])[]; image?: (id: string) => string; model?: (o: readonly [string, string, string?]) => string | undefined }) {
  const [id, setId] = useState<string>(options[0]![0]);
  const item = options.find((o) => o[0] === id)!;
  return (
    <>
      <Chooser label={label} options={options} value={id} onChange={setId} />
      <Pair key={id} {...(image ? { image: image(id) } : {})} alt={`${label}: ${item[1]}`} model={model?.(item)} title={item[1]} />
    </>
  );
}
