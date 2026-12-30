const base = require('@playwright/test');
//require('APiUtils.js');
const { request } = require('@playwright/test');

const loginPayLoad = { userEmail: "duck.doe@example.com", userPassword: "Duck12345678#" };
const oderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };
let token;
let orderId;

exports.customTest = base.test.extend({
    authenticatePage: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://rahulshettyacademy.com/client');
        const emailAddress = "duck.doe@example.com";
        //const products = page.locator(".card-body");
        const email = page.locator("#userEmail");
        await email.fill(emailAddress);
        await page.locator("#userPassword").fill("Duck12345678#");
        await page.locator("#login").click();
        await page.waitForLoadState('networkidle');

        await use(page);
        await context.close();
    },
    createOrder: async ({ }, use) => {
        // const orderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
        //  const apiContext = await authenticatePage.request.newContext

        //Login API
        const apiContext = await request.newContext();
        const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: loginPayLoad
            }
        )
        //expect(loginResponse.ok()).toBeTruthy();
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
        //console.log(token);
        //console.log(orderResponseJson);

        orderId = orderResponseJson.orders[0];
        orderId =
            await use({ token, orderId });
        //  await apiContext.close();
    },
    testDataForOrder: {
        productName: "adidas original",
        userEmail: "duck.doe@example.com",
        userPassword: "Duck12345678#"
    }
}
);