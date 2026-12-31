import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('library sections open with their content', async ({ page }) => {
  const missing: string[] = [];
  page.on('response', (r) => { if (r.status() >= 400) missing.push(r.url()); });
  await page.goto('knowledge/graph', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Best-connected entries' }).click();
  await page.getByLabel('Entry with many links').selectOption('MODEL-001');
  await page.getByRole('button', { name: 'Explore from here' }).click();
  await expect(page.getByRole('img', { name: /Hodgkin/ }).first()).toBeVisible();
  await page.goto('knowledge/equations/EQ-001', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Nernst Equilibrium Potential' })).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Gas constant' })).toBeVisible();
  await page.goto('knowledge/datasets/DSET-007', { waitUntil: 'networkidle' });
  await expect(page.getByText('not a reconstruction from the archive').first()).toBeVisible();
  await page.goto('knowledge/glossary', { waitUntil: 'networkidle' });
  await page.getByLabel('Find a word').fill('thalamus');
  await expect(page.getByText('Thalamus', { exact: true }).first()).toBeVisible();
  await page.goto('knowledge?kind=ASSET-&q=hippocampal', { waitUntil: 'networkidle' });
  await expect(page.getByAltText(/Preview of the 3D scene: Hippocampal/)).toBeVisible();
  expect(missing).toEqual([]);
});

test('an example becomes a report and a figure with its curves', async ({ page }) => {
  await page.goto('research/examples', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Open: What happens when a channel is blocked?' }).click();
  await expect(page.getByRole('button', { name: 'Runs (3)' })).toBeVisible();
  await page.getByRole('button', { name: 'Report, slides or poster' }).click();
  await page.getByLabel('Question').fill('Does the block stop the spikes?');
  await expect(page.getByLabel('Preview of the file')).toContainText('Does the block stop the spikes?');
  await page.getByRole('button', { name: 'Figure', exact: true }).click();
  await page.getByRole('button', { name: 'Calculate it again' }).click();
  await expect(page.getByRole('button', { name: 'Calculate it again' })).toHaveCount(0);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Save as PNG' }).click();
  expect((await download).suggestedFilename()).toBe('model-001-fig-nature-1col-89mm.png');
});

test('library and research pages pass the accessibility check', async ({ page }) => {
  test.setTimeout(120_000);
  for (const r of ['knowledge/graph', 'knowledge/equations/EQ-001', 'knowledge/datasets/DSET-001', 'knowledge/validation', 'knowledge/references', 'knowledge/glossary', 'research/examples', 'research/publish']) {
    await page.goto(r, { waitUntil: 'networkidle' });
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(violations.map((v) => `${r}: ${v.id} ${v.nodes[0]?.html.slice(0, 160)}`)).toEqual([]);
  }
});
