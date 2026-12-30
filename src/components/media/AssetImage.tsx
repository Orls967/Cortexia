import { assetUrl } from '../../data/assets';

export function AssetImage({ path, alt, className, eager }: { path: string; alt: string; className?: string; eager?: boolean }) {
  return <img src={assetUrl(path)} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}
