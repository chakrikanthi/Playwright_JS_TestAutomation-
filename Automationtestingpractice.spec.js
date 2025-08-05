const { test, expect } = require('@playwright/test');
test('inputbox',async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator('//input[@placeholder="Enter Name"]').fill('kanthi')

    await page.locator('//input[@placeholder="Enter EMail"]').fill('Sri@gmail.com')

    await page.locator('//input[@placeholder="Enter Phone"]').fill('1234567889')

    await page.locator('#textarea').fill('123 Bazar street, India, 300978765')
    await page.locator('#female').click();

    const checkboxlocators= [
                            "//input[@value='sunday']",
                            "//input[@value='monday']",
                            "//input[@value='tuesday']"
   ];
  for (const locator of checkboxlocators){   
    await page.locator(locator).check()

  }
await page.locator('#country').selectOption({index:1});

await page.locator('#animals').selectOption({index:4})

const selectcolors=["//option[@value='blue']", 
                     "//option[@value='yellow']",
                      "//option[@value='white']"];

for (const locator1 of selectcolors){

    await page.locator(locator1).click()
}

    await page.waitForTimeout(5000);
})