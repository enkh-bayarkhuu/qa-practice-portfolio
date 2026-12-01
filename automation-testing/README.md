# Playwright Automation Testing

This folder contains my practice projects as I learn test automation using JavaScript and Playwright.

## Tools & Technologies
- JavaScript
- Playwright
- Node.js
- GitHub Actions

## Test Coverage

Current tests focus on the DemoQA Text Box and Check Box pages, covering:

- Form submission and empty submissions
- Email format validation
- Full Name input behaviour, including whitespace and special characters

Some tests document known DemoQA issues, such as accepting whitespace-only and symbol-only names. These are marked with `test.fail` to track known issues while keeping the test suite passing.
  
## How to Run the Playwright Tests

```bash
cd automation-testing/playwright 
npm install                             # Install dependencies
npx playwright test                     # Run all tests
npx playwright test --project=chromium  # Run Chromium tests
npx playwright show-report              # View HTML report
```
## Continuous Integration (CI)

- GitHub Actions runs the Playwright tests on every push to `main` and on pull requests targeting `main`.
- Tests run in Chromium on a GitHub-hosted Ubuntu runner. The workflow installs dependencies, installs the browser, and executes the tests.
  
## Structure
```
playwright/
├── tests/                  # Automated test files
├── test-documentation/     # Test documentation
├── playwright.config.js    # Playwright configuration
├── package.json            # Project dependencies and scripts
├── package-lock.json       # Locked dependency versions
├── .gitignore              # Ignored files
└── README.md               # Project documentation
```

## Progress
This project is ongoing. 
