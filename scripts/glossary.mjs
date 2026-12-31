// Reads docs/00-governance/GLOSSARY.md: [{ term, text, scale, group }], with LaTeX and Markdown turned into plain text.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const SUP = { 2: '²', 3: '³', 4: '⁴', '2+': '²⁺', '+': '⁺', '-': '⁻', p: 'ᵖ' };
export const plain = (s) => s.replace(/\$([^$]*)\$/g, (_, t) => t
  .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2').replace(/_\{?\\text\{([^}]*)\}\}?/g, '_$1').replace(/\\text\{([^}]*)\}/g, '$1').replace(/_\{([^}]*)\}/g, '_$1').replace(/\\sigma/g, 'σ').replace(/\\Delta\s*/g, 'Δ').replace(/\\mu\s*/g, 'µ').replace(/\\in/g, 'between').replace(/\\to/g, '→')
  .replace(/\^\{?([^{}\s/)]+)\}?/g, (m, e) => SUP[e] ?? m).replace(/\\[,;]?/g, '')).replace(/`([^`]*)`/g, '$1').replace(/\*\*([^*]*)\*\*/g, '$1').replace(/between \[0, 1\]/g, 'between 0 and 1').replace(/\s+/g, ' ').trim();

export function readGlossary(root) {
  let group = ''; const out = [];
  for (const line of readFileSync(join(root, 'docs/00-governance/GLOSSARY.md'), 'utf8').split('\n')) {
    const h = /^#{2,3}\s+(?:\d+\.\s*)?(.+)/.exec(line); if (h) group = plain(h[1]);
    const m = /^\|\s*\*\*(.+?)\*\*\s*\|\s*(.+)\s*\|\s*(.+?)\s*\|\s*$/.exec(line); if (m) out.push({ term: plain(m[1]), text: plain(m[2]), scale: plain(m[3]), group });
  }
  return out;
}
