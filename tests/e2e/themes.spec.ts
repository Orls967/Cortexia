import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// The About page says that text contrast is checked in all themes. This is that check.
const PAGES = ['explore/observatory', 'explore/anatomy', 'explore/synapses', 'lab/MODEL-001', 'lab/digital-twin/EXP-040', 'analytics/signals', 'knowledge/equations', 'knowledge/ANAT-HIPPOCAMPUS', 'research', 'learn', 'about', 'about/checks'];

for (const theme of ['dark-observatory', 'oled-midnight', 'light-print', 'high-contrast', 'deuteranopia-safe', 'tritanopia-safe']) {
  test(`text has enough contrast in the theme ${theme}`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.addInitScript((id) => localStorage.setItem('cortexia-theme', id), theme);
    const found: string[] = [];
    for (const route of PAGES) {
      await page.goto(route, { waitUntil: 'networkidle' });
      if (theme !== 'dark-observatory') await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const { violations } = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
      for (const n of violations.flatMap((v) => v.nodes)) found.push(`${route}: ${n.html.slice(0, 110)} ${n.any[0]?.message.match(/contrast of [\d.]+ \([^)]*\)/)?.[0] ?? ''}`);
    }
    expect(found).toEqual([]);
  });
}
