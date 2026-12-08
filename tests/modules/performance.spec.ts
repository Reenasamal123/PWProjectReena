import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../support/auth';

test('Performance module opens', async ({ page }) => {
  await loginAsAdmin(page);
  await page.getByRole('link', { name: 'Performance', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Performance' })).toBeVisible();
});