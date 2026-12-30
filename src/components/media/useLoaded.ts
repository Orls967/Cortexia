import { useEffect, useState } from 'react';

/** Loads a value for a key. Returns null while loading; a stale result is never shown for a new key. */
export function useLoaded<T>(key: string | null, load: () => Promise<T>): { data: T | null; error: string | null } {
  const [state, setState] = useState<{ key: string; data: T | null; error: string | null } | null>(null);
  useEffect(() => {
    if (key === null) return;
    let live = true;
    load().then((data) => { if (live) setState({ key, data, error: null }); })
      .catch((e: unknown) => { if (live) setState({ key, data: null, error: e instanceof Error ? e.message : String(e) }); });
    return () => { live = false; };
    // The key identifies the request, so the loader itself is not a dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return state && state.key === key ? state : { data: null, error: null };
}
