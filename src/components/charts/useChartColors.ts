import { useMemo } from 'react';
import { useUiStore } from '../../stores/uiStore';

function makeResolver() {
  const cache = new Map<string, string>();
  return (color: string): string => {
    const known = cache.get(color);
    if (known !== undefined) return known;
    const probe = document.createElement('span');
    probe.style.color = color;
    document.body.append(probe);
    const value = getComputedStyle(probe).color;
    probe.remove();
    cache.set(color, value);
    return value;
  };
}

/** Turns a design-token colour ("var(--…)", "color-mix(…)") into a value a canvas accepts. Changes with the theme, so charts redraw. */
export function useChartColors(): (color: string) => string {
  const version = useUiStore((s) => s.themeVersion);
  // A new theme needs a new cache, although the version itself is not read.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => makeResolver(), [version]);
}
