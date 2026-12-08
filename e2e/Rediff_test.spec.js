import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://register.rediff.com/register/register.php?FormName=user_details');
  await page.locator('textbox{name: "username"}').click(); 
}) 
