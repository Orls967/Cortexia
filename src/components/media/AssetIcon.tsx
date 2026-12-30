import { assetUrl } from '../../data/assets';

/** Icon folders whose files have their own background or colours; a mask would turn them into solid squares. */
const COLOURED = /^icons\/((camera-presets|studio-layers|uces-classes|kg-nodes|kg-relations|pwa)\/|lab-toolbar\/(op|stamp)-)/;

/** Library icon. One-colour files are drawn as a mask, so they take the colour of the surrounding text in every theme. */
export function AssetIcon({ path, size = 16, label }: { path: string; size?: number; label?: string }) {
  if (COLOURED.test(path)) return <img src={assetUrl(path)} alt={label ?? ''} width={size} height={size} loading="lazy" decoding="async" style={{ objectFit: 'contain', flexShrink: 0 }} />;
  const url = `url("${assetUrl(path)}")`;
  return (
    <span
      className="cx-icon"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      style={{ width: size, height: size, WebkitMaskImage: url, maskImage: url }}
    />
  );
}
