import { test, expect } from '@playwright/test';

test('Playwright Special locators test', async ({ page }) => {

    const slowExpect = expect.configure({ timeout: 90000 });
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.locator("[name='email']").fill('test@example.com');
    //await page.getByRole('input', { name: 'email' }).fill('test@example.com');
    await page.getByLabel('Check me out if you Love IceCreams!').check();
    await page.getByLabel('Employed').click();
    await page.getByLabel('Gender').selectOption('Female');

    await page.getByPlaceholder('Password').fill('Duck Doe');
    await page.getByRole("button", { name: "Submit" }).click();

    slowExpect(await page.getByText('Success! The Form has been submitted successfully!. ').isVisible()).toBeTruthy();

    //5 seccond default timeout
    await expect(page.getByText('Success! The Form has been submitted successfully!. ')).toBeVisible();

    //override tieout to 10 secconds -step level timeout
    await expect(page.getByText('Success! The Form has been submitted successfully!. ')).toBeVisible();


    await page.getByRole("link", { name: "Shop" }).click();
    //Shouldnt be exact match, just need to check if the text contains "Shop N"
    await expect(page.locator(".my-4").first()).toHaveText("Shop Name")
    await expect(page.getByRole('heading', { name: 'Shop Name' })).toBeVisible();
    await page.locator("app-card").filter({ hasText: "Nokia Edge" }).getByRole("button").click();
});



test('Playwright test level timeout test', async ({ page }) => {

    test.setTimeout(60000); //test level timeout
    //waitFor() - wait for the element to be visible in the DOM, if not visible within the timeout, it will throw an error
    page.setDefaultTimeout(30000); //page level timeout (actions like click, fill, etc)

    const slowExpect = expect.configure({ timeout: 90000 });
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.locator("[name='email']").fill('test@example.com');
    //await page.getByRole('input', { name: 'email' }).fill('test@example.com');
    await page.getByLabel('Check me out if you Love IceCreams!').check();
    await page.getByLabel('Employed').click();
    await page.getByLabel('Gender').selectOption('Female');

    await page.getByPlaceholder('Password').fill('Duck Doe');
    await page.getByRole("button", { name: "Submit" }).click();

    slowExpect(await page.getByText('Success! The Form has been submitted successfully!. ').isVisible()).toBeTruthy();

    //5 seccond default timeout
    await expect(page.getByText('Success! The Form has been submitted successfully!. ')).toBeVisible();

    //override tieout to 10 secconds -step level timeout
    await expect(page.getByText('Success! The Form has been submitted successfully!. ')).toBeVisible({ timeout: 10000 });


    await page.getByRole("link", { name: "Shop" }).click({ timeout: 15000 });
    //Shouldnt be exact match, just need to check if the text contains "Shop N"
    await expect(page.locator(".my-4").first()).toHaveText("Shop Name");
    await page.locator("app-card").filter({ hasText: "Nokia Edge" }).getByRole("button").click();
});

test.skip('test codegen', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.getByRole('link', { name: 'Shop' }).click();
    await page.locator('app-card').filter({ hasText: 'iphone X $24.99 Lorem ipsum' }).getByRole('button').click();
    await page.locator('app-card').filter({ hasText: 'Samsung Note 8 $24.99 Lorem' }).getByRole('button').click();
    await page.getByText('Checkout ( 2 ) (current)').click();
    await page.getByRole('button', { name: 'Checkout' }).click();
    await page.getByRole('textbox', { name: 'Please choose your delivery' }).click();
    await page.getByRole('textbox', { name: 'Please choose your delivery' }).fill('india');
    await page.locator('app-checkout').click();
    await page.getByText('India').click();
    await page.getByText('India').click();
    await page.getByText('I agree with the term &').click();
    await page.getByRole('checkbox', { name: 'I agree with the term &' }).check();
    await page.getByRole('button', { name: 'Purchase' }).click();
    await expect(page.locator('app-checkout')).toContainText('Please choose your delivery location. Then click on purchase button');
    await expect(page.getByText('× Success! Thank you! Your')).toBeVisible();
    await page.getByText('× Success! Thank you! Your').click();
    await expect(page.getByRole('textbox', { name: 'Please choose your delivery' })).toHaveValue('India');
    await page.getByText('× Success! Thank you! Your').click();
    await page.locator('div').filter({ hasText: '× Success! Thank you! Your' }).nth(1).click();
    await page.getByText('× Success! Thank you! Your').click();
    await page.getByText('× Success! Thank you! Your').click();
    await expect(page.locator('app-checkout')).toMatchAriaSnapshot(`
    - link "close":
      - /url: "#"
      - text: ×
    - strong: Success!
    - text: Thank you! Your order will be delivered in next few weeks :-).
    `);
    await page.getByText('× Success! Thank you! Your').click();
});