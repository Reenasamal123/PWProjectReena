import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../support/auth';

test('Leave module opens', async ({ page }) => {
  await loginAsAdmin(page);
  await page.getByRole('link', { name: 'Leave', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Leave' })).toBeVisible();
});