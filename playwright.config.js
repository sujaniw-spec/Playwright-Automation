
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  testMatch: ['*.spec.js'],
  retries: 0,

  use: {
    actionTimeout: 10 * 1000,
    navigationTimeout: 20 * 1000,
    browserName: 'chromium',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on',
  },

  timeout: 40 * 1000,
  expect: {
    timeout: 5 * 1000,
  },

  reporter: 'html',
});
