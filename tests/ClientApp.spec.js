
const { test, expect } = require('@playwright/test');
test('Page Playwright test', async ({ page }) => {
    const emailAddress = "duck.doe@example.com";
    const productName = "ZARA COAT 3";
    const products = page.locator(".card-body");
    const email = page.locator("#userEmail");
    await page.goto('https://rahulshettyacademy.com/client');
    await email.fill(emailAddress);
    await page.locator("#userPassword").fill("Duck12345678#");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").last().waitFor();
    const titiles = await page.locator(".card-body b").allTextContents();
    console.log(titiles);
    const count = await products.count();

    for (let i = 0; i < count; ++i) {
        const productText = await products.nth(i).locator("b").textContent();
        if (productText === productName) {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }

    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const isFound = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(isFound).toBeTruthy();

    await page.locator("text=Checkout").click();
    await page.locator("[placeholder='Select Country']").pressSequentially("Ind");

    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();

    for (let i = 0; i < optionsCount; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text.trim() === "India") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    //await page.pause();
    // const labelUser = await page.locator(".user__name label").textContent();
    // const inputEmail = await page.locator(".user__name input.ng-touched").textContent();
    await expect(page.locator(".user__name label")).toHaveText(emailAddress);
    await page.locator(".action__submit ").click();

});