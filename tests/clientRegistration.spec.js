const { test, expect } = require('@playwright/test');

test.skip('Client Registration test', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    const firstName = page.locator("#firstName");
    const lastName = page.locator("#lastName");
    const email = page.locator("#userEmail");
    const phoneNuber = page.locator("#userMobile");

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    await page.locator("a[class='text-reset']").click();
    await firstName.fill("Duck");
    await lastName.fill("Doe");
    await email.fill("duck.doe@example.com");
    await phoneNuber.fill("1234567890");
    await page.locator('select[formcontrolname="occupation"]').selectOption({ label: 'Student' });
    await page.locator('input[formcontrolname="gender"][value="Male"]').check();
    await page.locator("#userPassword").fill("Duck12345678#");
    await page.locator("#confirmPassword").fill("Duck12345678#");
    await page.locator('input[formcontrolname="required"]').check();
    await page.locator('#login').click();
    await expect(page.getByText('Account Created Successfully')).toBeVisible();
    // await page.waitForTimeout(5000);

});


