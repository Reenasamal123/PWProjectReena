import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../support/auth';

test('Recruitment module opens', async ({ page }) => {
  await loginAsAdmin(page);
  await page.getByRole('link', { name: 'Recruitment', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Recruitment' })).toBeVisible();
});