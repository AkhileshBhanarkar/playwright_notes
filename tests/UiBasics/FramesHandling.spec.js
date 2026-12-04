const { test, expect } = require("@playwright/test");


test("Frame Handling", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  const framePage = page.frameLocator("#courses-iframe"); // will switch the control to frame
  await framePage.getByRole("link", { name: "Courses", exact: true }).click();
  await expect(framePage.locator(".BrowseProductsTitle")).toContainText("Browse products");
});
