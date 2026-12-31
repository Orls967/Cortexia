// Records the real app: studio videos, app screenshots and share images. Run `npm run build` first.
// Usage: node scripts/assets/gen-screens.mjs [videos|shots] [name part]     (videos need ffmpeg)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { preview } from 'vite';
import { PAGES } from '../route-meta.mjs';
import { ASSETS, ROOT } from './kernels.mjs';
import { launch } from './png.mjs';
import { encoder } from './video.mjs';

const [, , what = 'all', only = ''] = process.argv, FPS = 24;
if (!['all', 'videos', 'shots'].includes(what)) { console.error('Use videos, shots or all'); process.exit(1); }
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

// ---- Screenshots and share images: pictures of the running app, never mock-ups
const RUN = async (p) => { await p.getByRole('button', { name: /Run/ }).first().click(); await p.waitForTimeout(2500); };
const TWIN = async (p) => { await p.getByRole('main').locator('.cx-btn-primary').first().click(); await p.waitForTimeout(6000); };
const RUNS = async (p) => { for (const m of ['MODEL-001', 'MODEL-008', 'MODEL-009']) { await p.goto(`${base}lab/${m}`, { waitUntil: 'networkidle' }); await RUN(p); } await p.goto(`${base}research`, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500); };
const taken = new Map();
/** Screenshot of a page as a data URI. Tour hints and notices are not shown. */
async function shot(route, w, h, { act, scroll, focus, pad = 14 } = {}) {
  const key = [route, w, h, scroll, focus].join('|'); if (taken.has(key)) return taken.get(key);
  const page = await browser.newPage({ viewport: focus ? { width: 1240, height: 1700 } : { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await page.goto(base + route, { waitUntil: 'networkidle' }); await page.waitForTimeout(2200); if (act) await act(page);
  if (scroll) { await page.locator(scroll).first().evaluate((e) => e.scrollIntoView({ block: 'start' })); await page.waitForTimeout(600); }
  let clip;
  if (focus) { // only the interesting part of the page: the element and what follows it, without the navigation
    await page.addStyleTag({ content: '.cx-rail{display:none!important}' }); await page.waitForTimeout(900);
    const el = await (await page.locator(focus).filter({ visible: true }).first().evaluateHandle((e) => (e.closest('.cx-studio-stage') ? e : e.closest('.cx-card') ?? e))).asElement(); await el.evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 200)); await page.waitForTimeout(500);
    const q = await el.boundingBox(); clip = { x: Math.max(0, Math.min(1240 - w, q.x - pad)), y: Math.max(0, Math.min(1700 - h, q.y - pad)), width: w, height: h };
  }
  const buf = await page.screenshot(clip ? { clip } : {}); await page.close(); const uri = `data:image/png;base64,${buf.toString('base64')}`; taken.set(key, uri); return uri;
}
async function write(rel, w, h, html) {
  const file = join(ASSETS, rel); if (!existsSync(file)) throw new Error(`${rel} does not exist`);
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); await page.setContent(html); await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode()))); await page.evaluate(() => document.fonts.ready);
  const over = await page.evaluate(() => [...document.querySelectorAll('h1,h2,p,figcaption')].some((e) => e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().bottom > innerHeight)); if (over) throw new Error(`${rel}: text does not fit`);
  const png = await page.screenshot();
  if (rel.endsWith('.webp')) { const uri = await page.evaluate(async (u) => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', 0.86); }, `data:image/png;base64,${png.toString('base64')}`); writeFileSync(file, Buffer.from(uri.split(',')[1], 'base64')); }
  else writeFileSync(file, png);
  await page.close(); console.log('image', rel);
}
const face = (f, w) => `@font-face{font-family:Inter;font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(join(ASSETS, `fonts/Inter-${f}.woff2`)).toString('base64')})}`, MARK = `data:image/svg+xml;base64,${readFileSync(join(ASSETS, 'brand/cortexia-mark-color.svg')).toString('base64')}`;
const CSS = `<style>${face('Regular', 400)}${face('Bold', 700)}*{box-sizing:border-box;margin:0}body{background:#0a0e17;color:#f1f5f9;font-family:Inter,system-ui,sans-serif;overflow:hidden}img{display:block}.shot{border:1px solid #334155;border-radius:10px;overflow:hidden;background:#0a0e17}.shot img{width:100%}p{color:#cbd5e1}</style>`;
const full = (uri) => `${CSS}<img src="${uri}">`, brand = (px) => `<div style="display:flex;align-items:center;gap:${px * 0.35}px;font-weight:700;letter-spacing:.06em;font-size:${px * 0.55}px"><img src="${MARK}" width="${px}" height="${px}">CORTEXIA</div>`;
if (what !== 'videos') {
  const img = async (rel, w, h, f) => { if (rel.includes(only)) await write(rel, w, h, await f()); };
  for (const [n, route, o] of [['comp-lab', 'lab/MODEL-001', { act: RUN }], ['observatory', 'explore/observatory'], ['studio-a', 'explore/anatomy']]) await img(`pwa/screenshots/pwa-desktop-${n}-1280x720.png`, 1280, 720, async () => full(await shot(route, 1280, 720, o)));
  for (const [n, route, o] of [['anatomy', 'explore/anatomy', { scroll: '.cx-studio-stage' }], ['lab', 'lab/MODEL-001', { act: RUN }], ['observatory', 'explore/observatory']]) await img(`pwa/screenshots/pwa-mobile-${n}-390x844.png`, 390, 844, async () => full(await shot(route, 390, 844, o)));
  for (const [n, route, o] of [['desktop-observatory', 'explore/observatory'], ['lab-hh', 'lab/MODEL-001', { act: RUN }], ['studio-a-brain', 'explore/anatomy']]) await img(`social/showcase-${n}.webp`, 1920, 1080, async () => full(await shot(route, 1920, 1080, o)));
  await img('social/showcase-mobile-responsive.webp', 1920, 1080, async () => { const S = []; for (const [t, ...a] of [['Observatory', 'explore/observatory', 390, 844], ['Brain in 3D', 'explore/anatomy', 390, 844, { scroll: '.cx-studio-stage' }], ['Computational Lab', 'lab/MODEL-001', 390, 844, { act: RUN }], ['Lessons', 'learn', 390, 844]]) S.push(`<figure><div class="shot" style="width:390px;border-radius:26px;border-width:3px">${`<img src="${await shot(...a)}">`}</div><figcaption style="text-align:center;font-size:26px;margin-top:22px">${t}</figcaption></figure>`); return `${CSS}<div style="height:1080px;display:flex;align-items:center;justify-content:space-evenly">${S.join('')}</div>`; });
  const share = (title, text, uri, w = 1200, h = 630) => `${CSS}<div style="height:${h}px;padding:44px 0 0 56px;position:relative"><div style="width:${w * 0.36}px">${brand(44)}<h1 style="font-size:46px;line-height:1.14;margin:58px 0 20px;letter-spacing:-.01em">${title}</h1><p style="font-size:22px;line-height:1.42">${text}</p></div><div class="shot" style="position:absolute;left:${w * 0.43}px;top:64px;width:${w * 0.62}px">${`<img src="${uri}">`}</div><div style="position:absolute;left:56px;bottom:34px;font-size:18px;color:#7dd3fc">orls967.github.io/Cortexia</div></div>`;
  for (const [file, route, title, focus, act] of [['analytics-networks', 'analytics/networks', 'Brain networks', 'main canvas'], ['analytics-signals', 'analytics/signals', 'Signal analysis', 'main canvas'], ['analytics-spikes', 'analytics/spikes', 'Spike trains', 'main canvas'], ['analytics-stats', 'analytics/stats', 'Statistics', 'main input[type="number"], main textarea, main .cx-card'], ['digital-twin-suite', 'lab/digital-twin/EXP-040', 'Digital Twin', 'main canvas', TWIN], ['knowledge-datasets', 'knowledge/datasets', 'Data sets', 'main .cx-grid-auto, main .cx-card'], ['knowledge-equations', 'knowledge/equations', 'Equations', 'main .cx-card'], ['knowledge-graph', 'knowledge/graph', 'Knowledge graph', 'main canvas, main svg[role]'], ['knowledge-references', 'knowledge/references', 'Sources', 'main .cx-card'], ['knowledge-validation', 'knowledge/validation', 'Validation', 'main .cx-card'], ['research-notebooks', 'research/notebook', 'Notebooks', 'main .cx-card'], ['research-workspace', 'research', 'Runs and comparisons', 'main .cx-card, main table, main canvas', RUNS]])
    await img(`social/subroutes/og-${file}.png`, 1200, 630, async () => { const d = PAGES.find((p) => p[0] === route); if (!d) throw new Error(route); return share(title, d[2].split(/(?<=[.!?]) /)[0], await shot(route, 900, 660, { focus, ...(act ? { act } : {}) })); });
  const four = [['Brain', 'explore/anatomy'], ['Cells', 'explore/cellular'], ['Synapse', 'explore/synapses'], ['Networks', 'explore/circuits']], tile = async ([t, route, act], w) => `<figure style="width:${w}px"><div class="shot">${`<img src="${await shot(route, 960, 600, { focus: '.cx-studio-stage, main canvas', ...(act ? { act } : {}) })}">`}</div><figcaption style="font-size:${Math.round(w / 26)}px;margin-top:10px">${t}</figcaption></figure>`;
  const LAB = ['Computational Lab', 'lab/MODEL-001', RUN], SIG = ['Signal analysis', 'analytics/signals'];
  await img('social/github-social-preview.png', 1280, 640, async () => share('Explore the brain. Model its dynamics.', '3D studios, 28 models, signal analysis and lessons in the browser.', await shot('explore/anatomy', 900, 660, { focus: '.cx-studio-stage' }), 1280, 640));
  await img('presentation/press-kit-preview-collage.png', 1920, 1080, async () => `${CSS}<div style="padding:44px 56px">${brand(48)}<div style="display:flex;flex-wrap:wrap;gap:24px 36px;margin-top:30px;justify-content:space-between">${await tile(four[0], 570)}${await tile(four[1], 570)}${await tile(four[2], 570)}${await tile(four[3], 570)}${await tile(LAB, 570)}${await tile(SIG, 570)}</div></div>`);
  await img('presentation/readme-hero-banner-v2-ultrawide.png', 2400, 800, async () => `${CSS}<div style="display:flex;height:800px;align-items:center;gap:70px;padding:0 80px"><div style="width:640px;flex:none">${brand(84)}<h1 style="font-size:64px;line-height:1.12;margin:44px 0 24px">Explore the brain. Model its dynamics.</h1><p style="font-size:30px;line-height:1.4">Four 3D studios, 28 models, signal analysis and lessons. Free, in the browser.</p></div><div style="display:flex;flex-wrap:wrap;gap:22px;width:1530px">${await tile(four[0], 494)}${await tile(four[1], 494)}${await tile(four[2], 494)}${await tile(four[3], 494)}${await tile(LAB, 494)}${await tile(SIG, 494)}</div></div>`);
}
await browser.close(); await server.close();
process.exit(0);
