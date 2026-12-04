const { test, expect } = require("@playwright/test");

test("Alerts/Popup/Dialog Handling", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await page.locator("#confirmbtn").click();
  await page.on("dialog", (dialog) => dialog.accept()); // will click on OK button of the popup
  await page.locator("#confirmbtn").click();
  await page.on("dialog", (dialog) => dialog.dismiss()); // will click on Cancel button of the popup
});

