import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../support/auth';

test('Time module opens', async ({ page }) => {
  await loginAsAdmin(page);
  await page.getByRole('link', { name: 'Time', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Time', exact: true, level: 6 })).toBeVisible();
});