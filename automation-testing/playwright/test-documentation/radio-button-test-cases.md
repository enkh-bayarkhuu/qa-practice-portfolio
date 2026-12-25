# Radio Button – Automation Test Cases

**Application:** [DemoQA Radio Button](https://demoqa.com/radio-button)  
**Automation Tool:** Playwright   
**Automation Code:** [radio-button.spec.js](../playwright/tests/radio-button.spec.js)

## Test Cases

### AUTO-TC-001: Verify selecting Yes radio button

**Objective:** Verify that the Yes radio button can be selected.

**Test Data:** Select the Yes radio button.

**Expected Result:** The Yes radio button should be selected.

**Actual Result:** The Yes radio button is selected.

**Status:** Pass

---

### AUTO-TC-002: Verify selecting Impressive deselects Yes

**Objective:** Verify that selecting another radio button automatically deselects the previously selected radio button.

**Test Data:** 
- Select the Yes radio button
- Select the Impressive radio button.

**Expected Result:** The Impressive radio button should be selected, and the Yes radio button should be deselected.

**Actual Result:** The Impressive radio button is selected, and the Yes radio button is deselected.

**Status:** Pass

---





