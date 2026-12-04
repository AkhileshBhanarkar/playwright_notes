const {test, expect, request} = require ('@playwright/test');

test('Login via API', async ({page}) =>{

    // Set the payload for login API
    const loginPayload = {userEmail:"akhilesh.b123@gmail.com", userPassword:"Akhil84465@"};

    // Create a new blank API request context
    const apiContext = await request.newContext();

    // Send a POST request to the login API endpoint with the payload
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{
        data: loginPayload
        // headers: {
        //     'Content-Type': 'application/json'
        // }
    });

    // Assert that the login response is successful (status code 200)
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    const token = loginResponseJson.token;
    console.log(token);

    // Set the token in local storage
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);

    await page.goto("https://rahulshettyacademy.com/client/");



});