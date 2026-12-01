const { test, expect } = require('@playwright/test');

//{browser} is a fixture that is provided by playwright test runner. It is an instance of the browser that is launched before the test starts. You can use it to create new pages, contexts, etc.
//fixtures are global variables that are available to all tests. They are defined in the playwright.config.js file and can be used to configure the test environment, such as setting up a database connection, starting a server, etc.
test('First Playwright test', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator("input#username");
    const password = page.locator("input[type='password']");
    const signInButton = page.locator("#signInBtn");
    const titles = page.locator(".card-body a");

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    console.log(await page.title());
    await userName.fill("John");
    await password.fill("Learning@830$3mK2");
    await signInButton.click();

    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");

    await userName.fill("");
    await password.fill("");
    await userName.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signInButton.click();

    console.log(await titles.nth(0).textContent());

    const allTitles = await titles.allTextContents();
    console.log(allTitles);

});

test('Page Playwright test', async ({ page }) => {

    await page.goto('https://google.com');
    console.log(await page.title());
    await expect(page).toHaveTitle(/Google/);
});

test('UI Controls test', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    const userName = page.locator("input#username");
    const password = page.locator("input[type='password']");
    const documentLink = page.locator("a[href*='documents-request']");

    const dropDown = page.locator("select.form-control");
    dropDown.selectOption("consult");

    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    //await page.pause();
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    console.log(await page.locator(".radiotextsty").last().isChecked());

    await page.locator("#terms").check();
    await expect(page.locator("#terms")).toBeChecked();

    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();

    await expect(documentLink).toHaveAttribute("class", "blinkingText");
});

test('Child window handle', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("input#username");
    const password = page.locator("input[type='password']");


    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    const documentLink = page.locator("a[href*='documents-request']");

    const [newPage] = await Promise.all(
        [
            context.waitForEvent('page'), //Listen for any new page pending,rejected,resolved/fullfilled  
            documentLink.click(),
        ]) //nwPage is a promise that will be resolved when the new page is opened. It is a child window of the parent page.

    const newText = await newPage.locator(".red").textContent();
    //console.log(newText);
    const arrayText = newText.split("@");
    const donainName = arrayText[1].split(" ")[0];
    console.log(donainName);
    //await page.pause();
    await page.locator("input#username").fill(donainName);
    console.log(await page.locator("input#username").inputValue());//runtime value get by inputValue()
    //await page.pause();
});
