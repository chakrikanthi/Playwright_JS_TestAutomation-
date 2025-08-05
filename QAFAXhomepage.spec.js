const {test, expect} = require('@playwright/test');
test('QAFAX Home Page', async({page})=> {
    await page.goto('https://tutorialsninja.com/demo/index.php');

    const PageTitle= await page.title();
    console.log('The current oage title is:', PageTitle);
    await expect(page).toHaveTitle('Your Store');

    const PageURL=  page.url();

    console.log('Current page URL is:', PageURL);

   await expect(page).toHaveURL('https://tutorialsninja.com/demo/index.php');

    page.close();







})
