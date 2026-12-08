import { expect, type Page } from '@playwright/test';

export async function loginAsAdmin(page: Page) {
  await page.goto('/web/index.php/auth/login');
  await page.locator('input[name="username"]').fill(process.env.ORANGEHRM_USERNAME ?? 'Admin');
  await page.locator('input[name="password"]').fill(process.env.ORANGEHRM_PASSWORD ?? 'admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/\/dashboard\/index/);
}