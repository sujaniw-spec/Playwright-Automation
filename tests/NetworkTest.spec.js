const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('./utils/APIUtils');
const loginPayLoad = { userEmail: "asha.silva@abc.com", userPassword: "Asha123#@" };
const oderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
const fakePayLoadOrders = { data: [], message: "No Orders" };
const { customTest } = require('./utils/fixtures.js');
let responses;


test.beforeAll(async () => {
    //Login API
    const apiContext = await request.newContext();
    const apiUtils = await new APIUtils(apiContext, loginPayLoad);
    responses = await apiUtils.createOrder(oderPayload);

});

test('Client App login', async ({ page }) => {
    console.log("######## " + responses.token);
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, responses.token);

    await page.goto('https://rahulshettyacademy.com/client');
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayLoadOrders);
            await route.fulfill({ response, body });
        });

    // await page.pause();
    await page.locator("[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator(".mt-4").textContent());
    console.log("######## " + responses.orderId);
    //await page.locator("tbody").waitFor();

    //const rows = page.locator("tbody tr");
});

customTest.only('Network test Intercept', async ({ authenticatePage }) => {

    await authenticatePage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await route.fetch();
            await route.fulfill({ response, json: fakePayLoadOrders });
        }
    );




    await authenticatePage.locator("[routerlink*='myorders']").click();
    //await authenticatePage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");

    await expect(authenticatePage.locator(".mt-4")).toContainText("No Orders");
    console.log(await authenticatePage.locator(".mt-4").textContent());
});

