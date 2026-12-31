// Measures the BM-001 to BM-010 workloads of docs/14-quality-and-validation/PERFORMANCE_BENCHMARKS.md and writes the results.
// Kernels run in Node; browser workloads run in Chrome against a production build served by `vite preview`.
// Usage: node scripts/assets/gen-bench.mjs            (kernel workloads BM-004 to BM-009)
//        node scripts/assets/gen-bench.mjs --browser  (BM-001, 002, 003, 010; needs `npm run build` first)
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, withKernels } from './kernels.mjs';
import { figure, num, plot, text } from './svg.mjs';

const BUDGET = {
  'BM-001': ['Cold load of the Observatory: first contentful paint', 'ms', 1200, 'First contentful paint within 1.2 s'], 'BM-002': ['Studio A orbit: time per frame', 'ms', 1000 / 60, 'Mean of 60 frames per second (16.7 ms)'],
  'BM-003': ['Studio A hover pick: pointer move handling', 'ms', 1.5, '95th percentile below 1.5 ms'], 'BM-004': ['Hodgkin–Huxley run, 500 ms at dt 0.01 ms, RK4', 'ms', 35, 'At most 35 ms'],
  'BM-005': ['Hodgkin–Huxley current sweep, 25 runs of 200 ms, one thread', 'ms', 220, 'At most 220 ms with the worker pool'], 'BM-006': ['Brunel network, 1,000 neurons, 1,000 ms', 'ms', 450, 'At most 450 ms'],
  'BM-007': ['Kuramoto, 68 oscillators, 5,000 ms at dt 0.5 ms', 'ms', 120, 'At most 120 ms'], 'BM-008': ['Filter and Welch spectrum, 16 channels × 30 s at 256 Hz', 'ms', 80, 'At most 80 ms'],
  'BM-009': ['Morlet transform, 10 s at 256 Hz, 40 frequencies', 'ms', 150, 'At most 150 ms'], 'BM-010': ['20 studio switches: JavaScript heap after each switch', 'MB', null, 'Growth below 15 MB'],
};
const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };

function save(id, samples, environment, note = '') {
  const [workload, unit, budget, target] = BUDGET[id], stat = { p50: +q(samples, 0.5).toPrecision(4), p95: +q(samples, 0.95).toPrecision(4), p99: +q(samples, 0.99).toPrecision(4) }, low = id.toLowerCase();
  const growth = +(q(samples.slice(-5), 0.5) - q(samples.slice(0, 5), 0.5)).toFixed(2), met = id === 'BM-010' ? growth < 15 : id === 'BM-002' ? Math.round(1000 / (samples.reduce((x, y) => x + y, 0) / samples.length)) >= 60 : (id === 'BM-003' ? stat.p95 : stat.p50) <= budget;
  const old = JSON.parse(readFileSync(join(ASSETS, `samples/benchmark-baselines/${low}.baseline.json`), 'utf8'));
  writeFileSync(join(ASSETS, `samples/benchmark-baselines/${low}.baseline.json`), `${JSON.stringify({ schemaVersion: '1.1.0', benchmarkId: id, workload, desktopBudgetSpec: old.desktopBudgetSpec, mobileBudgetSpec: old.mobileBudgetSpec, unit, budget, target, measured: { ...stat, runs: samples.length, ...(id === 'BM-010' ? { growthMb: growth } : {}) }, targetMet: met, environment, ...(note ? { note } : {}) }, null, 1)}\n`);
  writeFileSync(join(ASSETS, `diagrams/benchmark-telemetry/tel-${low}.svg`), figure({ w: 640, id, title: workload, subtitle: `Target: ${target}. ${met ? 'Met' : 'Not met'} in this measurement.`, bodyH: 236, note: `${samples.length} measurements, ${environment}. One machine, so treat this as an order of magnitude.${note ? ` ${note}` : ''}` }, (b, T) => {
    const s = [['median', stat.p50], ['95th percentile', stat.p95], id === 'BM-010' ? ['growth', growth] : ['99th percentile', stat.p99]];
    return plot({ ...b, w: b.w - 130 }, { curves: [{ label: workload, x: samples.map((_, i) => i + 1), y: samples, points: true, line: samples.length < 200, r: samples.length > 100 ? 1.6 : 3 }], hlines: budget && q(samples, 1) > budget * 0.25 ? [{ y: budget, label: `target ${num(budget)} ${unit}` }] : [], legend: false, xLabel: id === 'BM-002' ? 'frame' : 'measurement', yLabel: unit }, T)
      + s.map(([l, v], i) => text(b.x + b.w - 118, b.y + 40 + i * 58, `${num(v, 3)} ${unit}`, { size: 18, weight: 600, fill: T.text }) + text(b.x + b.w - 118, b.y + 57 + i * 58, l, { size: 11, fill: T.muted })).join('');
  }));
  console.log(id, stat, 'budget', budget, met ? 'met' : 'NOT MET');
}

