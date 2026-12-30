// Contact sheet of GLB files for visual checks: node scripts/assets/sheet3d.mjs out.png columns file.glb …  (paths relative to public/assets)
import { createServer } from 'vite';
import { ROOT } from './kernels.mjs';
import { launch } from './png.mjs';
const [out, cols, ...files] = process.argv.slice(2), S = 300;
const server = await createServer({ root: ROOT, configFile: false, base: '/', server: { port: 5299, hmr: false, watch: null }, logLevel: 'error', plugins: [{ name: 'sheet', configureServer(s) { s.middlewares.use('/__sheet', (_, r) => { r.setHeader('Content-Type', 'text/html'); r.end('<body style="margin:0;background:#0b1220"><div id="g" style="display:grid"></div><script type="module" src="/scripts/assets/sheet3d-page.js"></script>'); }); } }] });
await server.listen();
const browser = await launch(), page = await browser.newPage({ viewport: { width: cols * S, height: Math.ceil(files.length / cols) * (S + 18) } }); page.on('pageerror', (e) => console.log('page', e.message));
await page.addInitScript((d) => { window.sheet = d; }, { files, cols: Number(cols), S }); await page.goto('http://localhost:5299/__sheet'); await page.waitForFunction('window.done', null, { timeout: 120000 }); await page.screenshot({ path: out }); await browser.close(); await server.close();
