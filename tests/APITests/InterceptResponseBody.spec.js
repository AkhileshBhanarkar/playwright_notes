const {test, expect, request} = require ('@playwright/test');


const fakeResponsePayload = {data: [], message: "No Orders"};
    
test('Login via API', async ({page}) =>{

    const productName = "ADIDAS ORIGINAL";
      await page.goto("https://rahulshettyacademy.com/client/");
      await page.locator("#userEmail").fill("akhilesh.b123@gmail.com");
        await page.locator("#userPassword").fill("Akhil84465@");
        await page.locator("#login").click();
        
         const products = page.locator(".card-body");
         await products.first().waitFor();
    await products.filter({hasText:productName}).getByRole("button", {name:" Add To Cart"}).click();
    await page.locator("[routerlink*='cart']").click();
    await expect (page.locator(".cartSection h3")).toHaveText(productName);
    await page.getByRole("button", { name: "Checkout" }).click();
    await page.getByPlaceholder("Select Country").pressSequentially("ind",{delay:100}); // will delay in each key press
    await page.getByText("India",{exact:true}).click();
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", async route =>{

        const response = await page.request.fetch();
        let fakeResponseBody = JSON.stringify(fakeResponsePayload);
        route.fulfill({
            response,
            fakeResponseBody,
        });
    });
     
    await page.getByText("Orders").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    await expect(page.locator(".mt-4")).toContainText("You have No Orders");
    await page.pause();
   
});