if (!process.argv.includes('--browser')) {
  await withKernels(async (K) => {
    const run = (n, o, reps, warm = 5) => { const m = K.MODELS.find((x) => x.id === n), c = K.configWith(m, o), out = []; for (let i = -warm; i < reps; i++) { const t = performance.now(); m.run(c); if (i >= 0) out.push(performance.now() - t); } return out; };
    const env = `Node ${process.version.split('.')[0]}, ${process.arch}, one thread`;
    save('BM-004', run('MODEL-001', { durationMs: 500, dtMs: 0.01 }, 100, 20), env);
    { const m = K.MODELS[0], c = K.configWith(m, { durationMs: 200 }), v = K.linspaceValues(0, 30, 25), out = []; for (let i = -3; i < 40; i++) { const t = performance.now(); K.runSweep(m, c, 'stimulus.amplitude', v); if (i >= 0) out.push(performance.now() - t); } save('BM-005', out, env, 'The app spreads a sweep over several workers, so it finishes sooner there.'); }
    save('BM-006', run('MODEL-021', { params: { N: 1000 }, durationMs: 1000 }, 20, 3), env);
    save('BM-007', run('MODEL-027', { params: { N_osc: 68 }, durationMs: 5000, dtMs: 0.5 }, 40), env);
    const F = await K.load('/src/kernels/analytics/filters.ts'), W = await K.load('/src/kernels/analytics/fft.ts'), S = await K.load('/src/kernels/analytics/spectral.ts');
    const fs = 256, sig = (n, k) => Float64Array.from({ length: n }, (_, i) => Math.sin((2 * Math.PI * 10 * i) / fs) + 0.4 * Math.sin((2 * Math.PI * (23 + k) * i) / fs + k)), time = (f, n) => { const o = []; for (let i = -5; i < n; i++) { const t = performance.now(); f(); if (i >= 0) o.push(performance.now() - t); } return o; };
    const ch = Array.from({ length: 16 }, (_, k) => sig(30 * fs, k)); save('BM-008', time(() => ch.forEach((x) => W.welchPsd(F.butterworthFilter(x, fs, { kind: 'bandpass', order: 4, f1: 1, f2: 40 }), fs)), 60), env);
    const x = sig(10 * fs, 1), fr = K.linspaceValues(2, 60, 40); save('BM-009', time(() => S.morletTransform(x, fs, fr), 60), env);
  });
} else {
  const { preview } = await import('vite'), { launch } = await import('./png.mjs');
  const server = await preview({ preview: { port: 4179, strictPort: true } }), base = 'http://localhost:4179/Cortexia', browser = await launch(), env = `Chrome ${browser.version().split('.')[0]}, ${process.platform} ${process.arch}, local server`;
  try {
    const fcp = []; for (let i = 0; i < 15; i++) { const c = await browser.newContext({ viewport: { width: 1920, height: 1080 } }), p = await c.newPage(); await p.goto(`${base}/explore/observatory`); fcp.push(await p.evaluate(() => new Promise((r) => { const e = performance.getEntriesByName('first-contentful-paint')[0]; if (e) r(e.startTime); else new PerformanceObserver((l) => r(l.getEntries()[0].startTime)).observe({ type: 'paint', buffered: true }); }))); await c.close(); }
    save('BM-001', fcp, env, 'Network time is close to zero because the server runs on the same machine.');
    const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } }); await p.goto(`${base}/explore/anatomy`); await p.waitForSelector('canvas'); await p.waitForTimeout(2500);
    const box = await p.locator('canvas').first().boundingBox(), cx = box.x + box.width / 2, cy = box.y + box.height / 2;
    await p.evaluate(() => { const w = window; w.__f = []; let l = performance.now(); const t = (n) => { w.__f.push(n - l); l = n; w.__r = requestAnimationFrame(t); }; w.__r = requestAnimationFrame(t); });
    await p.mouse.move(cx, cy); await p.mouse.down(); for (let i = 0; i < 160; i++) { await p.mouse.move(cx + 220 * Math.sin(i / 12), cy + 40 * Math.sin(i / 20)); await p.waitForTimeout(12); } await p.mouse.up();
    save('BM-002', (await p.evaluate(() => { cancelAnimationFrame(window.__r); return window.__f; })).slice(5, 185), env, 'The screen refresh limits the rate to 60 frames per second.');
    await p.evaluate(() => { const w = window, c = document.querySelector('canvas'); w.__m = []; const h = (e) => { if (e.__t) return; }; void h; const r = c.getBoundingClientRect(); for (let i = 0; i < 220; i++) { const x = r.left + r.width * (0.3 + 0.4 * Math.random()), y = r.top + r.height * (0.3 + 0.4 * Math.random()), ev = new PointerEvent('pointermove', { clientX: x, clientY: y, bubbles: true, pointerId: 1 }); const t = performance.now(); c.dispatchEvent(ev); w.__m.push(performance.now() - t); } });
    save('BM-003', (await p.evaluate(() => window.__m)).slice(20), env, 'Time of one synchronous pointer-move dispatch, including the ray cast.');
    const cdp = await p.context().newCDPSession(p), heap = []; await cdp.send('HeapProfiler.enable');
    for (let i = 0; i < 20; i++) { await p.evaluate((to) => { history.pushState({}, '', to); dispatchEvent(new PopStateEvent('popstate', { state: {} })); }, `/Cortexia/explore/${['cellular', 'synapses', 'circuits', 'anatomy'][i % 4]}`); await p.waitForSelector('canvas'); await p.waitForTimeout(1800); await cdp.send('HeapProfiler.collectGarbage'); heap.push((await cdp.send('Runtime.getHeapUsage')).usedSize / 1048576); }
    save('BM-010', heap, env, 'Growth compares the median of the last five switches with the first five.');
  } finally { await browser.close(); server.httpServer.close(); }
}
