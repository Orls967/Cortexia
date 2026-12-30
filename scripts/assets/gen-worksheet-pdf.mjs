// Prints every worksheet SVG that has no PDF (or all of them with --all) to an A4 page with real, selectable text.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS } from './kernels.mjs';
import { launch } from './png.mjs';
const dir = join(ASSETS, 'worksheets'), todo = readdirSync(dir).filter((f) => f.endsWith('.svg') && (process.argv.includes('--all') || !existsSync(join(dir, f.replace('.svg', '.pdf'))))), browser = await launch(), page = await browser.newPage();
for (const f of todo) { await page.setContent(`<style>@page{size:A4;margin:0}body{margin:0}svg{display:block;width:210mm;height:297mm}</style>${readFileSync(join(dir, f), 'utf8')}`); await page.pdf({ path: join(dir, f.replace('.svg', '.pdf')), format: 'A4', printBackground: true, pageRanges: '1' }); console.log(f); }
await browser.close();
