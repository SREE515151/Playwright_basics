import {test,expect } from '@playwright/test'

test.describe('Demo Shop1', async()=>{
    const fitdata ={
        user1:{
            username:"volek79429",
            Password:"GitHubAnuradha@1997"
        },
        productname :'Assorted Coffee',
        url: 'https://qa-cart.com/',
        expectedUrl: /assorted-coffee/i
    }
    test.beforeEach('Login with URL', async({page})=>{
        await page.goto(fitdata.url)
        await page.getByRole('textbox', { name: 'Username or email address' }).fill(fitdata.user1.username);
        await page.getByRole('textbox', { name: 'Password Required' }).fill(fitdata.user1.Password);
        await page.getByRole('button', { name: 'Log in' }).click();

        console.log('Logged in successfuly')
    })
    test('first test @smoke', async({page})=>{
        await test.step('Login into shop', async()=>{
           await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
        })
        await test.step('Open Demo Shop', async()=>{ 
            await page.getByRole('link', { name: 'DemoShop' }).click();
            await expect(page.getByRole('heading', { name: 'DemoShop' })).toBeVisible();
            const products = page.locator('ul.products li')   // Getting all the products list in the Demo Shop
            await products.first().waitFor({state : 'visible'})         // Capture first element and wait for it to get it displayed

        })
        await test.step('Open first product', async()=>{
            const firstProduct = page.getByRole('link', {name:fitdata.productname}).first()
            await expect(firstProduct).toHaveAttribute('target','_blank')
            const [productssupport] = await Promise.all([
                page.context().waitForEvent('page'),
                firstProduct.click()
            ])
            console.log(productssupport)
            await page.waitForLoadState()
            await expect(productssupport.getByRole('heading',{name: fitdata.productname}).first()).toBeVisible();
            await expect(productssupport).toHaveURL(fitdata.expectedUrl)
        })
    })
})

