import { test, expect } from '@playwright/test';

test.describe('Demo_Shop_Website @product_purchase', ()=>{ 

test.skip('DemoShop  @smoke @regression @checkout', async ({ page }) => {

  await test.step('Login into website', async()=>{ 
  await page.goto('https://qa-cart.com');
  })
  await test.step('Enter user credentials', async()=>{
  await page.getByRole('textbox', { name: 'Username or email address' }).click();
  await page.getByRole('textbox', { name: 'Username or email address' }).fill('volek79429');
  await page.getByRole('textbox', { name: 'Password  Required' }).click();
  await page.getByRole('textbox', { name: 'Password  Required' }).fill('GitHubAnuradha@1997');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
  })
  await test.step('Login Dashboard', async()=>{ 
  await page.getByRole('link', { name: 'DemoShop' }).click();
  await expect(page.getByRole('heading', { name: 'DemoShop' })).toBeVisible();
  })
  await test.step('Search_Product', async()=>{ 
  await page.getByRole('searchbox', { name: 'Search' }).click();
  await page.getByRole('searchbox', { name: 'Search' }).fill('organic');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByRole('heading', { name: 'Search results: “organic”' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Filter products by maximum' }).click();
  })
  await test.step('Change_filter', async()=>{ 
  await page.getByRole('textbox', { name: 'Filter products by maximum' }).fill('$25');
  await expect(page.getByText('$15.00')).toBeVisible();
  })
  await test.step('Add_to_cart', async()=>{ 
  await page.getByRole('button', { name: 'Add to cart: “Pulses From' }).click();
  await page.getByRole('link', { name: 'View Shopping Cart, 1 item' }).click();
  await expect(page.getByRole('link', { name: 'Proceed to checkout' })).toBeVisible();
  await expect(page.getByText('Pulses From Organic Farm', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Proceed to checkout' }).click();
  })
  await test.step('checkOut_to_cart', async()=>{ 
  await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible();
  await page.getByRole('button', { name: 'Place order' }).click();
  await expect(page.getByText('Thank you. Your order has')).toBeVisible();
  })
  await test.step('Place_order', async()=>{ 
  await expect(page.getByRole('strong').filter({ hasText: '$' }).locator('bdi')).toBeVisible();
  await expect(page.getByText('Lakshmana Ram RamRam Mandir')).toBeVisible();
  })
})
test('Search product @regression', async()=>{
  console.log("2nd Test")
})

test('filter by price product @smoke',async()=>{
  console.log("3nd Test")
})
test.fixme('Payment Gateway', async()=>{
  console.log("4th Test")
  //Due to known defect , we are skipping 
})

});