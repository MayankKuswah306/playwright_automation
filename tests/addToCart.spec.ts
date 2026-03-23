import {test,expect} from '@paywright/test';

test('Add to cart test',async ({page})=>{
    await page.goto('https://www.amazon.in/');
    await page.locator('#twotabsearchtextbox').fill('laptop');
    await page.locator('#productTitle').first().click();
    await page.click('##a-autoid-3').click();
    
})

0 19 * * 4``