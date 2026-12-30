import { assetUrl } from '../../data/assets';

/** One-colour library icon. It is drawn as a mask, so it takes the colour of the surrounding text in every theme. */
export function AssetIcon({ path, size = 16, label }: { path: string; size?: number; label?: string }) {
  const url = `url("${assetUrl(path)}")`;
  return (
    <span
      className="cx-icon"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      style={{ width: size, height: size, WebkitMaskImage: url, maskImage: url }}
    />
  );
}
