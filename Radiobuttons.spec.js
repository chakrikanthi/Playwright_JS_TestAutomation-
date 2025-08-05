const { test, expect } = require('@playwright/test');
test('inputbox',async({page})=> {

     await page.goto('https://testautomationpractice.blogspot.com/')
     
     await page.locator('//input[@value="male"]').click()  // check or click both will work

     //await page.check('//input[@value="male"]')

     
     
     
     await expect( page.locator('//input[@value="male"]').isChecked()).toBeTruthy
     await page.locator('//input[@value="sunday"]').click()
     await page.locator('//input[@value="monday"]').click()

     //await expect( page.locator('//input[@value="tuesday"]').isChecked()).toBeFalsy()


     await page.waitForTimeout(8000)
})