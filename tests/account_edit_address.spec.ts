//Work flow 1.EDit Billing address
import { test, expect } from '@playwright/test'

test('Login into page', async({page})=>{
    await page.goto("https://qa-cart.com/")

    const username = page.locator("input[name = 'username']")
    const password = page.locator("input[name = 'password']")
    const loginButton = page.locator("button[name = 'login']")

    const editAddress = page.locator('li').filter({ hasText: 'Address' }).first()
    const Add_address = page.locator("a[href*='edit-address/billing']")

    const first_name = page.locator("#billing_first_name")
    const last_name = page.locator("#billing_last_name")
    const House_addressLine1 = page.locator("#billing_address_1")
    const House_addressLine2 = page.locator("#billing_address_2")
    const city = page.locator("input[name='billing_city']")
    const pincode = page.locator("input[name='billing_postcode']")
    const phone = page.locator("#billing_phone")
    const email = page.locator("#billing_email")

    const savebutton = page.locator("button[name='save_address']")

    const verifybillingAdd = page.locator(".woocommerce-message")
    const firstBillingparent = page.locator(".woocommerce-Address")
    const HouseBilling = firstBillingparent.locator("address")


    await username.fill("volek79429")
    await expect(username).toHaveValue("volek79429")

    await password.fill("GitHubAnuradha@1997")
    await expect(password).toHaveValue("GitHubAnuradha@1997")

    //Step 0: Login
    await loginButton.click();

    //Step 1: Navigate to Address Page  
    await expect(editAddress).toBeVisible();
    await editAddress.click();

    //Step 2: Verify the billing address section is visible
    //Step 3: Click Edit Billing address
    await expect(Add_address).toBeVisible();
    await Add_address.click();

    await first_name.fill("Suresh")
    await expect(first_name).toHaveValue("Suresh")
    await last_name.fill("Ram")
    await expect(last_name).toHaveValue("Ram")

    await House_addressLine1.fill("Ram Mandir")
    await expect(House_addressLine1).toHaveValue("Ram Mandir")
    await House_addressLine2.fill("Ayodhya")
    await expect(House_addressLine2).toHaveValue("Ayodhya")

    await city.fill("Hyderabad")
    await pincode.fill("544 322")
    await phone.fill("+91 9999222333")
    await email.fill("hyderabadperson1@gmail.com")

    await expect(city).toHaveValue("Hyderabad")
    await expect(pincode).toHaveValue("544 322")
    await expect(phone).toHaveValue("+91 9999222333")
    await expect(email).toHaveValue("hyderabadperson1@gmail.com")

    await savebutton.click();
    
    await expect(verifybillingAdd).toContainText("Address changed successfully")
    await expect(HouseBilling).toContainText("Ram Mandir")
    


})




//Step 4: Understand that this is an update scenario because fields are already pre-defined
//Step 5: Update first Name
//Step 6: Update Last Name
//Step 7: Update Street address
//Step 8: Update city
//Step 9: Select Country fro  the dropdown
//Step 10: Save the changes 
//Step 11: Verify the updated address is displayed
