import words from './graphWords.json';

const CATEGORIES: Record<string, string[]> = words.categories;
const RELATIONS: Record<string, string[]> = words.relations;
export const RELATION_TYPES = Object.keys(RELATIONS);
export const CATEGORY_TYPES = Object.keys(CATEGORIES);
const slug = (s: string) => s.toLowerCase().replace(/_/g, '-');

export const categoryName = (c: string, many = false) => CATEGORIES[c]?.[many ? 1 : 0] ?? c;
export const relationName = (t: string) => RELATIONS[t]?.[0] ?? t;
/** Sentence form: "is part of" from the source, "includes" seen from the target. */
export const relationVerb = (t: string, dir: 'out' | 'in') => RELATIONS[t]?.[dir === 'out' ? 1 : 2] ?? t;
export const relationMeaning = (t: string) => RELATIONS[t]?.[3] ?? '';
export const nodeIcon = (c: string) => `icons/kg-nodes/node-${slug(c)}.svg`;
export const relationIcon = (t: string) => `icons/kg-relations/rel-${slug(t)}.svg`;
export const relationFile = (t: string) => `graphs/relations/rel-${slug(t)}`;
