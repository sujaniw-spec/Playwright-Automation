// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  testMatch: ['*.spec.js'],
  retries: 0,
  use: {
    actionTimeout: 10 * 1000, //maximum time for each action
    navigationTimeout: 20 * 1000, //maximum time for each navigation

    browserName: 'chromium',
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'on',
    launchOptions: {
      slowMo: 500, // milliseconds between browser actions
    },
  },
  timeout: 40 * 1000,
  expect: { timeout: 5 * 1000 }, //expect default timeout
  reporter: 'html'
});
module.exports = config;

