//const {test, expect}= require ('@playwright/test')
import { test, expect } from '@playwright/test';
test('Built-in locators', async ({page})=>{


    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
//page.toBeVisible()--used for images as it has alt attribute
  const  logo= await page.getByAltText('company-branding');  // there is an element whiich has ALT attribute in dom-- most of the time we see images attribute as ALT
  await expect(logo).toBeVisible();
  console.log('Orange HRM Logo is visible on this page ')

  // page.getByplaceholder() --especially for input boxes
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');

 // page.getByRole --used for buttons, links n achor tags
    await page.getByRole('button', {type: 'submit'}).click();

    //page.getByText()--used for capturing text or inner text of an element

    const name= await page.locator("//p[@class='oxd-userdropdown-name']").textContent();

   await expect(await page.getByText(name)).toBeVisible();

   console.log("Name is visible on the page");

   

})