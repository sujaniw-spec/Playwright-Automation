const { test, expect, request, response } = require('@playwright/test');
const { customTest } = require('./utils/fixtures.js');

customTest('Fixture demo', async ({ authenticatePage, createOrder, testDataForOrder }) => {

    //Login to application/Create order and verify if the order is created from history page
    await authenticatePage.goto("https://rahulshettyacademy.com/client");
    await authenticatePage.locator("[routerlink*='myorders']").click();
    // await authenticatePage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    // console.log(await authenticatePage.locator(".mt-4").textContent());
    await authenticatePage.locator("tbody").waitFor();
    await expect(authenticatePage.getByText(createOrder.orderId)).toBeVisible();
    console.log("######## " + testDataForOrder.productName + " ########");
});