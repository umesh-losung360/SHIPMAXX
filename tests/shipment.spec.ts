import { expect, test } from '../fixtures/playwright-test';

test('open Shipmaxx QA website', async ({ page }) => {
  await page.goto('/', {
    waitUntil: 'domcontentloaded',
  });

  await expect(page.getByRole('heading', { name: /Welcome back/i })).toBeVisible({ timeout: 30000 });
});
