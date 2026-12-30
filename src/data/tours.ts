export interface TourStep { step: number; selector: string; titleEn: string; titleId: string; bodyEn: string; bodyId: string }
export interface TourScript { tourId: string; route: string; steps: TourStep[] }

/** First match wins; the module numbers are those of the navigation. */
const TOURS: [RegExp, string, string, string?][] = [
  [/^\/explore\/anatomy/, '02', 'Neuroanatomy', 'a'], [/^\/explore\/cellular/, '03', 'Cellular neuroscience', 'b'], [/^\/explore\/molecular/, '04', 'Molecular systems', 'c'],
  [/^\/explore\/synapses/, '05', 'Synapses and plasticity', 'c'], [/^\/explore\/circuits/, '06', 'Circuits and connectomics', 'd'], [/^\/explore\/physiology/, '07', 'Neurophysiology'],
  [/^\/lab/, '08', 'the laboratory'], [/^\/explore\/systems/, '09', 'Systems neuroscience'], [/^\/explore\/cognition/, '10', 'Cognitive neuroscience'],
  [/^\/analytics/, '11', 'Signal analytics'], [/^\/(knowledge|research|learn|about)/, '12', 'Knowledge and research'],
];
export function tourForPath(pathname: string): { module: string; title: string; studio?: string } {
  const t = TOURS.find(([re]) => re.test(pathname));
  return t ? { module: t[1], title: t[2], ...(t[3] ? { studio: t[3] } : {}) } : { module: '01', title: 'the Observatory' };
}
