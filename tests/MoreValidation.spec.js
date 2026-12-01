const { test, expect } = require('@playwright/test');

test("Popup Validation", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://www.google.com/");
    // await page.goBack();
    // await page.goForward();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    //javascript popup
    //handle popup event (handle event 'on' or once)
    page.once('dialog', dialog => dialog.accept());
    await page.locator('#alertbtn').click(); // Accepts/dismisses the alert

    page.once('dialog', dialog => dialog.accept());
    await page.locator('#confirmbtn').click(); // Accepts the confirmation

    //hover
    await page.locator("#mousehover").hover();

    //iframe
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*='lifetime-access']:visible").click();
    const frameText = await framesPage.locator(".text h2").textContent();
    console.log(frameText.split(" ")[1]);

});