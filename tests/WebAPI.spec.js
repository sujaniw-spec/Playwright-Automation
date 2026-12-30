const { test, expect, request, response } = require('@playwright/test');

const loginPayLoad = { userEmail: "asha.silva@abc.com", userPassword: "Asha123#@" };
const oderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
let token;
let orderId;


test.beforeAll(async () => {
    //Login API
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: loginPayLoad
        }
    )
    expect(loginResponse.ok()).toBeTruthy();
    const LoginResponseJson = await loginResponse.json();
    token = LoginResponseJson.token;
    // console.log(token);

    //Create order
    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data: oderPayload,
            headers: {
                "Authorization": token,
                "Content-Type": "application/json"
            }
        }
    );
    const orderResponseJson = await orderResponse.json();
    orderId = orderResponseJson.orders[0];
});


test.beforeEach(() => {

});


test('Client App login', async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);

    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator("[routerlink*='myorders']").click();

    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");

    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }


    // const emailAddress = "duck.doe@example.com";
    //const productName = "ZARA COAT 3";
    // const products = page.locator(".card-body");
    // const email = page.getByPlaceholder("email@example.com");
    // await page.goto('https://rahulshettyacademy.com/client');
    // await email.fill(emailAddress);
    // await page.getByPlaceholder("enter your passsword").fill("Duck12345678#");
    // await page.getByRole("button", { name: "Login" }).click();

    // await page.waitForLoadState('networkidle');
    // await page.locator(".card-body b").last().waitFor();

    // await page.locator(".card-body").filter({ hasText: productName })
    //     .getByRole("button", { name: "Add To Cart" }).click();

    // await page.getByRole("listitem").getByRole("button", { name: "Cart" }).click();

    // await page.locator("div li").first().waitFor();
    // await expect(page.getByText(productName)).toBeVisible();

    // await page.getByRole("button", { name: "Checkout" }).click();

    // await page.getByPlaceholder("Select Country").pressSequentially("Ind");

    // await page.getByRole("button", { name: "India" }).nth(1).click();

    // await page.getByText("Place Order ").click();

    // await expect(page.getByText("Thankyou for the order.")).toBeVisible();
});