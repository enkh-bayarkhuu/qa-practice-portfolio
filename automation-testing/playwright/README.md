# Automation Testing with Playwright
This folder contains my practice projects as I learn automated testing using Playwright and JavaScript.

## Tools
- Playwright
- JavaScript
- Node.js
- GitHub Actions (CI)

## What’s covered

### Text Box (DemoQA)
- Successful form submission with valid data
- Empty form submission (no output shown)
- Invalid email format validation
- Full Name field edge cases:
  - Whitespace-only input (known bug – currently accepted)
  - Symbol-only input (known bug – currently accepted)

### Check Box (DemoQA)
- Selecting Home checks all child checkboxes
- Deselecting Home unchecks all children
- Selecting only Desktop leaves Home in indeterminate state
- Clicking Home twice returns it to unchecked
- Deselecting one child does not affect others
- Rapid clicking toggles state correctly
- Selecting Documents folder only affects its children and Home
- Selecting all children individually checks the Home folder
- Selecting Home after a partial selection checks all children

### Radio Button (DemoQA)
- Selecting Yes successfully checks the radio button
- Selecting Impressive deselects Yes
- Verifying No radio button is disabled
- Attempting to select disabled No radio button (expected failure)
- Switching between Yes and Impressive multiple times
- Verifying selection result messages update correctly
- Selecting Impressive as the initial choice
- Verifying no radio button is selected by default
- ArrowRight moves selection from Yes to Impressive
- ArrowLeft moves selection from Impressive to Yes
- Verifying result messages update after multiple selections
- Selecting Yes using its associated label
- Pressing Space selects a focused radio button

  
## How to run the tests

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


