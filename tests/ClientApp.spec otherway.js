const { test, expect } = require('@playwright/test');

test('@Webst Client App login', async ({ page }) => {
    const emailAddress = "duck.doe@example.com";
    const productName = "ZARA COAT 3";
    const products = page.locator(".card-body");
    const email = page.getByPlaceholder("email@example.com");
    await page.goto('https://rahulshettyacademy.com/client');
    await email.fill(emailAddress);
    await page.getByPlaceholder("enter your passsword").fill("Duck12345678#");
    await page.getByRole("button", { name: "Login" }).click();

    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").last().waitFor();

    await page.locator(".card-body").filter({ hasText: +productName + "" })
        .getByRole("button", { name: "Add To Cart" }).click();

    await page.getByRole("listitem").getByRole("button", { name: "Cart" }).click();

    await page.locator("div li").first().waitFor();
    await expect(page.getByText("" + productName + "")).isVisible();

    await page.getByRole("button", { name: "Checkout" }).click();

    page.getByPlaceholder("Select Country").pressSequentially("Ind");

    await page.getByRole("button", { name: "India" }).nth(1).click();

    await page.getByText("Place Order ").click();

    await expect(page.getByText("Thankyou for the order.")).toBeVisible();
});