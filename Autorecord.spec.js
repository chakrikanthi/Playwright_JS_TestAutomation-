import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  await page.goto('https://tutorialsninja.com/demo/index.php');
  await page.getByRole('link', { name: ' My Account' }).click();
  await page.getByRole('link', { name: 'Login' }).click();
  //await page.getByRole('textbox', { name: 'E-Mail Address' }).click();
  await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('kanthi1@gmail.com');
  //await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('kanthi123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'View your order history' }).click();
  await page.getByRole('row', { name: '#8209 kanthisri venkata 1' }).getByRole('link').click();
  await page.locator('#column-right').getByRole('link', { name: 'My Account' }).click();
  await page.getByRole('link', { name: ' My Account' }).click();
  await page.locator('#top-links').getByRole('link', { name: 'Logout' }).click();
});