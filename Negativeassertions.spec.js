const { test, expect } = require('@playwright/test');
test('NegativeAssertions', async({page})=> {

    await page.goto('https://demo.nopcommerce.com/camera-photo')

    const options=await page.locator('select[name="products-orderby"] option');
    await expect(options).not.toHaveCount(8)  // here actual count is 6..So if u give await expect(options).not.toHaveCount(6)..then test will fail

    await expect(page).not.toHaveTitle('nopCommerce demo store. Camera & phot')  //Actual title of the page is "nopCommerce demo store. Camera & photo" here o is missing in the line

})