# Copilot Instructions

## Repository overview

This is a JavaScript Playwright Test tutorial repository. It contains browser, API, network-routing, fixture, iframe, popup, and specialized-locator examples; it has no application build or source compilation step.

- `playwright.config.js` sets `testDir` to `./tests`, matches `*.spec.js` files recursively, uses Chromium in headless mode, and enables HTML reporting plus traces/screenshots on failure.
- `tests/` is the only test root. Assignment-specific helpers and specs are kept in `tests/Assignment/`; reusable API and fixture code is in `tests/utils/`.
- Tests generally exercise public demo sites such as `rahulshettyacademy.com` and `eventhub.rahulshettyacademy.com`, so a live network connection is required.
- `.github/workflows/playwright-pr.yml` runs the Chromium assignment suite only for pull requests targeting `main`. It installs dependencies and browsers, lists the target spec, runs it, and uploads `playwright-report/`.

## Setup and commands

```powershell
npm ci
npx playwright install --with-deps chromium
```

Run the complete suite:

```powershell
npm test
```

Equivalent direct command:

```powershell
npx playwright test
```

Run one spec file:

```powershell
npx playwright test tests/Assignment/browse-events.spec.js
```

Run one test by title:

```powershell
npx playwright test tests/Assignment/browse-events.spec.js -g "Browse Events"
```

Discover tests without running them:

```powershell
npx playwright test --list
```

Open an HTML report after a run:

```powershell
npx playwright show-report
```

There is no lint script, formatter configuration, or build script in `package.json`.

## Test patterns

- Most specs use the Playwright fixtures directly:
  - `({ page })` for one-page tests.
  - `({ browser })` when the test needs a context, a second page, or explicit window handling.
- Use Playwright locators and `expect`; tests here mix CSS, role, label, placeholder, and `getByTestId` locators. Preserve the existing locator style where it identifies the target reliably.
- API setup commonly uses `request.newContext()` in `test.beforeAll`, followed by login and order creation. `tests/utils/APIUtils.js` centralizes that login/create-order flow.
- `tests/utils/fixtures.js` demonstrates a custom `base.test.extend()` fixture: `authenticatePage` performs UI login, and `createOrder` creates an order through the API. Consumers import `customTest` and its fixtures rather than `test` from `@playwright/test`.
- Browser authentication is sometimes injected with `page.addInitScript(...)` to set the application token in `localStorage`; this is the pattern used by API-created-order tests.
- Network tests use `page.route(...)` for fulfilled mock responses or changed request URLs. Keep route patterns as request URL globs, and prefer `await route.fulfill(...)` or `route.continue(...)` consistently with the surrounding scenario.
- Assignment tests share login and date helpers from `tests/Assignment/Login.js`, `tests/Assignment/LoginAndGoToBooking.js`, and `tests/Assignment/FutureDateValueHelper.js`.
- `test.skip(...)` files or tests are examples intentionally excluded from normal execution. Do not remove skip markers unless the task explicitly changes that scenario.

## Conventions and maintenance

- The suite is predominantly CommonJS (`require('@playwright/test')` and `module.exports`) even though `tests/Lls.spec.js` uses ES module imports.
- Test/spec names are mixed-case and descriptive; helper modules use camelCase and may expose named functions through `module.exports`.
- Configuration changes belong in `playwright.config.js`, not in individual tests, unless a test intentionally overrides timeout or expect behavior locally.
- Runtime artifacts (`test-results/`, `playwright-report/`, `blob-report/`) and `node_modules/` are generated and ignored.
