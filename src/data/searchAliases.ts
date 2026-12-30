// Extra search words: four languages, gene symbols, Latin names, equation symbols and author + year.
import { loadAssetJson } from './assets';
import { once } from './registry';

const file = <T>(name: string) => loadAssetJson<T>(`search-indexes/${name}.json`);

/** Lower-case word → entity ids. */
export const loadSearchAliases = () => once('search-aliases', async () => {
  const [syn, genes, latin, symbols, refs] = await Promise.all([
    file<{ synonyms: Record<string, string[]> }>('synonyms-neuroscience-en-id'),
    file<{ geneToEntities: Record<string, string[]> }>('gene-symbol-to-entity-index'),
    file<{ latinIndex: Record<string, string> }>('tna-latin-to-entity-index'),
    file<{ symbolToEquations: Record<string, string[]> }>('equation-symbol-to-eq-index'),
    file<{ references: { id: string; authors: string; year: number }[] }>('author-year-to-ref-index'),
  ]);
  const map = new Map<string, string[]>();
  const add = (word: string, ids: string[]) => { const k = word.toLowerCase(); map.set(k, [...new Set([...(map.get(k) ?? []), ...ids])]); };
  for (const [w, ids] of Object.entries(syn.synonyms)) add(w, ids);
  for (const [w, ids] of Object.entries(genes.geneToEntities)) add(w, ids);
  for (const [w, id] of Object.entries(latin.latinIndex)) add(w, [id]);
  for (const [w, ids] of Object.entries(symbols.symbolToEquations)) add(w, ids);
  for (const r of refs.references) add(`${r.authors.split(',')[0]} ${r.year}`, [r.id]);
  return map;
});
