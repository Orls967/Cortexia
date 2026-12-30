// Records the real app: studio videos, app screenshots and share images. Run `npm run build` first.
// Usage: node scripts/assets/gen-screens.mjs [videos|shots] [name part]     (videos need ffmpeg)
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { preview } from 'vite';
import { ASSETS, ROOT } from './kernels.mjs';
import { launch } from './png.mjs';
import { encoder } from './video.mjs';

const [, , what = 'all', only = ''] = process.argv, FPS = 24;
const server = await preview({ root: ROOT, preview: { port: 4392, host: '127.0.0.1' }, logLevel: 'error' }), base = 'http://127.0.0.1:4392/Cortexia/';
const browser = await launch();
const slider = (page, label, value) => page.evaluate(([l, v]) => {
  const el = [...document.querySelectorAll('input[type=range]')].find((e) => (e.getAttribute('aria-label') ?? e.closest('label, div')?.textContent ?? '').includes(l));
  if (!el) throw new Error(`no slider ${l}`);
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, String(v)); el.dispatchEvent(new Event('input', { bubbles: true }));
}, [label, value]);
const press = (page, text) => page.evaluate((t) => { const b = [...document.querySelectorAll('button')].find((e) => e.textContent.trim().startsWith(t)); if (!b) throw new Error(`no button ${t}`); b.click(); }, text);
const turn = (page, right = true) => page.evaluate((k) => document.querySelector('.cx-studio-stage').dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true })), right ? 'ArrowRight' : 'ArrowLeft');

const S = 'media/showcases/showcase-', D = 'docs-media/demo-', L = 'docs-media/videos-ext/loop-';
/** [file, route, seconds, setup(page), step(page, frame, frames)]. A full turn is 72 key steps of 5 degrees. */
const VIDEOS = [
  [`${S}studio-a-glass-brain-orbit`, 'explore/anatomy', 6, async (p) => { await slider(p, 'Cortex Opacity', 0.18); }, async (p, i) => { if (i % 2 === 0) await turn(p); }],
  [`${S}studio-a-tractography-flow`, 'explore/anatomy', 6, async (p) => { await slider(p, 'Cortex Opacity', 0.06); for (const l of ['Limbic', 'Subcortical']) await press(p, l); }, async (p, i) => { if (i % 2 === 0) await turn(p); }],
  [`${D}studio-a-slicing`, 'explore/anatomy', 6, async (p) => { await press(p, 'Right Lat'); }, async (p, i, n) => { await slider(p, 'Sagittal Clip', Math.round(75 - 75 * (1 - Math.abs((2 * i) / n - 1)))); }],
  [`${S}studio-b-saltatory-ap`, 'explore/cellular', 5, async (p) => { await press(p, 'Myelinated Axon'); }, async () => {}],
  [`${D}studio-b-saltatory`, 'explore/cellular', 6, async () => {}, async (p, i, n) => { if (i === Math.floor(n / 2)) await press(p, 'Myelinated Axon'); }],
  [`${L}neuron-3d-turntable`, 'explore/cellular', 6, async () => {}, async (p, i) => { if (i % 2 === 0) await turn(p); }],
  [`${S}studio-c-synaptic-vesicle-release`, 'explore/synapses', 8, async () => {}, async (p, i, n) => { await slider(p, 'Synaptic transmission stage', Math.min(5, Math.floor((i / n) * 6))); }],
  [`${D}studio-c-synapse`, 'explore/synapses', 8, async (p) => { await press(p, 'PSD & Receptors'); }, async (p, i, n) => { await slider(p, 'Synaptic transmission stage', Math.min(5, Math.floor((i / n) * 6))); }],
  [`${L}synapse-6stage-cycle`, 'explore/synapses', 9, async (p) => { await press(p, 'Active Zone'); }, async (p, i, n) => { await slider(p, 'Synaptic transmission stage', Math.min(5, Math.floor((i / n) * 6))); if (i % 6 === 0) await turn(p, i < n / 2); }],
  [`${S}studio-d-dk68-connectome-plv`, 'explore/circuits', 6, async () => {}, async (p, i) => { if (i % 2 === 0) await turn(p); }],
  [`${D}studio-d-connectome`, 'explore/circuits', 6, async (p) => { await press(p, 'Dorsal'); }, async (p, i, n) => { if (i === Math.floor(n / 2)) await press(p, 'Coronal'); }],
  [`${L}connectome-68-orbit`, 'explore/circuits', 6, async () => {}, async (p, i, n) => { if (i % 2 === 0) await turn(p, false); if (i % 12 === 0) await p.evaluate((v) => { const el = [...document.querySelectorAll('.cx-studio ~ * input[type=range], input[type=range]')].find((e) => e.max === '0.9'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, String(v)); el.dispatchEvent(new Event('input', { bubbles: true })); }, 0.1 + 0.4 * (1 - Math.abs((2 * i) / n - 1))); }],
];
async function record([rel, route, seconds, setup, step]) {
  const page = await browser.newPage({ viewport: { width: 1320, height: 900 } });
  await page.clock.install(); await page.goto(base + route);
  await page.addStyleTag({ content: '.cx-studio-stage{position:fixed!important;inset:0!important;width:960px!important;height:540px!important;max-height:none!important;z-index:9999;border-radius:0!important}.cx-studio-hint,.cx-tooltip,.cx-studio-stage button{display:none!important}' });
  await page.waitForSelector('.cx-studio-stage canvas'); await page.waitForTimeout(2500);
  await setup(page); await page.waitForTimeout(1200); await page.clock.pauseAt(new Date(Date.now() + 60000));
  const n = Math.round(seconds * FPS), enc = encoder(join(ASSETS, `${rel}.webm`), FPS), clip = { x: 0, y: 0, width: 960, height: 540 };
  for (let i = 0; i < n; i++) {
    await step(page, i, n); await page.clock.runFor(Math.round(1000 / FPS));
    const buf = await page.screenshot({ clip, type: 'png' });
    if (rel.startsWith(S) && i === Math.floor(n * 0.55)) writeFileSync(join(ASSETS, `${rel}-poster.png`), buf);
    await enc.write(buf);
  }
  await enc.end(); await page.close(); console.log('video', rel);
}

if (what !== 'shots') for (const v of VIDEOS) if (v[0].includes(only)) await record(v);
await browser.close(); await server.close();
process.exit(0);
