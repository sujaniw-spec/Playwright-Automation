const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('./utils/APIUtils');
const loginPayLoad = { userEmail: "asha.silva@abc.com", userPassword: "Asha123#@" };
const oderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
const fakePayLoadOrders = { data: [], message: "No Orders" };

let responses;


test.beforeAll(async () => {
    //Login API
    const apiContext = await request.newContext();
    const apiUtils = await new APIUtils(apiContext, loginPayLoad);
    // responses = await apiUtils.createOrder(oderPayload);


});

test('Secutiy test request intercept', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/client');
    const emailAddress = "duck.doe@example.com";

    const products = page.locator(".card-body");
    const email = page.locator("#userEmail");
    await email.fill(emailAddress);
    await page.locator("#userPassword").fill("Duck12345678#");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").last().waitFor();

    await page.locator("[routerlink*='myorders']").click();
    await page.
        route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*"
            , route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=699cef9bbab2bcf4cba132bbxx" }));

    await page.locator('button:has-text("View")').first().click();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");

    //const rows = page.locator("tbody tr");
});

test.only('Security test request intercept', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/client');
    const emailAddress = "duck.doe@example.com";

    const products = page.locator(".card-body");
    const email = page.locator("#userEmail");
    await email.fill(emailAddress);
    await page.locator("#userPassword").fill("Duck12345678#");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").last().waitFor();

    await page.locator("[routerlink*='myorders']").click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=699cef9bbab2bcf4cba132bbxx" }));


    await page.locator("button:has-text('View')").first().click();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");

});

