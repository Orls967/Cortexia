import { expect, test } from '@playwright/test';

test.describe('Systems and Cognition with their pictures', () => {
  test('a system shows its pathway, 3D model and ring diagram', async ({ page }) => {
    await page.goto('explore/systems/SYS-MOTOR', { waitUntil: 'networkidle' });
    const atlas = page.getByRole('region', { name: 'Pathway of the system' });
    await expect(atlas.getByRole('img', { name: /^Pathway: Somatic Voluntary/ })).toBeVisible();
    await atlas.getByRole('button', { name: 'Pathway in 3D' }).click();
    await expect(atlas.locator('canvas')).toBeVisible();
    await atlas.getByRole('button', { name: 'How its parts are linked' }).click();
    await expect(atlas.getByRole('img', { name: /^Ring diagram/ })).toBeVisible();
  });

  test('a task runs from start to result with the keyboard', async ({ page }) => {
    test.setTimeout(90_000);
    await page.goto('explore/cognition/COG-PERCEPTION', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Try it yourself' }).click();
    await page.getByRole('button', { name: /^Start/ }).click();
    const task = page.getByRole('group', { name: 'Task: A square that is not there' });
    await expect(task.getByText(/^Round 1 of 16/)).toBeVisible();
    // F means "I see a square": right in half of the rounds.
    while (await task.getByText(/^Round/).isVisible()) { await page.keyboard.press('f'); await page.waitForTimeout(80); }
    await expect(task.getByRole('status')).toContainText('Discs form a square');
    await expect(task.getByRole('row', { name: /^Discs are turned –/ })).toBeVisible();
  });
});
