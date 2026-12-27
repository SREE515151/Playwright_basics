import { test, expect } from '@playwright/test'

test('Login into page', async({page})=>{
    await page.goto("https://qa-cart.com/")

    const username = page.locator("input[name = 'username']")
    const password = page.locator("input[name = 'password']")
    const loginButton = page.locator("button[name = 'login']")

    const logoutbutton = page.locator("a[href*= 'customer-logout']")

    await username.fill("volek79429")
    await expect(username).toHaveValue("volek79429")

    await password.fill("GitHubAnuradha@1997")
    await expect(password).toHaveValue("GitHubAnuradha@1997")

    await loginButton.click();
    await expect(logoutbutton).toBeVisible();
    //await expect(page).toHaveTitle("QA TEST AUTOMATION DEMO STORE BY ANURADHA AGARWAL")

    //await logoutbutton.click();
    //await expect(page).toHaveTitle("QA TEST AUTOMATION DEMO STORE BY ANURADHA AGARWAL")
})