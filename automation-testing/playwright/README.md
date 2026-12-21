# Automation Testing with Playwright
This folder contains my practice projects as I learn automated testing using Playwright and JavaScript.

## Tools
- Playwright
- JavaScript
- Node.js
- GitHub Actions (CI)

## What’s covered
The following sections summarize the automated testing coverage for DemoQA. Detailed test cases, expected results, and observations are available in the [test-documentation](./test-documentation/) folder.

### Text Box (DemoQA)
- Form submission with valid and empty inputs
- Email format validation
- Input edge cases, including whitespace-only and symbol-only names
- Known input validation issues

**Files:** [Test Cases](./test-documentation/text-box-test-cases.md) | [Automation Code](./tests/text-box.spec.js)

### Check Box (DemoQA)
- Parent-child checkbox selection and deselection
- Nested folder selection and state management
- Indeterminate checkbox states
- Repeated and rapid interactions

**Files:** [Automation Code](./tests/check-box.spec.js)

### Radio Button (DemoQA)
- Radio button selection and default states
- Disabled options and label interaction
- Selection result verification
- Keyboard navigation and interaction

**Files:** [Automation Code](./tests/radio-button.spec.js)

### Web Tables (DemoQA)
- Employee record creation and form validation
- Search functionality and case-insensitive matching
- Editing, deleting, and cancelling record operations
- Data integrity and persistence
- Known application limitations and edge cases

**Files:** [Automation Code](./tests/web-tables.spec.js)

### Buttons (DemoQA)
- Single-click, double-click, and right-click interactions
- Confirmation message verification
- Repeated interactions and page state
- Keyboard activation and modifier key testing

**Files:** [Automation Code](./tests/buttons.spec.js)

## How to run the tests

```bash
cd automation-testing/playwright
npm install                             # Install dependencies
npx playwright test                     # Run all tests
npx playwright test --project=chromium  # Run Chromium tests
npx playwright show-report              # View HTML report
```
  
## Continuous Integration (CI)

- GitHub Actions runs Playwright tests on every push to `main` and on pull requests targeting `main`.
- Tests run in Chromium on a GitHub-hosted Ubuntu runner.
- The workflow automatically installs dependencies and the Chromium browser before executing tests.
- The workflow fails when unexpected test failures occur.
- Playwright HTML reports are automatically uploaded as downloadable GitHub Actions artifacts after each workflow run.
- Reports are retained for 90 days.

### Viewing Test Reports

**Locally:**
- Run `npx playwright show-report` from the Playwright project directory to open the HTML report in your browser.

**On GitHub:**
1. Open the repository's Actions tab.
2. Select a Playwright Tests workflow run.
3. Find the Artifacts section at the bottom of the run summary.
4. Download `playwright-report` and extract the ZIP file.
5. Open `index.html` in your browser to review the test results.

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


