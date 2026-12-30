import { expect, test } from '@playwright/test';

// The visual library inside the pages: each block is used the way a reader would use it.
test.describe('Lab, physiology and Digital Twin with the library', () => {
  test('a direct link to a model runs that model', async ({ page }) => {
    await page.goto('lab/MODEL-010', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toContainText('Passive Cable');
    await expect(page.getByText('Electrotonic length L')).toBeVisible();
  });

  test('ready-made experiments, drugs and an own file run in the Lab', async ({ page }) => {
    await page.goto('lab/MODEL-001', { waitUntil: 'networkidle' });
    const shelf = page.getByRole('region', { name: 'Ready-made experiments' });
    await shelf.getByRole('button', { name: '▶ 2 µA/cm²' }).click();
    await expect(page.getByText('Loaded setup: 2 µA/cm²')).toBeVisible();
    await expect(page.locator('#lab-results').getByText(/^0 spikes$/)).toBeVisible();
    await shelf.getByRole('button', { name: 'Drugs and changes' }).click();
    await shelf.getByRole('button', { name: 'Cadmium blocks calcium channels' }).click();
    await shelf.getByRole('button', { name: '▶ Changed' }).click();
    await expect(page.locator('h1')).toHaveText('Morris–Lecar');

    const saved = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Save Setup' }).click();
    const file = await (await saved).path();
    await shelf.getByRole('button', { name: 'Your file' }).click();
    await shelf.getByLabel('Setup file').setInputFiles({ name: 'broken.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') });
    await expect(shelf.getByRole('alert')).toContainText('not a CORTEXIA setup file');
    await shelf.getByLabel('Setup file').setInputFiles(file);
    await shelf.getByRole('button', { name: /^▶ Morris–Lecar/ }).click();
    await expect(page.getByText(/Loaded setup: Morris–Lecar/)).toBeVisible();
  });

  test('a preset equals its stored run, and the run can be stepped through', async ({ page }) => {
    await page.goto('lab/MODEL-001', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Anodal break excitation' }).click();
    await page.getByRole('button', { name: /Run Simulation/ }).click();
    await page.getByRole('button', { name: 'Compare with a preset' }).click();
    const text = page.getByText(/Typical difference/);
    await expect(text).toBeVisible();
    await expect.poll(async () => Number(/difference ([\d.e-]+)/.exec((await text.textContent())!)![1])).toBeLessThan(0.05);
    await page.getByRole('button', { name: 'Step through the run' }).click();
    const slider = page.getByLabel('Moment of the run');
    await page.getByRole('button', { name: 'Forward' }).click();
    await expect.poll(() => slider.inputValue()).not.toBe('0');
  });

  test('parameter ranges, calculators and sounds open on request', async ({ page }) => {
    await page.goto('lab/MODEL-001', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Range and effect of Maximum sodium conductance' }).click();
    await expect(page.locator('[data-entity-media^="PARAM-"] img')).toBeVisible();
    await page.getByRole('button', { name: 'Two spikes in a row at a synapse' }).click();
    await expect(page.frameLocator('iframe.cx-widget').getByText('Second ÷ first')).toBeVisible();

    await page.goto('explore/physiology/MECH-043', { waitUntil: 'networkidle' });
    await expect(page.getByRole('region', { name: 'Mechanisms' }).getByRole('combobox').first()).toHaveValue('MECH-043');
    const listen = page.getByRole('button', { name: 'Listen: Alpha' });
    await listen.click();
    await expect(listen).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Hear this run' }).click();
    await expect(page.getByRole('button', { name: '■ Stop' }).first()).toBeVisible();
  });

  test('Digital Twin shows every stage of each pipeline', async ({ page }) => {
    for (const [id, n] of [['EXP-040', 5], ['EXP-041', 4], ['EXP-042', 4]] as const) {
      await page.goto(`lab/digital-twin/${id}`, { waitUntil: 'networkidle' });
      const box = page.getByRole('region', { name: 'The pipeline in pictures' }), stages = box.getByRole('group', { name: 'Stage' }).getByRole('button');
      await expect(stages).toHaveCount(n);
      for (let i = 0; i < n; i++) {
        await stages.nth(i).click();
        const img = box.getByRole('img', { name: new RegExp(`^Stage ${i + 1}:`) });
        await img.scrollIntoViewIfNeeded();
        await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.naturalWidth)).toBeGreaterThan(0);
      }
    }
  });
});
