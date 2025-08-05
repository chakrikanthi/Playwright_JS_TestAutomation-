const { test, expect } = require('@playwright/test');
test('ToHaveAssertions', async({page})=> {

    await page.goto('https://demo.nopcommerce.com/camera-photo')

    //await expect(locator).toHaveCount()	List has exact number of children/ list of elements like how may options are available in select class like that
    const options=await page.locator('select[name="products-orderby"] option');
    await expect(options).toHaveCount(6)


})