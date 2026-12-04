const {test,expect} = require ('@playwright/test')

test("Expect Timeout:- Global Level", async ({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    await page.locator("#hide-textbox").click(); 
    await expect(page.locator("#displayed-text")).toBeVisible(); // will fail TC on this step

});


test("Expect Timeout:- Step Level", async ({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#mousehover")).toBeVisible({timeout:12000}); // Step level timeout
    // will wait for 10sec instead of default 5 sec

});

test("Expect Timeout:- Test Level", async ({page})=>{

    const customExpect = expect.configure({timeout:15000}); // Test level timeout
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await customExpect(page.locator("#mousehover")).toBeVisible(); 

});


test("Test Timeout:- Test Level", async ({page})=>{

    test.setTimeout(60000); 
    // Test level timeout; actions like click(), check(), waitFor() does not have any default timeout, 
    // so it will take Test Level timeout
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.getByText('Home').click();

});

test("Action Timeout:- Step Level", async ({page})=>{

    page.setDefaultTimeout(9000);
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.getByText('Home').click({timeout:15000});

});

test("Action Timeout:- Test Level", async ({page})=>{

    page.setDefaultTimeout(9000);
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.getByText('Home').click();

});

test("Action Timeout:- Global Level", async ({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.getByText('Home').click();
    const text = await page.getByText('Trusted by 1.3M QA Engineers').textContent();
    if(text === "Trusted by 1.3M QA Engineers"){
        await page.getByText('Sign Up Free →').click();
    }

});


