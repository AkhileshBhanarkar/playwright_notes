const {test,expect}=require('@playwright/test');

test('Window handling', async({browser}) =>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    // Scenario1
    /*
    await page.locator("#openwindow").click(); // new page is opening here
    const page2 = await context.waitForEvent('page'); //listen for any new page; will wait for new tab/window
    
    // this code will fail because of above 2 lines, as new page is already opened and then we are waiting for event 
    *

    // Scenario2
    const page2 = await context.waitForEvent('page');
    await page.locator("#openwindow").click(); 

    // this code will fail because of above 2 lines, as we are waiting until page is opened, 
       but click operation is not performed yet, how it will open.

    */

    // Solution:
    /* 
        3 states of promise:
            1:- Pending
            2:- Rejected
            3: Fulfilled
    */

    const [newPage] = await Promise.all(    // will return set of pomises
        [
            context.waitForEvent('page'),
            page.locator("#openwindow").click()
        ]
    )

   const heading = await newPage.locator("h1 .inline-block").textContent();
   await expect (heading).toBe("Invalid SSL certificate");



})