import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../support/auth';

test('valid admin credentials open the dashboard', async ({ page }) => {
  await loginAsAdmin(page);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

test('invalid credentials show a login error', async ({ page }) => {
  await page.goto('/web/index.php/auth/login');
  await page.locator('input[name="username"]').fill('invalid-user');
  await page.locator('input[name="password"]').fill('invalid-password');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Invalid credentials')).toBeVisible();
});

