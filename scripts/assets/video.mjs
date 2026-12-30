// Turns a function that draws an SVG frame into a WebM loop: Chrome renders the frames, ffmpeg encodes them (VP9).
import { spawn, spawnSync } from 'node:child_process';
import { launch } from './png.mjs';

export const hasFfmpeg = () => spawnSync('ffmpeg', ['-version']).status === 0;

export function encoder(out, fps) {
  const p = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libvpx-vp9', '-crf', '34', '-b:v', '0', '-pix_fmt', 'yuv420p', '-row-mt', '1', '-an', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((ok, no) => p.on('close', (c) => (c ? no(new Error(`ffmpeg ${c}: ${out}`)) : ok())));
  return { write: (buf) => new Promise((ok) => (p.stdin.write(buf) ? ok() : p.stdin.once('drain', ok))), end: () => { p.stdin.end(); return done; } };
}

/** jobs: [{ out, poster?, seconds, frame(t 0…1) → svg }]. Every SVG is 960 × 540. */
export async function renderVideos(jobs, fps = 24) {
  const browser = await launch(), page = await browser.newPage({ viewport: { width: 960, height: 540 } });
  await page.setContent('<style>body{margin:0;background:#0a0e17}svg{display:block}</style><div id="f"></div>');
  for (const j of jobs) {
    const n = Math.round(j.seconds * fps), enc = encoder(j.out, fps);
    for (let i = 0; i < n; i++) {
      await page.evaluate(async (s) => { document.getElementById('f').innerHTML = s; await Promise.all([...document.querySelectorAll('image')].map((e) => { const im = new Image(); im.src = e.getAttribute('href'); return im.decode().catch(() => {}); })); }, j.frame(i / n));
      const buf = await page.screenshot({ type: 'png' });
      if (j.poster && i === Math.round(n * (j.posterAt ?? 0.6))) { const { writeFileSync } = await import('node:fs'); writeFileSync(j.poster, buf); }
      await enc.write(buf);
    }
    await enc.end(); console.log('video', j.out.split('/').pop());
  }
  await browser.close();
}
