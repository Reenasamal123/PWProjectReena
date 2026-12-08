import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../support/auth';

test('My Info module opens', async ({ page }) => {
  await loginAsAdmin(page);
  await page.getByRole('link', { name: 'My Info', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();
});