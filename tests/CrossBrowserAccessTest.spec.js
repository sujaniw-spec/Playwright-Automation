const { test, expect } = require('@playwright/test');
const { request } = require('@playwright/test');

const YAHOO_USER = {
    email: "studentC@yahoo.com",
    password: "secret123"
};

const GMAIL_USER = {
    email: "studentB@gmail.com",
    password: "secret123"
};

const loginPayLoad = { email: YAHOO_USER.email, password: YAHOO_USER.password };

const BASE_URL = 'https://api.eventhub.rahulshettyacademy.com'
let token;
let eventId;
let bookingId;

const bookingPayload = {
    customerName: "Student C",
    customerEmail: YAHOO_USER.email,
    customerPhone: "3456789012",
    eventId: eventId,
    quantity: 1
};

//Gmail user
async function loginAs(page, user) {
    await page.goto("https://eventhub.rahulshettyacademy.com");

    await page.getByPlaceholder("you@email.com").fill(user.email);
    await page.getByLabel("password").fill(user.password);
    await page.locator("#login-btn").click();

    await expect(
        page.getByRole("link", { name: "Browse Events →" })
    ).toBeVisible();
}

//Login via API and get token (Yahoo user)
async function apiLogin() {
    const apiContext = await request.newContext();
    const API_URL = BASE_URL + '/api/auth/login';
    const loginResponse = await apiContext.post(API_URL,
        {
            headers: { contentType: 'application/json' },
            data: loginPayLoad
        }
    );

    expect(loginResponse.ok).toBeTruthy();
    const LoginResponseJson = await loginResponse.json();
    token = LoginResponseJson.token;
}

test('Unauthenticated user cannot access booking', async ({ page }) => {
    await apiLogin();
    const apiContext = await request.newContext();
    const API_URL = BASE_URL + '/api/events?limit=6';
    const eventResponse = await apiContext.get(API_URL,
        {
            headers: {
                contentType: 'application/json',
                Authorization: `Bearer ${token}`
            },

        }
    );

    expect(eventResponse.ok).toBeTruthy();

    const EventResponseJson = await eventResponse.json();
    expect(EventResponseJson.data.length).toBeGreaterThan(0);
    eventId = EventResponseJson.data[0].id;
    console.log("Event Id: " + eventId);

    //Create booking via API as Yahoo user
    const apiContext1 = await request.newContext();
    const BOOKING_URL = BASE_URL + '/api/bookings';

    bookingPayload.eventId = eventId;

    const bookingResponse = await apiContext1.post(BOOKING_URL,
        {
            headers: {
                contentType: 'application/json',
                Authorization: `Bearer ${token}`
            },
            data: bookingPayload
        }
    );
    expect(bookingResponse.ok).toBeTruthy();
    const bookingBody = await bookingResponse.json();
    console.log("Booking status:", bookingResponse.status());
    console.log("Booking response:", JSON.stringify(bookingBody, null, 2));

    expect(bookingBody.data).toBeDefined();
    bookingId = bookingBody.data.id;
    expect(bookingId).toBeDefined();

    console.log("Booking Id:", bookingId);

    //Login as Gmail user and verify that the booking is not visible to this user
    await loginAs(page, GMAIL_USER);
    // await page.goto(
    //    `${BASE_URL}/${bookingId}`,
    //    { waitUntil: "networkidle" }
    //);
    await page.goto(
        `https://eventhub.rahulshettyacademy.com/bookings/${bookingId}`,
        { waitUntil: "networkidle" }
    );
    await expect(page.getByText("Access Denied")).toBeVisible();
}
);