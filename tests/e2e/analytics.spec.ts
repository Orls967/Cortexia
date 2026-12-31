import { expect, test } from '@playwright/test';

test('opens examples of every kind and leads to the matching workspace', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const choose = async (value: string) => { await page.goto('analytics/import', { waitUntil: 'domcontentloaded' }); await page.getByLabel('Or an example').selectOption(value); };
  await choose('samples/csv/sample-erp-p100-n170-synthetic.csv');
  await expect(page.getByRole('status')).toContainText('6 events read');
  await page.getByRole('button', { name: 'Open in Signals' }).click();
  await expect(page.locator('body')).toContainText(/Event-Related Potential Average \(n=\d trials/);
  await choose('samples/recordings/rec-connectome-dk68-fc-rest.json');
  await page.getByRole('button', { name: 'Open in Networks' }).click();
  await expect(page.locator('.cx-kpi-grid')).toContainText('68 / 342');
  await choose('samples/importer-fixtures/invalid-non-square-matrix.json');
  await expect(page.getByRole('alert')).toContainText('must be square');
  expect(errors).toEqual([]);
});

test('shows the limits next to every method and opens its test data', async ({ page }) => {
  await page.goto('analytics/spikes', { waitUntil: 'networkidle' });
  await page.getByRole('region', { name: 'Which method' }).getByRole('combobox').selectOption('012');
  await expect(page.getByAltText(/what it needs, when it goes wrong/)).toHaveAttribute('src', /analytic-012-limits\.svg$/);
  await page.getByRole('button', { name: 'Step by step' }).click();
  await expect(page.getByAltText(/what it needs, when it goes wrong/)).toBeVisible();
  await page.getByRole('button', { name: 'Open the test data here' }).click();
  await expect(page.locator('body')).toContainText('PSTH (Unit 0');
});
