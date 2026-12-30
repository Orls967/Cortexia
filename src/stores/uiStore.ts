// Interface preferences that outlive a visit: theme and event sounds. Themes are the drop-in files of public/assets/themes.
import { create } from 'zustand';
import { assetUrl } from '../data/assets';

export const THEMES = [
  { id: 'dark-observatory', file: 'dark-observatory', label: 'Dark' },
  { id: 'oled-midnight', file: 'oled-midnight', label: 'Black (OLED)' },
  { id: 'light-print', file: 'light-clinical-print', label: 'Light' },
  { id: 'high-contrast', file: 'high-contrast-wcag-aaa', label: 'High contrast' },
  { id: 'deuteranopia-safe', file: 'deuteranopia-safe', label: 'Red-green safe' },
  { id: 'tritanopia-safe', file: 'tritanopia-safe', label: 'Blue-yellow safe' },
] as const;
export type ThemeId = (typeof THEMES)[number]['id'];
const DEFAULT: ThemeId = 'dark-observatory';

const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* private mode: the choice lasts for this visit */ } };

interface UiState {
  theme: ThemeId;
  /** Counts applied stylesheets, so canvases redraw with the new colours once they are in place. */
  themeVersion: number;
  sounds: boolean;
  help: 'closed' | 'tour' | 'keys' | 'glossary';
  /** Tour script that is playing, as a file stem of assets/onboarding/tours. */
  tour: string | null;
  setTheme: (id: ThemeId) => void;
  setSounds: (on: boolean) => void;
  setHelp: (tab: UiState['help']) => void;
  setTour: (id: string | null) => void;
}

function loadThemeFile(id: ThemeId, done: () => void) {
  const file = THEMES.find((t) => t.id === id)!.file;
  const old = document.getElementById('cx-theme');
  const link = document.createElement('link');
  link.id = 'cx-theme';
  link.rel = 'stylesheet';
  link.href = assetUrl(`themes/theme-${file}.css`);
  link.onload = () => { document.documentElement.dataset.theme = id; old?.remove(); done(); };
  link.onerror = () => link.remove();
  document.head.append(link);
}

export const useUiStore = create<UiState>((set) => ({
  theme: DEFAULT,
  themeVersion: 0,
  sounds: read('cortexia-sounds') === 'on',
  help: 'closed',
  tour: null,
  setTheme: (id) => { write('cortexia-theme', id); loadThemeFile(id, () => set((s) => ({ theme: id, themeVersion: s.themeVersion + 1 }))); },
  setSounds: (sounds) => { write('cortexia-sounds', sounds ? 'on' : 'off'); set({ sounds }); },
  setHelp: (help) => set({ help }),
  setTour: (tour) => set({ tour, help: 'closed' }),
}));

/** Applies the theme of the last visit. */
export function restoreTheme() {
  const saved = read('cortexia-theme') as ThemeId | null;
  if (saved && saved !== DEFAULT && THEMES.some((t) => t.id === saved)) useUiStore.getState().setTheme(saved);
}
