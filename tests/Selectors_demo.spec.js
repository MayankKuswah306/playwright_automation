import {test, expect} from '@playwright/test'
test('Selectors Demo', async ({page})=>{

await page.goto('https://www.saucedemo.com/')
await page.pause()
await page.click('id=user-name')
await page.locator('id=user-name').fill('standard_user')
//using css selector
// #login-button

await page.click('#login-button').click

//using xpath
await page.locator('xpath=//input[@name="password"]').fill('mudita')
//await page.locator('//input[@name="password"]').fill('mayank')

//using text 
await page.locator('text=LOGIN').click();
await page.locator('input:has-text("LOGIN")').click()
});