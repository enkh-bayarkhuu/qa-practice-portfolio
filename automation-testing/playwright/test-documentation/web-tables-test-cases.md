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
- Enter an existing first name, such as `Kierra`, in the search field.
 
**Expected Result:** Only records matching the entered first name should be displayed.

**Actual Result:** Only records matching the entered first name was displayed.

**Status:** Pass

---

### AUTO-TC-006: Verify search with no matching results

**Objective:** Verify that searching for a non-existing name does not display any matching records.

**Test Data:** 
- Enter a non-existing name, such as `Adam`, in the search field.

**Expected Result:** No matching records should be displayed in the web table.

**Actual Result:** No records were displayed in the web table.

**Status:** Pass

---

### AUTO-TC-007: Verify clearing the search shows all names

**Objective:** Verify that clearing the search field restores all records in the web table.

**Test Data:** 
- Enter an existing name, such as `Kierra`, in the search field.
- Clear the search field.

**Expected Result:** All records should be displayed again after clearing the search field.

**Actual Result:** All records were displayed again after clearing the search field.

**Status:** Pass

---

### AUTO-TC-008: Verify users can delete all records

**Objective:**  Verify that all records can be successfully deleted from the web table.

**Test Data:** 
- Delete all existing records one by one using the Delete button.

**Expected Result:** All records should be deleted, leaving the web table empty.

**Actual Result:** Two records remained in the web table despite repeated attempts to delete them.

**Status:** Fail

---

### AUTO-TC-009: Verify search is case-insensitive

**Objective:** Verify that searching for a name using uppercase letters still displays the matching record.

**Test Data:** 
- Search for `ALDEN` using uppercase letters.

**Expected Result:** Alden's record should be displayed in the search results.

**Actual Result:** Alden's record was displayed in the search results.

**Status:** Pass

---

### AUTO-TC-010: Verify editing an employee's first name

**Objective:** Verify that an employee's first name can be successfully edited.

**Test Data:** 
- Locate Alden's record using his email address.
- Change his first name to `Adam`.
- Submit the changes.
 
**Expected Result:** Alden's first name should be updated to `Adam` in the web table.

**Actual Result:** Alden's first name was successfully to `Adam` in the web table.

**Status:** Pass

---

### AUTO-TC-011: Verify editing an employee's email

**Objective:** Verify that an employee's email address can be successfully updated.

**Test Data:** 
- Locate Cierra's record using her original email address.
- Change her email address to `adam123@yahoo.com`.
- Submit the changes.
 
**Expected Result:** Cierra's email address should be updated to `adam123@yahoo.com` in the web table.

**Actual Result:** Cierra's email address was successfully updated to `adam123@yahoo.com` in the web table.

**Status:** Pass

---

### AUTO-TC-012: Verify form rejects duplicate email addresses

**Objective:** Verify that the registration form rejects email addresses that already exist in the web table.

**Test Data:** 
- Click the Add button.
- Fill in all registration form with valid information.
- Enter an existing email address, such as `cierra@example.com`.
- Click Submit.
 
**Expected Result:** The form should reject the duplicate email address, and no new record should be added to the web table.

**Actual Result:** The form accepted the duplicate email address, and a new record was added to the web table.

**Status:** Fail

---

### AUTO-TC-013: Verify cancelling form works

**Objective:** Verify that cancelling the registration form does not add a new record to the web table.

**Test Data:** 
- Click the Add button.
- Fill in all registration form fields with valid information.
- Click the Close button.
 
**Expected Result:** The form should close without adding a new record to the web table.

**Actual Result:** The form closed without adding a new record to the web table.

**Status:** Pass

---

### AUTO-TC-014: Verify searching by age

**Objective:** Verify that searching by age displays only the matching record(s) in the web table.

**Test Data:**  
- Enter an existing age, such as `45`, in the search field.
 
**Expected Result:** Only records matching the entered age should be displayed.

**Actual Result:** Only records matching the entered age was displayed.

**Status:** Pass

---
### AUTO-TC-015: Verify editing a record preserves unchanged fields

**Objective:** Verify that editing a record updates the selected field while preserving the values of all other fields.

**Test Data:**  
- Locate Alden's record using his email address.
- Change his first name to `Adam`.
- Submit the changes.
 
**Expected Result:** Alden's first name should be changed to `Adam`, while all remaining fields should retain their original values.

**Actual Result:** Alden's name was updated to `Adam`, while all remaining fields retained their original values.

**Status:** Pass

---
### AUTO-TC-016: Verify newly added records persist after page reload

**Objective:** Verify that newly added records remain in the web table after reloading the page.

**Test Data:**  
- Click the Add button.
- Fill in all registration form fields with valid information. 
- Click the Submit button.
- Verify that the new record appears in the web table.
- Reload the page.
    
**Expected Result:** The newly added record should remain visible in the web table after reloading the page.

**Actual Result:** The new record initially appeared in the web table but disappeared after reloading the page.

**Status:** Fail

---
### AUTO-TC-017: Verify cancelling an edit preserves original data

**Objective:** Verify that cancelling an edit does not modify the original record.

**Test Data:**  
- Locate Kierra's record using her email address.
- Change her first name to `Adam`.
- Click the Close button without submitting any changes.
 
**Expected Result:** Kierra's first name should be remain unchanged, and the original record should be preserved.

**Actual Result:** Kierra's first name remained unchanged, and the original record was preserved.

**Status:** Pass

---
