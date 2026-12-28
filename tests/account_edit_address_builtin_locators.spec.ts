//Work flow 1.EDit Billing address
import { test, expect } from '@playwright/test'

test('Login into page', async({page})=>{
    await page.goto("https://qa-cart.com/")

    const username = page.getByRole("textbox", { name: "Username or email address"})
    const password = page.getByRole("textbox", { name: "Password Required"})
    const loginButton = page.getByRole("button", { name: "LOG IN"})

    const editAddress = page.getByLabel("Account pages").getByRole("link",{name :"Address"})
    const Add_address = page.getByRole("link", {name : "Edit Billing address"})

    const first_name = page.getByLabel("First name")
    const last_name = page.getByLabel("Last name")
    const House_addressLine1 = page.getByLabel("Street address")
    const House_addressLine2 = page.getByLabel("Apartment, suite, unit, etc. (optional)")
    const city = page.getByLabel("Town / City")
    const pincode = page.getByLabel("PIN Code")
    const phone = page.getByLabel("Phone (optional)")
    const email = page.getByLabel("Email address")

    const savebutton = page.getByRole("button", {name:"Save Address"})

    const verifybillingAdd = page.getByText("Address changed successfully.")
    const HouseBilling = page.locator(".u-column1.col-1.woocommerce-Address").locator("address")

    //Dropdowns
    const country = page.locator("#billing_country")
    const state = page.locator("#billing_state")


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
    //await page.pause()
    await city.fill("Hyderabad")
    await pincode.fill("544 322")
    await phone.fill("+91 9999222333")
    await email.fill("hyderabadperson1@gmail.com")

    await expect(city).toHaveValue("Hyderabad")
    await expect(pincode).toHaveValue("544 322")
    await expect(phone).toHaveValue("+91 9999222333")
    await expect(email).toHaveValue("hyderabadperson1@gmail.com")

    await country.selectOption({label : "India"})
    await state.selectOption({label : "Andhra Pradesh"})

    await savebutton.click();
    //await page.pause()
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
