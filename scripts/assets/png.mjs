// Renders generated SVG figures to PNG with a real browser, so text and colours match what the app shows.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import { ASSETS } from './kernels.mjs';

export async function launch() { try { return await chromium.launch({ channel: 'chrome' }); } catch { return chromium.launch(); } }

export async function renderPngs(items) {
  if (!items.length) return;
  const browser = await launch();
  for (const { path, svg, scale = 1.5 } of items) {
    const [, w, h] = svg.match(/width="(\d+)" height="(\d+)" role/).map(Number);
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
    await page.setContent(`<style>body{margin:0}svg{display:block}</style>${svg}`);
    writeFileSync(join(ASSETS, path), await page.screenshot({ omitBackground: false }));
    await page.close();
  }
  await browser.close();
}
