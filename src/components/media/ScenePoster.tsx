import { AssetImage } from './AssetImage';

/** Picture of a 3D scene that stands in its place until the 3D code has loaded. */
export function ScenePoster({ id, label = 'Loading the 3D scene…' }: { id: string; label?: string }) {
  return (
    <div className="cx-scene-poster" role="status">
      <AssetImage path={`previews/assets-3d/${id.toLowerCase()}.svg`} alt="" eager />
      <span className="cx-badge">{label}</span>
    </div>
  );
}
