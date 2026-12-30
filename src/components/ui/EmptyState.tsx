import type { ReactNode } from 'react';
import { AssetImage } from '../media/AssetImage';

/** Picture and text for "nothing here yet" and error states. The picture repeats the text, so it is hidden from screen readers. */
export function EmptyState({ image, title, children, tone = 'plain', role }: { image: string; title?: string; children?: ReactNode; tone?: 'plain' | 'rose' | 'amber'; role?: 'status' | 'alert' }) {
  return (
    <div className={`cx-empty${tone === 'plain' ? '' : ` cx-banner-${tone}`}`} {...(role ? { role } : {})}>
      <span className="cx-empty-art"><AssetImage path={image} alt="" /></span>
      <div>
        {title && <strong>{title}</strong>}
        {children}
      </div>
    </div>
  );
}
