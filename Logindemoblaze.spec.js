//const {test, expect}= require('@playwright/test')
import{test, expect} from'@playwright/test'
  test('Logindemoblaze', async ({page}) => {
    
    await page.goto("https://demoblaze.com/index.html");


    //clcik on login button using id property in 2 ways
    await page. locator('id=login2').click()            //method1
    //await page.click('id=login2')           //method2


    //After clicking on Login button a new window will appear
     //Entering info in new window by using CSS locator---css always starts with #
    //await page.locator ('#loginusername').fill('satvik123')          //to fill or send data in to fields we use either fill or type
    //await page.fill('#loginusername', 'satvik123')
     await page.type('#loginusername', 'satvik123')
    
     await page.fill ('input[id="loginpassword"]', 'kanthi')
     //await page.fill ('#loginpassword', 'kanthi')
     

     //clicking on login using XPathEvaluator

     await page.click('//button[normalize-space()="Log in"]')

     const logoutbtn= await page.locator('id=logout2')

     await expect(logoutbtn).toBeVisible();

     console.log("Logout button is visible")

})