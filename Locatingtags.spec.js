import{test, expect} from'@playwright/test'
test('Locatintags', async({page})=>{

    await page.goto('https://demoblaze.com/index.html')

   /*const links= await page.$$('a');
    console.log('List of the anchor tags in this main page are listed below');
   for(const link of links){
    const linktext=await link.textContent();
    console.log(linktext);

       }

       console.log('List of the products in this main page are listed below');
      // page.waitForSelector("//div[@id='tbodyid']//h4/a");
       const products= await page.$$("//div[@id='tbodyid']//h4/a");

       for (const product of products){

        const productnames=await product.textContent();
        console.log(productnames);
       // console.log((await product.textContent()));
       }
       */
const samsungname=await page.locator("a[normalize-space()='Samsung galaxy s6']").textContent();
console.log(samsungname);
})
