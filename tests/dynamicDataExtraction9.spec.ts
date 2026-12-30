import { test, expect } from '@playwright/test';

test.describe('Demo_Shop_Website @product_purchase', ()=>{ 

let orderID:string | undefined
const testdata ={
  baseUrl:'https://qa-cart.com',
  user1:{
    username:"volek79429",
    Password:"GitHubAnuradha@1997"
  },
  search:{
     ProductSearch:"Organic",
     maxPrice:"$25"
  }
 
}
test.beforeEach('Inital test runs', async({page})=>{
  await page.goto(testdata.baseUrl);
  await page.getByRole('textbox', { name: 'Username or email address' }).click();
  await page.getByRole('textbox', { name: 'Username or email address' }).fill(testdata.user1.username);
  await page.getByRole('textbox', { name: 'Password Required' }).click();
  await page.getByRole('textbox', { name: 'Password Required' }).fill(testdata.user1.Password);
  await page.getByRole('button', { name: 'Log in' }).click();
})
test.afterEach('After test', async()=>{
  console.log('Test Execution Completed')
})

test('DemoShop  @smoke @regression @checkout', async ({ page }) => {

  await test.step('Enter user credentials', async()=>{
  await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
  })

  await test.step('Login Dashboard', async()=>{ 
  await page.getByRole('link', { name: 'DemoShop' }).click();
  await expect(page.getByRole('heading', { name: 'DemoShop' })).toBeVisible();
  })

  await test.step('Search_Product', async()=>{ 
  await page.getByRole('searchbox', { name: 'Search' }).click();
  await page.getByRole('searchbox', { name: 'Search' }).fill(testdata.search.ProductSearch);
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByRole('heading', { name: `Search results: “${testdata.search.ProductSearch.toLowerCase()}”`})).toBeVisible();
  await page.getByRole('textbox', { name: 'Filter products by maximum' }).click();
  })

  await test.step('Change_filter', async()=>{ 
  await page.getByRole('textbox', { name: 'Filter products by maximum' }).fill(testdata.search.maxPrice);
  await expect(page.getByText(testdata.search.maxPrice)).toBeVisible();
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

  await test.step('Place_order and get orderID', async()=>{ 
    orderID = await page.getByRole('listitem').filter({hasText:'Order number:'}).locator('strong').textContent() || undefined
    expect(orderID,'OderID could not read from page').toBeTruthy()
    console.log(orderID);
  await expect(page.getByRole('strong').filter({ hasText: '$' }).locator('bdi')).toBeVisible();
  })

  await test.step('check OrderID', async()=>{
    //const orderID = page.getByRole()
    await page.getByRole('link',{name: 'My account'}).click();
    
    await page.getByRole('link', {name:'Orders', exact : true}).click();
    const table = page.getByRole('table');
    const tableRow = table.getByRole('row').filter({has: page.getByRole('link',{name: `View order number ${orderID}`})})
    expect(tableRow).toBeVisible(); 
    await page.getByRole('link', {name: `View order ${orderID}`}).click();
    await expect(page.getByRole('heading', {name: `Order #${orderID}`})).toBeVisible(); 
  })
})

// test.skip('Search product @regression', async()=>{
//   console.log("2nd Test")
// })

// test.skip('filter by price product @smoke',async()=>{
//   console.log("3nd Test")
// })
// test.skip('Payment Gateway', async()=>{
//   console.log("4th Test")
//   //Due to known defect , we are skipping 
// })

});