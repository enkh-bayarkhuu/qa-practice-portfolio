# Automation Testing with Playwright
This folder contains my practice projects as I learn automated testing using Playwright and JavaScript.

## Tools
- Playwright
- JavaScript
- Node.js
- GitHub Actions (CI)

## What’s covered

### Text Box (DemoQA)

**Form Submission & Validation**
- Successful form submission with valid data
- Empty form submission (no output shown)
- Invalid email format validation

**Input Edge Cases & Known Bugs**
- Whitespace-only Full Name input (known bug – currently accepted)
- Symbol-only Full Name input (known bug – currently accepted)

### Check Box (DemoQA)

**Parent-Child Checkbox Behavior**
- Selecting or deselecting Home updates all child checkboxes
- Selecting Home after a partial selection checks all children
- Selecting all children individually checks the Home folder
- Selecting only Desktop leaves Home in an indeterminate state
- Deselecting one child does not affect other selections

**Folder Selection & State Management**
- Selecting Documents affects only its children and Home
- Clicking Home twice returns it to unchecked
- Rapid clicking toggles checkbox states correctly

### Radio Button (DemoQA)

**Selection & Default State**
- Selecting Yes or Impressive successfully checks the corresponding radio button
- Switching between Yes and Impressive multiple times updates the selection correctly
- Verifying no radio button is selected by default
- Verifying Impressive can be selected as the initial choice
- Verifying the No radio button is disabled
- Attempting to select the disabled No radio button (expected failure)

**Selection Results & Label Interaction**
- Verifying result messages update correctly after selections
- Selecting Yes using its associated label

**Keyboard Interaction**
- Using ArrowRight to move selection from Yes to Impressive
- Using ArrowLeft to move selection from Impressive to Yes
- Pressing Space to select a focused radio button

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

### Buttons (DemoQA)

**Mouse Interaction & Confirmation Messages**
- Verifying single-click displays the correct confirmation message
- Verifying double-click displays the correct confirmation message
- Verifying right-click displays the correct confirmation message
- Verifying incorrect mouse interactions do not trigger confirmation messages (left-click, right-click, and double-click)
- Verifying confirmation messages are not displayed before any interaction
- Verifying all three confirmation messages can appear simultaneously

**Element Verification & Repeated Interactions**
- Verifying confirmation messages using their element IDs and expected text
- Verifying repeated clicks do not create duplicate confirmation messages
- Verifying confirmation messages remain visible and correct after repeated interactions

**Keyboard & Modifier Key Testing**
- Verifying button activation using Enter
- Verifying button activation using Space
- Verifying mouse interactions while holding the Shift modifier key

**Page State & Reset**
- Verifying confirmation messages disappear after page reload

  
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


