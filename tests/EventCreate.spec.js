const { test, expect } = require('@playwright/test');
const { customTest } = require('./fixturesForEvents.js');

customTest('Fixture Events Creation Test', async ({ authenticatePage, createEvent }) => {

    const eventTitle = createEvent.data?.title ?? createEvent.title;
    console.log("Event Title from createEvent:", eventTitle);
    await authenticatePage.reload({ waitUntil: "networkidle" });

    const eventCard = authenticatePage
        .locator("[data-testid='event-card']")
        .filter({
            has: authenticatePage.getByRole("heading", {
                name: eventTitle,
                exact: true
            })
        });

    await expect(eventCard).toBeVisible();
});