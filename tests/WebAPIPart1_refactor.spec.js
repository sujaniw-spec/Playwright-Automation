const { test, expect, request, response } = require('@playwright/test');
const { customTest } = require('./utils/fixtures.js');

customTest('Client App login', async ({ page, createOrder }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, createOrder.token);

    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator("[routerlink*='myorders']").click();

    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");

    await page.locator("tbody tr").filter({ hasText: createOrder.orderId }).getByRole("button", { name: "View" }).click();

    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (createOrder.orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderIdDetails.includes(createOrder.orderId)).toBeTruthy();
});