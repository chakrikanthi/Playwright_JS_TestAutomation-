const { test, expect } = require('@playwright/test');
test('inputbox',async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')

     await expect(page.locator('//input[@placeholder="Enter Name"]')).toBeVisible()  // ELEMENT IS VISIBLE OR NOT
      await expect(page.locator('//input[@placeholder="Enter Name"]')).toBeEmpty() //ELEMENT IS EMPTY OR NOT
      await expect(page.locator('//input[@placeholder="Enter Name"]')).toBeEditable()
      await expect(page.locator('//input[@placeholder="Enter Name"]')).toBeEnabled()
     await page.locator('//input[@placeholder="Enter Name"]').fill('kanthi')

      await page.waitForTimeout(5000)  //pause the code for 5 seconds

   
})