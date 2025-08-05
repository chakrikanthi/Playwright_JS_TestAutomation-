const { test, expect } = require('@playwright/test');
test('Single selection dropdown',async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')

    //await page.locator('#country').selectOption({label:'India'});  // label --visible text
    //await page.locator('#country').selectOption('Canada');  // visible text
    // await page.locator('#country').selectOption({value:'canada'});  //  by passing Value attribute
    // await page.locator('#country').selectOption({index:1});  //  by passing Index -- here it will select Canada as it is second county and according to index it is no 1
    //  await page.selectOption("#country",'India') //here we are selecting option india


   //Way to check total number of options in the dropdown-Approach 1
   //const options=await page.locator('#country option');  // here we are getting all the options
   //await expect(options).toHaveCount(10);                  // here we are putting assertions that count is equal to 10

   //Way to check total number of options in the dropdown  - Approach 2
   /* const options=await page.$$('#country option');
    console.log("Number of options :", options.length);
    await expect(options.length).toBe(10);
   // Check particular option or value is present in the dropdown- checking india option is present or not
    const content=await page.locator('#country').textContent();
    await expect(content.includes('India')).toBeTruthy();
    
    const options1=await page.$$('#country option');
    let status=false;
    for (const option of options1)
    {
      console.log(await option.textContent())
      let value=await option.textContent()
      if (value.includes('France'))
      {
        status= true;
       break;
      }
    }
    expect(status).toBeTruthy();
*/
    //Select option from dropdown when there is not select tag in the DOM

    const options=await page.$$('#country option');
    
    for (const option of options)
    {
      
      let value=await option.textContent();
      if (value.includes('France'))
      {
        await page.selectOption("#country",value);
       break;
      }
    }

           await page.waitForTimeout(3000);
})