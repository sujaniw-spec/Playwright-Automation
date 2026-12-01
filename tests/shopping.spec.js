const { test, expect } = require('@playwright/test');

test('User Login test', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();


    const email = page.locator("#userEmail");
    const password = page.locator("#userPassword");

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    await email.fill("duck.doe@example.com");
    await password.fill("Duck12345678#");
    await page.locator("#login").click();

    // await page.waitForLoadState('networkidle');

    await page.locator(".card-body b").last().waitFor();
    const products = page.locator(".card-body b");
    console.log(await products.nth(0).textContent());

    const allTitles = await products.allTextContents();
    console.log(allTitles);

});

test.skip('Select Product', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const products = page.locator(".card-body b");
    // console.log(await products.nth(0).textContent());
    await expect(products.nth(0)).toContainText("ADIDAS ORIGINAL");

});


