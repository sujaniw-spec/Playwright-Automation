const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('./utils/APIUtils');
const loginPayLoad = { userEmail: "asha.silva@abc.com", userPassword: "Asha123#@" };
const oderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };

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
    await page.locator("[routerlink*='myorders']").click();

    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");

    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (responses.orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

});


