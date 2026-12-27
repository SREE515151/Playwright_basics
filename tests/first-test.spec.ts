import {test,expect } from '@playwright/test'

test('Load more page', async({page})=>{
    await page.goto("https://qa-cart.com")   //autowait
    await expect(page).toHaveTitle("QA TEST AUTOMATION DEMO STORE BY ANURADHA AGARWAL")  //Autoretry until true 

    //Typescript data types
    //1. primitive data types-  string, number, boolean
    //2.Arrays
    //3.object

    
})