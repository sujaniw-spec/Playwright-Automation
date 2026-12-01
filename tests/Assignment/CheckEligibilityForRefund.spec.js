const { test, expect } = require('@playwright/test');

const { loginAndGoToBooking } = require('./LoginAndGoToBooking');


test('Single ticket booking is eligible for refund', async ({ page }) => {
    await loginAndGoToBooking(page);
    //Book 1st event with one ticket
    await page.locator("#nav-events").click();
    await page.locator("[data-testid='event-card']").first().locator("[data-testid='book-now-btn']").click();
    await expect(page.locator("#ticket-count")).toHaveText("1");
    await page.locator("#customerName").fill("Nathya Kumari");
    await page.locator("#customer-email").fill("nathya@test.com");
    await page.locator("#phone").fill("4034445555");
    await page.locator("#confirm-booking").click();

    //My Bookings
    await page.locator("#nav-bookings").click();
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings");
    await page.getByRole("link", { name: "View Details" }).first().click();

    //Booking information
    await expect(page.getByRole("heading", { name: "My Bookings", exact: true })).toBeVisible();

    //validate booking ref
    const bookingRef = (await page.locator(".font-mono").first().innerText()).trim();
    const eventName = (await page.locator(".text-2xl").innerText()).trim();
    expect(bookingRef).not.toBe("");
    expect(eventName).not.toBe("");
    console.log(bookingRef);
    console.log(eventName);
    expect(bookingRef.charAt(0)).toBe(eventName.charAt(0));

    // Check refund eligibility
    await page.locator("#check-refund-btn").click();
    const spinner = page.locator('#refund-spinner');

    expect(await spinner.isVisible()).toBe(true);
    await expect(spinner).not.toBeVisible({ timeout: 6000 });

    //Validate result
    const resultRefund = page.locator('#refund-result');

    await expect(resultRefund).toBeVisible();
    await expect(resultRefund).toContainText("Eligible for refund.");
    await expect(resultRefund).toContainText(" Single-ticket bookings qualify for a full refund.");

});

test('Group ticket booking is eligible for refund', async ({ page }) => {
    await loginAndGoToBooking(page);
    //Book 1st event with 3 tickets ticket
    await page.locator("#nav-events").click();
    await page.locator("[data-testid='event-card']").first().locator("[data-testid='book-now-btn']").click();

    const plusButton = page.getByRole('button', { name: '+', exact: true });
    await plusButton.click();
    await plusButton.click();

    await page.locator("#customerName").fill("Nathya Kumari");
    await page.locator("#customer-email").fill("nathya@test.com");
    await page.locator("#phone").fill("4034445555");
    await page.locator("#confirm-booking").click();

    //My Bookings
    await page.locator("#nav-bookings").click();
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings");
    await page.getByRole("link", { name: "View Details" }).first().click();

    //Booking information
    await expect(page.getByRole("heading", { name: "My Bookings", exact: true })).toBeVisible();

    //validate booking ref
    const bookingRef = (await page.locator(".font-mono").first().innerText()).trim();
    const eventName = (await page.locator(".text-2xl").innerText()).trim();
    expect(bookingRef).not.toBe("");
    expect(eventName).not.toBe("");
    console.log(bookingRef);
    console.log(eventName);
    expect(bookingRef.charAt(0)).toBe(eventName.charAt(0));

    // Check refund eligibility
    await page.locator("#check-refund-btn").click();
    const spinner = page.locator('#refund-spinner');

    expect(await spinner.isVisible()).toBe(true);
    await expect(spinner).not.toBeVisible({ timeout: 6000 });

    //Validate result
    const resultRefund = page.locator('#refund-result');

    await expect(resultRefund).toBeVisible();
    await expect(resultRefund).toContainText("Not eligible for refund.");
    await expect(resultRefund).toContainText(" Group bookings (3 tickets) are non-refundable.");

});