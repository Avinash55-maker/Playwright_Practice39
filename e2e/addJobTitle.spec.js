import { test, expect } from '@playwright/test';

import tstdat from "../testdata/login.json";

test('Verify Admin can Add Job Title', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Username' }).press('Tab');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
   // await page.slow(1000);
    await expect(page.getByText('Time at Work')).toBeVisible();
    await page.getByRole('link', { name: 'Admin' }).click();
    await page.getByRole('listitem').filter({ hasText: 'Job' }).locator('i').click();
    await page.getByRole('menuitem', { name: 'Job Titles' }).click();
    await page.getByRole('button', { name: ' Add' }).click();
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).press('CapsLock');
    await page.getByRole('textbox').nth(1).fill('SDET12345');
    await page.getByRole('textbox').nth(1).press('Tab');
    await page.getByRole('textbox', { name: 'Type description here' }).fill('A');
    await page.getByRole('textbox', { name: 'Type description here' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Type description here' }).fill('Automation Engineer');
    await page.getByRole('textbox', { name: 'Add note' }).click();
    await page.getByRole('textbox', { name: 'Add note' }).click();
    await page.getByRole('textbox', { name: 'Add note' }).fill('Automation Testing');
    await page.getByRole('button', { name: 'Save' }).click();
    //await expect(page.getByRole('columnheader', { name: 'Job Titles ' })).toBeVisible();
    //await page.close();
});