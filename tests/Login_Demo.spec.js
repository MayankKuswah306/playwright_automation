import { test, expect } from '@playwright/test';

// ------------------- Test 1 -------------------
test('Demo Login Test 1', async ({ page }) => {

    await page.goto('https://demo.applitools.com/');
    
    await page.locator('[placeholder="Enter your username"]').fill('mayank');
    await page.locator('[placeholder="Enter your password"]').fill('manku123');
    
    await page.click('#log-in');

    // Example validation
    await expect(page).toHaveURL(/.*app.html/);
});


// ------------------- Test 2 -------------------
test.only('Demo Login Test 2', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByText('FirstNameTest LastNameTest').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
});