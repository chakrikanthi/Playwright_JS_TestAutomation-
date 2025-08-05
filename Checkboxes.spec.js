const { test, expect } = require('@playwright/test');
test('checkboxes',async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')

    // individual check box checked
    await page.locator('//input[@value="sunday"]').check()
   // await page.check('//input[@value="sunday"]')

   expect (await page.locator('//input[@value="sunday"]')).toBeChecked()   //This assertions checks wether sunday got checked or not
   expect (await page.locator('//input[@value="sunday"]').isChecked()).toBeTruthy()   //This assertion will check and returns a true value if sunday got checked
   expect (await page.locator('//input[@value="monday"]').isChecked()).toBeFalsy()    // This assertion will check thatmonday didn't get checked and it is falsy 


   //Handling multiple check boxes

   const checkboxlocators= [
                            "//input[@value='sunday']",
                            "//input[@value='monday']",
                            "//input[@value='tuesday']"
   ];
  for (const locator of checkboxlocators){   // select multiple checkboxes --sunday, monday, tuesday
    await page.locator(locator).check()

  }

  await page.waitForTimeout(2000)
  //unselect multiple checkboxes that are cheked in above loop

  for (const locator of checkboxlocators){  // unselect multiple checkboxes --sunday, monday, tuesday
    
    if (await page.locator(locator).isChecked()){
    
    await page.locator(locator).uncheck()
    }
  }

   await page.waitForTimeout(8000)


})