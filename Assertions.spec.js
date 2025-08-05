const { test, expect } = require('@playwright/test');
test('Assertions', async({page})=> {
    await page.goto('https://demo.nopcommerce.com/regISTER')
  // Hard assertions
    //await expect(page).toHaveURL()

    await expect(page).toHaveURL('https://demo.nopcommerce.com/regISTER')
    

    //await expect(page).toHaveTitle()
    await expect(page).toHaveTitle('nopCommerce demo store. Register')
   
    //await expect(locator).toBeVisible()  Element is visible
    const logoelement=await page.locator('.header-logo')
    await expect(logoelement).toBeVisible()


   // await expect(locator).toBeEnabled()	Element is enabled
   const serchbox= await page.locator('#small-searchterms')
   await expect(serchbox).toBeEnabled();

  // await expect(locator).toBeChecked()	Checkbox is checked

    const  maleradiobtn=await page.locator('#gender-male')
    await maleradiobtn.click()

    await expect(maleradiobtn).toBeChecked()

    const  newsletterchckbx= await page.locator('#Newsletter')
   await expect(newsletterchckbx).toBeChecked()


   // await expect(locator).toHaveAttribute()	Element has a DOM attribute

   const registerbtn= await page.locator('#register-button')
   await expect(registerbtn).toHaveAttribute('type','submit')

   //await expect(locator).toHaveText()	Element matches text--inner text--complete text

   const registertxt=await page.locator('.page-title h1')
   await expect(registertxt).toHaveText('Register')

   //or you can write the same baove command as..await expect(await page.locator('.page-title h1')).toHaveText('Register')
   
   //await expect(locator).toContainText()	Element contains text--inner text--but partial text should be matched

   await expect(await page.locator('.page-title h1')).toContainText('Reg')

   //await expect(locator).toHaveValue()	Input has a value

   const emailfield= await page.locator('#Email')
  await  emailfield.fill('kanthi1@gmail.com')

  await expect(emailfield).toHaveValue('kanthi1@gmail.com')


  //await expect(locator).toHaveCount()	List has exact number of children--list of elements have given length--especially useful for dropdowns



})