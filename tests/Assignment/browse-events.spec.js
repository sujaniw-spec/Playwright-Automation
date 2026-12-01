
const { test, expect } = require('@playwright/test');
const { login } = require('./Login');
const { todayDateValue, futureDateTimeValue } = require('./FutureDateValueHelper');

const eventTitle = `Fire Work-2026 `;
let bookingRef = ``;

test('Browse Events', async ({ page }) => {
    await login(page);

    const todayDate = await todayDateValue();
    const eventDate = await futureDateTimeValue();
    console.log(`Event Date: ${eventDate}`);
    await page.locator("#nav-events").click();
    await page.getByRole('button', { name: "Add New Event" }).click();

    await page.getByPlaceholder("Event Title").fill(eventTitle + todayDate);
    console.log(`Event Title: ${eventTitle + todayDate}`);

    await page.locator("[placeholder='Describe the event…']").fill("This is a test event.");
    await page.getByLabel("City").fill("Test City");
    await page.getByLabel("venue").fill("Test Venue");
    const eventDateInput = page.locator("[type='datetime-local']");
    await eventDateInput.fill(eventDate);
    await expect(eventDateInput).toHaveValue(eventDate);

    await page.getByLabel("Price ($)").fill("150");
    await page.getByLabel("Total Seats").fill("100");
    await page.locator("[id='add-event-btn']").click();
    await expect(page.getByText("Event Created!")).toBeVisible();

    //Events
    await page.locator("#nav-events").click();
    await expect(page.locator("[data-testid='event-card']").first()).toBeVisible();
    const eventCards = page.locator("[data-testid='event-card']");
    const matchedEventCard = eventCards.filter({
        has: page.getByRole('heading', { name: eventTitle + todayDate, exact: true })
    });
    await expect(matchedEventCard).toBeVisible({ timeout: 5000 });

    const seatsBeforeBooking = Number.parseInt(await matchedEventCard.locator("span").last().textContent(), 10);
    await matchedEventCard.locator("[data-testid='book-now-btn']").click();

    //Fill booking form  
    await expect(page.locator("#ticket-count")).toHaveText("1");
    await page.getByLabel("Full Name").fill("John Silva");
    await page.locator("#customer-email").fill("john.s@test.com");
    await page.getByPlaceholder("+91 98765 43210").fill("+1456786444");
    await page.locator(".confirm-booking-btn").click();

    //Verify booking
    await expect(page.locator(".booking-ref")).toBeVisible();
    bookingRef = (await page.locator(".booking-ref").innerText()).trim();

    //Verify in My Bookings
    await page.getByRole("button", { name: "View My Bookings" }).click();
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings");

    const bookingCards = page.getByTestId("booking-card");
    await expect(bookingCards.first()).toBeVisible();

    const matchedBookingCard = bookingCards.filter({
        has: page.locator(".booking-ref").getByText(bookingRef, { exact: true })
    });
    await expect(matchedBookingCard).toBeVisible();
    await expect(matchedBookingCard.getByRole("heading", { name: eventTitle + todayDate, exact: true })).toBeVisible();

    //Verify seat reduction
    await page.locator("#nav-events").click();
    await expect(page.locator("[data-testid='event-card']").first()).toBeVisible();
    const eventCards1 = page.locator("[data-testid='event-card']");
    const matchedEventCard1 = eventCards1.filter({
        has: page.getByRole('heading', { name: eventTitle + todayDate, exact: true })
    });
    await expect(matchedEventCard1).toBeVisible({ timeout: 5000 });
    await expect.poll(
        async () => Number.parseInt(await matchedEventCard1.locator("span").last().innerText(), 10),
        { timeout: 5000 }
    ).toBe(seatsBeforeBooking - 1);
});