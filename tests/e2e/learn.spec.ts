import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('a quiz is answered to the end and the result is kept', async ({ page }) => {
  await page.goto('learn', { waitUntil: 'networkidle' });
  await page.getByRole('main').getByRole('link', { name: /5\. Synapses and learning/ }).click();
  await page.getByRole('button', { name: 'Quiz', exact: true }).click();
  for (let i = 0; i < 6; i++) {
    await expect(page.getByText(`Question ${i + 1} of 6`)).toBeVisible();
    await page.getByRole('group', { name: /\?$/ }).getByRole('button').first().click();
    await page.getByRole('button', { name: i === 5 ? 'See the result' : 'Next question' }).click();
  }
  await expect(page.getByRole('heading', { name: /^\d of 6 right$/ })).toBeVisible();
  await page.goto('learn', { waitUntil: 'networkidle' });
  await expect(page.getByText(/Quiz: \d of 6 right/)).toBeVisible();
});

test('a flashcard is turned and a calculated answer is checked', async ({ page }) => {
  await page.goto('learn/mod-07?view=cards', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Show the answer' }).click();
  await page.getByRole('button', { name: 'I knew it' }).click();
  await expect(page.getByText(/^25 cards left/)).toBeVisible();
  await page.getByRole('button', { name: 'Problems', exact: true }).click();
  const first = page.getByLabel('Your answer in mV').first();
  await first.fill('-60');
  await page.getByRole('button', { name: 'Check' }).first().click();
  await expect(page.getByText('Too high.')).toBeVisible();
  await first.fill('−95');
  await page.getByRole('button', { name: 'Check' }).first().click();
  await expect(page.getByText(/^Right\./)).toBeVisible();
});

test('a page of the app leads to its lesson', async ({ page }) => {
  await page.goto('lab/digital-twin/EXP-041', { waitUntil: 'networkidle' });
  await page.getByRole('main').getByRole('link', { name: 'Digital Twin: learning a sequence' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Digital Twin: learning a sequence' })).toBeVisible();
});

test('learning pages pass the accessibility check', async ({ page }) => {
  test.setTimeout(120_000);
  for (const r of ['learn', 'learn/mod-05', 'learn/mod-05?view=quiz', 'learn/mod-05?view=cards', 'learn/mod-05?view=problems', 'learn/mod-05?view=sheets']) {
    await page.goto(r, { waitUntil: 'networkidle' });
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html.slice(0, 120)}`), r).toEqual([]);
  }
});
