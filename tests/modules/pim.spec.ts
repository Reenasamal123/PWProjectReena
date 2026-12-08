import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../support/auth';

test('PIM module opens', async ({ page }) => {
  await loginAsAdmin(page);
  await page.getByRole('link', { name: 'PIM', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();
});