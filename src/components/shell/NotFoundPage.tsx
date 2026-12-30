import { Link, useLocation } from 'react-router-dom';
import { useSelectionStore } from '../../stores/selectionStore';
import { EmptyState } from '../ui/EmptyState';

export function NotFoundPage() {
  const { pathname } = useLocation();
  const setSearchOpen = useSelectionStore((s) => s.setSearchOpen);
  return (
    <EmptyState image="illustrations/states/state-empty-search.svg" title="This page does not exist" role="status">
      <p>There is nothing at <code>{pathname}</code>. The address may have a typing error.</p>
      <div className="cx-downloads">
        <button type="button" className="cx-btn cx-btn-primary" onClick={() => setSearchOpen(true)}>Search</button>
        <Link className="cx-btn" to="/explore/observatory">Go to the Observatory</Link>
      </div>
    </EmptyState>
  );
}
