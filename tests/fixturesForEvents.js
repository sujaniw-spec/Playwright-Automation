const base = require('@playwright/test');

const { request, expect } = require('@playwright/test');

const eventTitle = "Event Blast";
let bearerToken;

const LOGIN_USER = {
    email: "studentC@yahoo.com",
    password: "secret123"
};
const BASE_URL = 'https://eventhub.rahulshettyacademy.com/login';

const EVENT_DATA = {
    title: eventTitle,
    description: "This is a test event",
    category: "Conference",
    venue: "Venue1",
    city: "Joyville",
    description: "test",
    eventDate: "2027-01-08T22:39:00.000Z",
    price: 1000,
    totalSeats: 500
};

exports.customTest = base.test.extend({
    authenticatePage: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto(BASE_URL);
        await page.getByPlaceholder("you@email.com").fill(LOGIN_USER.email);
        await page.getByLabel("password").fill(LOGIN_USER.password);

        const loginResponsePromise = page.waitForResponse(response =>
            response.url().includes("/api/auth/login") &&
            response.request().method() === "POST"
        );

        await page.locator("#login-btn").click();
        await page.waitForLoadState('networkidle');

        const loginResponse = await loginResponsePromise;
        const loginBody = await loginResponse.json();

        bearerToken = loginBody.token ?? loginBody.data?.token;

        expect(bearerToken).toBeTruthy();

        await expect(page).toHaveURL(/\/events$|\/$/);
        await page.locator("#nav-events").click();
        await expect(page).toHaveURL(/\/events$/);

        await expect(
            page.getByRole("link", { name: "Events", exact: true })
        ).toBeVisible();
        await page.getByRole("link", { name: "Events", exact: true }).click();

        await use(page);
        await context.close();
    },

    createEvent: async ({ authenticatePage }, use) => {

        const apiContext = await request.newContext();
        const eventResponse = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/events",
            {
                headers: {
                    Authorization: `Bearer ${bearerToken}`,
                    "Content-Type": "application/json"
                },
                data: EVENT_DATA
            }
        );

        const eventBody = await eventResponse.json();
        const event = eventBody.data;
        console.log("Event status:", eventResponse.status());
        console.log("Event response:", JSON.stringify(eventBody, null, 2));

        expect(eventResponse.ok()).toBeTruthy();
        await use(eventBody);

        // teardown — clean up the event after the test finishes
        await apiContext.delete(`https://api.eventhub.rahulshettyacademy.com/api/events/${event.id}`, {
            headers: { Authorization: `Bearer ${bearerToken}` },
        });
        await apiContext.dispose();
    }
});