import { test, expect } from '@playwright/test'

test ('Fill automation Playground', async({page})=>{

    await page.goto("https://www.anuradhaagarwal.com/automationplayground");
    expect(page).toHaveTitle("Automation Practice Page: Forms, Tables and Alerts")

    //FirstName Text Value
    await page.locator("input[name = 'first-name']").fill("Srinivas")
    expect(page.locator("input[name = 'first-name']")).toHaveValue("Srinivas")
    //Note : Inside DOM prints use toHaveText not here, In the context, value we entered so its toHaveValue

    //Feedback Text value
    const feedback = page.locator("textarea[placeholder='How can we improve?']")
    //second way --->await feedback.fill("This is my feedback"), 
    await feedback.pressSequentially("This is my feedback",{delay: 30});
    expect(feedback).toHaveValue("This is my feedback")


})