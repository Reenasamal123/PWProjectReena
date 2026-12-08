import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../support/auth';

test('Directory module opens', async ({ page }) => {
  await loginAsAdmin(page);
  await page.getByRole('link', { name: 'Directory', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Directory', exact: true, level: 6 })).toBeVisible();
});