const {test, expect}= require ('@playwright/test');
test('my_first_test', async ({page})=>{

await page.goto('https://google.com')
await expect(page).toHaveTitle('Google')
})