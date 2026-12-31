import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('the About page shows numbers, a QR code, diagrams and checks', async ({ page }) => {
  const bad: string[] = [];
  page.on('response', (r) => { if (r.status() >= 400) bad.push(r.url()); });
  await page.goto('about', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { level: 1, name: 'About CORTEXIA' })).toBeVisible();
  await page.getByRole('region', { name: 'Share' }).getByRole('combobox').selectOption('lab-hodgkin-huxley');
  await expect(page.getByRole('img', { name: /QR code for .*lab\/MODEL-001/ })).toBeVisible();
  await page.getByRole('button', { name: 'How it works' }).click();
  await expect(page).toHaveURL(/about\/design$/);
  await page.getByRole('region', { name: 'Decisions' }).getByRole('combobox').selectOption({ index: 5 });
  await expect(page.getByRole('img', { name: /Decisions: ADR-006/ })).toBeVisible();
  await page.getByRole('button', { name: 'Checks', exact: true }).click();
  await expect(page.getByRole('table').first().getByRole('row')).toHaveCount(11);
  await page.getByRole('button', { name: 'Files', exact: true }).click();
  await page.getByRole('group', { name: 'Files sections' }).getByRole('button', { name: 'Schemas' }).click();
  await expect(page.locator('[data-library="about"] .cx-thumb').first()).toBeVisible();
  expect(bad).toEqual([]);
});

test('the logo stands still with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('about', { waitUntil: 'networkidle' });
  const logo = page.getByRole('img', { name: 'CORTEXIA logo' });
  await expect(logo.locator('svg')).toBeVisible();
  const first = await logo.innerHTML();
  await page.waitForTimeout(600);
  expect(await logo.innerHTML()).toBe(first);
});

test('the About pages pass the accessibility check', async ({ page }) => {
  test.setTimeout(90_000);
  for (const r of ['about', 'about/design', 'about/checks', 'about/files']) {
    await page.goto(r, { waitUntil: 'networkidle' });
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html.slice(0, 140)}`), r).toEqual([]);
  }
});
