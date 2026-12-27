# Web Tables – Automation Test Cases

**Application:** [DemoQA Web Tables](https://demoqa.com/webtables)  
**Automation Tool:** Playwright   
**Automation Code:** [web-tables.spec.js](../tests/web-tables.spec.js)

## Test Cases

### AUTO-TC-001: Verify Web Tables record submission

**Objective:** Verify that a new record can be successfully added to the web table using the registration form.

**Test Data:** 
- Click the Add button.
- Fill in all registration form fields with valid information.
- Click submit.

**Expected Result:** The new record should be successfully added and displayed in the web table.

**Actual Result:** The new record was successfully added and displayed in the web table.

**Status:** Pass

---

### AUTO-TC-002: Verify empty form submission does not add a record

**Objective:** Verify that submitting an empty registration form does not add a new record to the web table.

**Test Data:** 
- Click the Add button.
- Leave all fields empty.
- Click Submit.

**Expected Result:** Required field indicators should appear, and no new record should be added to the web table.

**Actual Result:** Required field indicators appeared, and no new record was added to the web table.

**Status:** Pass

---

### AUTO-TC-003: Verify name fields reject numeric characters

**Objective:**  Verify that the First Name and Last Name fields do not accept numeric characters.

**Test Data:** 
- Click the Add button.
- Enter numeric characters in the First Name field.
- Enter numeric characters in the Last Name field.
- Click Submit.
  
**Expected Result:** The registration should not be accepted, and no new record should be added to the web table.

**Actual Result:** The registration was accepted, and a new record was added to the web table despite numeric characters being entered in both name fields.

 **Status:** Fail

---

