# Text Box – Automation Test Cases

**Application:** [DemoQA Text Box](https://demoqa.com/text-box)  
**Automation Tool:** Playwright   
**Automation Code:** [text-box.spec.js](../tests/text-box.spec.js)

## Test Cases

### AUTO-TC-001: Verify Text Box form submission

**Objective:** Verify that users can successfully submit the form with valid information.

**Test Data:**
- Full Name: Test User
- Email: adam12@yahoo.com
- Current Address: 12 3 Ave NW
- Permanent Address: 456 78 Ave SW

**Expected Result:** The form should successfully submit and display all entered information correctly.

**Actual Result:** The form displayed the submitted user information correctly.

**Status:** Pass

---

### AUTO-TC-002: Verify form submission with empty fields

**Objective:** Verify how the form handles submission when all fields are left empty.

**Test Data:** All fields left blank.

**Expected Result:** The form should not display submitted user information when all fields are empty.

**Actual Result:** No output section or submitted information was displayed.

**Status:** Pass

---

### AUTO-TC-003: Verify email format validation

**Objective:** Verify that the form rejects an invalid email address.

**Test Data:**
- Full Name: Adam Smith
- Email: adam123@yahoo

**Expected Result:** The form should reject the invalid email address and display a validation error.

**Actual Result:** The form displayed a validation error in the email address field.

**Status:** Pass

---

### AUTO-TC-004: Verify Full Name rejects whitespace-only input

**Objective:** Verify that the form does not accept whitespace-only input in the Full Name field.

**Test Data:**
- Full Name: Single space character

**Expected Result:** The form should reject whitespace-only input and prevent submission, displaying an appropriate validation message.

**Actual Result:** The form accepts whitespace-only input and displays the output section with an empty Name value.

**Status:** Failed 

**Observation:** Potential input validation issue. The application appears to accept whitespace-only input without validating the name.

### AUTO-TC-005: Verify the Full Name Field When Entering a Symbol

**Objective:** Verify that the Full Name field rejects a plus sign (+) as the input.

**Test Data:**
- Full Name: +

**Expected Result:** The form should reject the input and prevent submission, displaying an appropriate validation message.

**Actual Result:** The form accepts a plus sign (+) and displays the output section with the entered value.

**Status:** Failed 

**Observation:** Potential input validation issue. The application accepts a symbol as the full name without displaying a validation message.
