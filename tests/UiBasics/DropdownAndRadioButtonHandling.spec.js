const {test,expect}=require('@playwright/test');

test('Dropdown and Radio Button Handling',async({page})=>{

    // 1: Dropdown handling
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const dropdown = page.locator("#dropdown-class-example");
    await dropdown.selectOption("Option2");

    // await dropdown.selectOption("Option2");       // by value
    // await dropdown.selectOption({ label: "Option2" }); // by visible text
    // await dropdown.selectOption({ index: 2 });    // by index

    // 2. Auto suggestive dropdown handling
    await page.locator("#autocomplete").pressSequentially("ind",{delay:100}); // will delay in each key press
    await page.getByText("India",{exact:true}).click();

    // 3. Radio buttons handling
    await page.locator("[value='radio3']").check();
    await expect (page.locator(".radioButton").last()).toBeChecked();
    console.log(await page.locator(".radioButton").last().isChecked());

    // 4. Checkbox handling
    await page.locator("#checkBoxOption1").check();
    await expect (page.locator("#checkBoxOption1").first()).toBeChecked();
    await expect(page.locator("#checkBoxOption1")).toBeChecked();
    await page.locator("#checkBoxOption1").uncheck();
    await expect(page.locator("#checkBoxOption1")).not.toBeChecked();
    

    // toBeChecked() = make sure if button is checked & will return true; will return Test as pass/fail.
    // isChecked() = it will check the current state; return true/false.
    // check() = will check/select the checkbox/radio button, will return Promise
    // uncheck() = will uncheck/unselect the checkbox button (only checkbox, NOT radio button), will return Promise

    // Scenario for already checked checkbox
    const checkbox = page.locator("#checkBoxOption1");
    if (!(await checkbox.isChecked())) {
        await checkbox.check();
    }
});


test("Hover Handling", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");  
    await page.locator("#mousehover").hover();
    await page.locator(".mouse-hover-content a").first().click();

});