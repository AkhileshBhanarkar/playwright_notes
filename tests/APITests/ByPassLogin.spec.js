const {test, expect, request} = require ('@playwright/test');

let webContext;
test.beforeAll(async ({browser}) =>{

    const context = await browser.newContext();
    const page = await context.newPage();
      await page.goto("https://rahulshettyacademy.com/client/");
      await page.locator("#userEmail").fill("akhilesh.b123@gmail.com");
        await page.locator("#userPassword").fill("Akhil84465@");
        await page.locator("#login").click();
        await page.waitForLoadState('networkidle');
        await context.storageState({path:'state.json'});
    
        webContext = await browser.newContext({storageState:'state.json'});
});

test('Bypass login & perform action', async () =>{
    const productName = "ADIDAS ORIGINAL";
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    const products = await page.locator(".card-body");
    await products.first().waitFor();
    await products.filter({hasText:productName}).getByRole("button", {name:" Add To Cart"}).click();
    await page.locator("[routerlink*='cart']").click();
    await expect (page.locator(".cartSection h3")).toHaveText(productName);
    
});