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

### Web Tables (DemoQA)

**Record Creation & Form Validation**
- Adding a new employee record with valid information
- Verifying submitted employee information appears correctly in the table
- Attempting to submit an empty form (expected failure)
- Verifying required fields in the registration form
- Attempting to submit numeric characters in name fields (expected failure)
- Verifying email fields reject invalid email formats

**Search Functionality**
- Searching for an employee by first name
- Searching with no matching results
- Clearing the search field to display all records
- Searching for an employee using uppercase letters (case-insensitive search)

**Record Management**
- Attempting to delete all employee records (expected failure)
- Editing an employee's first name
- Editing an employee's email address
- Verifying unchanged fields are preserved when editing a record
- Cancelling a new record form without submitting
- Cancelling an edit while preserving the original data

**Additional Scenarios & Known Limitations**
- Searching for an employee by age
- Attempting to submit duplicate email addresses (expected failure)
- Editing a record while search is active (temporarily skipped due to inconsistent behavior)
- Verifying newly added records persist after page reload (expected failure)

  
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


