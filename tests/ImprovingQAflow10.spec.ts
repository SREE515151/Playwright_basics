import { test, expect } from '@playwright/test';

test.describe('Demo_Shop_Website @product_purchase', async()=>{ 

let orderID:string | undefined

const testdata ={                         //Seperating testdata of fills with Objects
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
//Two hooks to reuse methods for all tests
test.beforeEach('Inital test runs', async({page})=>{
  await page.goto(testdata.baseUrl);
  await page.getByRole('textbox', { name: 'Username or email address' }).fill(testdata.user1.username);
  await page.getByRole('textbox', { name: 'Password Required' }).fill(testdata.user1.Password);

  await page.getByRole('button', { name: 'Log in' }).click();
})

test.afterEach('After test', async({page})=>{
  await test.step('Logout', async()=>{
      await page.getByRole('navigation', {name:'Account pages'}).getByRole('link', {name: /Log out/i}).click()

      console.log('Test Execution Completed')
    })
  
})
//Two hooks to reuse methods for all tests

test('DemoShop  @smoke @regression @checkout', async ({ page }) => {

  await test.step('Inside Dashboard', async()=>{
  await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
  })


  await test.step('Open Demo Shop', async()=>{ 
  await page.getByRole('link', { name: 'DemoShop' }).click();
  await expect(page.getByRole('heading', { name: 'DemoShop' })).toBeVisible();
  const products = page.locator('ul.products li')   // Getting all the products list in the Demo Shop
  await products.first().waitFor({state : 'visible'})         // Capture first element and wait for it to get it displayed

  })

  await test.step('Search_Products', async()=>{ 
  await page.getByRole('searchbox', { name: 'Search' }).click();
  await page.getByRole('searchbox', { name: 'Search' }).fill(testdata.search.ProductSearch);
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByRole('heading', { name: `Search results: “${testdata.search.ProductSearch.toLowerCase()}”`})).toBeVisible();
  //Reqirement: Go through each product and loop through each product and check Organic word is there. 
  //Implement optional chaining
  const products = page.locator('ul.products.columns-3 li')   // Getting all the products list in the Demo Shop
  await products.first().waitFor({state : 'visible'})
  const count = await products.count();

  console.log("List of Products: "+ count);
  for(let i=0; i<count; i++){
    const product = products.nth(i)
    const title = await product.getByRole("heading").textContent();
    //optional chaining
    expect(title?.toLowerCase()).toContain(testdata.search.ProductSearch.toLowerCase())
    console.log(product)
  }

  })

  await test.step('Change_filter, Apply price filter', async()=>{ 
  await page.getByRole('textbox', { name: 'Filter products by maximum' }).click();
  await page.getByRole('textbox', { name: 'Filter products by maximum' }).fill(testdata.search.maxPrice);

  //await expect(page.getByText(testdata.search.maxPrice)).toBeVisible();
  const maxPriceNum = Number(testdata.search.maxPrice.replaceAll('$',""))
  await page.getByText(`Up to $${maxPriceNum}`).waitFor({state:'visible'})

  const products = page.locator('ul.products.columns-3 li')   // Getting all the products list in the Demo Shop
  await products.first().waitFor({state : 'visible'})
  const count = await products.count();

  console.log("List of Products: "+ count);
  for(let i=0; i<count; i++){
    const product = products.nth(i)
    const priceText = await product.locator('.price').textContent()
    //optional chaining
    const listedPrice = Number(priceText?.replace(/[^0-9.]/g,""))
    expect(listedPrice).toBeLessThanOrEqual(maxPriceNum)
  }
  })

  await test.step('Add_product_to_cart', async()=>{ 
  const products = page.locator('ul.products.columns-3 li')   // Getting all the products list in the Demo Shop
  await products.first().waitFor({state : 'visible'})

  const firstproduct = products.first()
  const productName = await firstproduct.getByRole("heading").textContent();   //Only adding one product into cart
  expect(productName).toBeTruthy();
  
  const addTocartButton = firstproduct.getByRole('button',{ name:/Add to cart/i})
  await addTocartButton.click();
  await expect(addTocartButton).toHaveClass(/added/)

  const cartLink = page.getByRole('link',{name:/View Shopping Cart/i})
  await expect(cartLink).toBeVisible();
  await Promise.all([
    page.waitForURL(/mycart/),
    cartLink.click()
  ])
  await expect(page.getByText(productName!,{exact: true})).toBeVisible();
  // await page.getByRole('button', { name: 'Add to cart: “Pulses From' }).click();
  // await page.getByRole('link', { name: 'View Shopping Cart, 1 item' }).click();
  // await expect(page.getByRole('link', { name: 'Proceed to checkout' })).toBeVisible();
  // await expect(page.getByText('Pulses From Organic Farm', { exact: true })).toBeVisible();
  
  })

  await test.step('checkOut_to_cart', async()=>{ 
  const checkOutButton = page.getByRole('link', { name: /Proceed to checkout/i })
  await expect(checkOutButton).toBeEnabled();
  await Promise.all([
    page.waitForURL(/checkout/),
    checkOutButton.click()
  ])
  await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible();

  const placeOrderButton = page.getByRole('button', { name: /Place order/i })
  await expect(placeOrderButton).toBeEnabled();
  await Promise.all([
    page.waitForURL(/order-received/),
    placeOrderButton.click()
  ])

  await page.waitForLoadState('domcontentloaded')
  await expect(page.getByText('Thank you. Your order has')).toBeVisible();

  })

  await test.step('Place_order and get orderID', async()=>{ 
    orderID = await page.getByRole('listitem').filter({hasText:'Order number:'}).locator('strong').textContent() || undefined
    expect(orderID,'OderID could not read from page').toBeTruthy()
    console.log(orderID);
    await expect(page.getByRole('strong').filter({ hasText: '$' }).locator('bdi')).toBeVisible();
  })

  await test.step('check OrderID', async()=>{
    
    const myAccount = page.getByRole('link',{name: /My account/i})
    await Promise.all([
    page.waitForURL(/qa-cart.com/),
    myAccount.click()
    ])

    const ordersPage = page.getByRole('link', {name:'Orders', exact : true})
    await Promise.all([
    page.waitForURL(/orders/),
    ordersPage.click()
    ])
    await page.waitForLoadState('domcontentloaded')

    const table = page.getByRole('table');
    const tableRow = table.getByRole('row').filter({has: page.getByRole('link',{name: `View order number ${orderID}`})})
    await expect(tableRow).toBeVisible(); 

    const viewOrder = page.getByRole('link', {name: `View order ${orderID}`})
    await expect(viewOrder).toBeVisible();
    console.log(await viewOrder.getAttribute('href'));
    await Promise.all([
      page.waitForURL(/view-order/i),
      viewOrder.click()
    ])
    await page.waitForLoadState('domcontentloaded')
    await expect(page.getByRole('heading', {name: `Order #${orderID}`})).toBeVisible(); 

    await Promise.all([
    page.waitForURL(/qa-cart.com/),
    myAccount.click()
    ])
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