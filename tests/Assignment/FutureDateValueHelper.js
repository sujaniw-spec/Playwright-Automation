
const { expect } = require('@playwright/test');

function localDateValue(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

async function todayDateValue() {
    const today = new Date();
    return today.toISOString().split('T')[0]; // Format as YYYY-MM-DD
}

async function futureDateValue() {
    const today = new Date();
    const futureDate = new Date(today);
    futureDate.setDate(today.getDate() + 7); // Set date to one week in the future
    return futureDate.toISOString().split('T')[0]; // Format as YYYY-MM-DD
}

async function futureDateTimeValue() {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 7);
    futureDate.setHours(12, 0, 0, 0);
    return `${localDateValue(futureDate)}T12:00`;
}

module.exports = { todayDateValue, futureDateValue, futureDateTimeValue };