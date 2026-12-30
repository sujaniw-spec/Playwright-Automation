
const { test, expect } = require('@playwright/test');
test('Page Playwright test', async ({ page }) => {
    const emailAddress = "duck.doe@example.com";
    const productName = "ZARA COAT 3";
    await page.goto('https://rahulshettyacademy.com/client');
    await page.getByRole('textbox', { name: 'email@example.com' }).fill(emailAddress);
    await page.getByRole('textbox', { name: 'enter your passsword' }).fill("Duck12345678#");
    await page.getByRole('button', { name: 'Login', exact: true }).click();
    await page.waitForLoadState('networkidle');
    const productCard = page.getByRole('heading', { name: productName, level: 5 }).locator('..');
    await productCard.getByRole('button', { name: /Add To Cart/ }).click();

    await page.getByRole('navigation').getByRole('button', { name: /Cart/ }).click();
    await expect(page.getByRole('heading', { name: productName, level: 3 })).toBeVisible();
    const isFound = await page.getByRole('heading', { name: productName, level: 3 }).isVisible();
    expect(isFound).toBeTruthy();

    await page.getByRole('button', { name: /Checkout/ }).click();
    await page.getByRole('textbox', { name: 'Select Country' }).pressSequentially("Ind");

    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    await dropdown.getByText('India', { exact: true }).click();

    await expect(page.getByText(emailAddress, { exact: true }).first()).toBeVisible();
    await page.getByText('Place Order', { exact: true }).click();

});