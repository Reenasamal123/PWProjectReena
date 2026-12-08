import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../support/auth';

test.describe('Admin module', () => {

    test('Admin module opens', async ({ page }) => {
        await loginAsAdmin(page);
        await page.getByRole('link', { name: 'Admin', exact: true }).click();
        await expect(page.getByRole('heading', { name: 'Admin' })).toBeVisible();
    });

    test('Add adminUser', async ({ page }) => {
        await loginAsAdmin(page);
        await page.getByRole('link', { name: 'Admin', exact: true }).click();
        await expect(page.getByRole('heading', { name: 'Admin' })).toBeVisible();
        await page.locator('button:has-text("Add")').click();
        await expect(page.getByRole('heading', { name: 'Add User' })).toBeVisible();
        const userRoleField = page.locator('.oxd-input-group').filter({ hasText: 'User Role' });
        await userRoleField.locator('.oxd-select-text').click();
        await page.getByRole('option', { name: 'Admin', exact: true }).click();
        await expect(userRoleField.locator('.oxd-select-text')).toContainText('Admin');

        const statusField = page.locator('.oxd-input-group').filter({ hasText: 'Status' });
        await statusField.locator('.oxd-select-text').click();
        await page.getByRole('option', { name: 'Enabled', exact: true }).click();
        await expect(statusField.locator('.oxd-select-text')).toContainText('Enabled');

        const employeeNameField = page.getByPlaceholder('Type for hints...');
        await employeeNameField.fill('john');
        await expect(employeeNameField).toHaveValue('john');
        //await page.getByRole('option', { name: 'john'}).click();
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');

        await page.getByPlaceholder('Search').fill('johnjo123');
        const passwordField = page.locator('.oxd-input-group').filter({ hasText: 'Password' });
        await passwordField.locator('input[type="password"]').nth(0).fill('Admin123!');
        await expect(passwordField.locator('input[type="password"]').nth(0)).toHaveValue('Admin123!');

        const confirmPasswordField = page.locator('.oxd-input-group').filter({ hasText: 'Confirm Password' });
        await confirmPasswordField.locator('input[type="password"]').nth(0).fill('Admin123!');
        await expect(confirmPasswordField.locator('input[type="password"]').nth(0)).toHaveValue('Admin123!');
        await page.locator('button:has-text("Save")').click();
        //await expect(page.getByText('Successfully Saved')).toBeVisible();
        await page.waitForTimeout(2000);
        //await expect(page.getByRole('cell', { name: 'johnjo123' })).toBeVisible();
    });

})