
const { expect } = require('@playwright/test');

const emailAddress = "assign@emai.com";
const password = "MyLearning789#@";

async function loginAndGoToBooking(page) {
    await page.goto('https://eventhub.rahulshettyacademy.com');

    await page.getByPlaceholder("you@email.com").fill(emailAddress);
    await page.getByLabel("password").fill(password);

    await page.locator("#login-btn").click();

    await expect(
        page.getByRole('link', { name: 'Browse Events →' })
    ).toBeVisible();
}

module.exports = { loginAndGoToBooking };