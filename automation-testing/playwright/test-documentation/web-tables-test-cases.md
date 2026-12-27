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
### AUTO-TC-004: Verify email fields rejects invalid email format

**Objective:** Verify that the email field rejects invalid email formats.

**Test Data:** 
- Click the Add button.
- Enter an invalid email address such as `adam123`.
- Fill in the remaining registration form fields with valid information.
- Click Submit.

**Expected Result:** The email field should reject the invalid email format, and no new record should be added to the web table.

**Actual Result:** The email field rejected the invalid email format, and no new record was added to the web table. 

**Status:** Pass

---

### AUTO-TC-005: Verify searching by the first name

**Objective:** Verify that searching by the first name displays only the matching record(s) in the web table.

**Test Data:**  
- Enter an existing first name, such as Kierra, in the search field.
 
**Expected Result:** Only records matching the entered first name should be displayed.

**Actual Result:** Only records matching the entered first name was displayed.

**Status:** Pass

---
### AUTO-TC-006: Verify search with no matching results

**Objective:** Verify that searching for a non-existing name does not display any matching records.

**Test Data:** 
- Enter a non-existing name, such as Adam, in the search field.

**Expected Result:** No matching records should be displayed in the web table.

**Actual Result:** No records were displayed in the web table.

**Status:** Pass

---

