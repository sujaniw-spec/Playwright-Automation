const { expect } = require("@playwright/test");
class LoginEventUtil {

    constructor(page) {
        this.page = page;
    }

    async loginAndGoToEvents(page) {
        await page.goto("https://eventhub.rahulshettyacademy.com");

        await page.getByPlaceholder("you@email.com")
            .fill("assign1@emai.com");

        await page.getByLabel("password")
            .fill("MyAssign123#@");

        await page.locator("#login-btn").click();

        await expect(page.locator("#nav-events")).toBeVisible();
        await page.locator("#nav-events").click();
    }
}
module.exports = { LoginEventUtil };