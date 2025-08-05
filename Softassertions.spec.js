const { test, expect } = require('@playwright/test');
test('SoftAssertions',async({page})=> {
     await page.goto('https://demoblaze.com/');

     //hard assertions
     /*await expect(page).toHaveTitle('STORE')
     await expect(page).toHaveURL('https://demoblaze.com/')
     await expect(page.locator('.navbar-brand')).toBeVisible()
    */

     //Soft assertions  --we use by using word soft  --here below we intentionally failed the first assertion but when we execute the below two statements will be executed with out terminating the code in between
     await expect.soft(page).toHaveTitle('STORE123')
     await expect.soft(page).toHaveURL('https://demoblaze.com/')
     await expect.soft(page.locator('.navbar-brand')).toBeVisible()
    })