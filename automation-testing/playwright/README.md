# Automation Testing with Playwright

This folder contains my practice projects as I learn automated testing using Playwright and JavaScript.

## Tools
- Playwright
- JavaScript
- Node.js

## What’s covered
Current tests are focused on the DemoQA Text Box and Check Box pages:

- Successful form submission
- Empty form submission
- Email format validation
- Full Name field behavior (including whitespace and symbol input)
- Some tests currently document known bugs on the DemoQA site (whitespace-only and symbol-only names are accepted). These are marked with test.fail so the suite still passes while the issues are tracked.

## How to run the tests

```bash
cd automation-testing/playwright
npm install                             # Install dependencies
npx playwright test                     # Run all tests
npx playwright test --project=chromium  # Run Chromium tests
npx playwright show-report              # View HTML report
```
