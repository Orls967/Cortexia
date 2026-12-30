/** A row of buttons that switches between views of the same thing. */
export function ViewTabs<T extends string>({ label, tabs, value, onChange }: { label: string; tabs: readonly (readonly [T, string])[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="cx-library-groups" role="group" aria-label={label}>
      {tabs.map(([id, name]) => <button key={id} type="button" aria-pressed={value === id} className={`cx-btn cx-btn-sm${value === id ? ' cx-btn-primary' : ''}`} onClick={() => onChange(id)}>{name}</button>)}
    </div>
  );
}
