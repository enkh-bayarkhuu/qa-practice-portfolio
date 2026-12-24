# Check Box – Automation Test Cases

**Application:** [DemoQA Check Box](https://demoqa.com/checkbox)  
**Automation Tool:** Playwright   
**Automation Code:** [check-box.spec.js](../playwright/tests/check-box.spec.js)

## Test Cases

### AUTO-TC-001: Verify Home checkbox selects all child checkboxes

**Objective:** Verify that selecting the Home folder automatically selects all child folders.

**Test Data:** Select the Home folder

**Expected Result:** The Home folder and all its child folders should be checked.

**Actual Result:** The Home folder and all its child folders are checked.

**Status:** Pass

---

### AUTO-TC-002: Verify Home checkbox deselects all children checkboxes

**Objective:** Verify that deselecting the Home folder automatically deselects all child folders.

**Test Data:** Select and then deselect the Home folder.

**Expected Result:** The Home folder and all its child folders should be unchecked.

**Actual Result:** The Home folder and all its child folders are unchecked.

**Status:** Pass

---

### AUTO-TC-003: Verify Desktop selection only

**Objective:** Verify that selecting a child folder partially selects its parent without affecting sibling folders.

**Test Data:** Select the Desktop folder

**Expected Result:** The Desktop folder should be checked, the Home folder should be partially checked, and the other child folders should remain unchecked.

**Actual Result:** The Desktop folder is checked, the Home folder is partially checked, and the other child folders remain unchecked.

---

### AUTO-TC-004: Verify clicking Home checkbox twice returns it to unchecked state

**Objective:** Verify that clicking the Home checkbox twice returns it to its unchecked state.

**Test Data:**
- Select the Home folder
- Deselect the Home folder

**Expected Result:** The Home checkbox should be unchecked after the second click.

**Actual Result:** The Home checkbox is unchecked after the second click.

**Status:** Pass 

---

### AUTO-TC-005: Verify deselecting one child does not affect other children

**Objective:** Verify that deselecting one child folder does not affect the selection state of other child folders.

**Test Data:**
- Select the Home folder
- Deselect the Desktop folder

**Expected Result:** The Desktop folder should be unchecked, the Home folder should be partially checked, and the other child folders should remain checked.

**Actual Result:** The Desktop folder is unchecked, the Home folder is partially checked, and the other child folders remain checked.

**Status:** Pass 

---

### AUTO-TC-006: Verify rapid clicks toggle checkbox state correctly

**Objective:** Verify that rapidly clicking the Home checkbox multiple times correctly updates its selection state.

**Test Data:**
- Select the Home folder
- Deselect the Home folder
- Select the Home folder
- Deselect the Home folder
- Select the Home folder

**Expected Result:** The Home folder should be checked after the final click.

**Actual Result:** The Home folder is checked after the final click.

**Status:** Pass 

---

### AUTO-TC-007: Verify selecting Documents folder only affects its children and Home

**Objective:** Verify that selecting the Documents folder selects its child folders and partially updates its parent without affecting unrelated sibling folders.

**Test Data:**
- Select the Documents folder

**Expected Result:** The Documents folder and its child folders should be checked, the Home folder should be partially checked, and unrelated sibling folders should remain unchecked.

**Actual Result:** The Documents folder and its child folders are checked, the Home folder is partially checked, and unrelated sibling folders remain unchecked.

**Status:** Pass 

---
### AUTO-TC-008: Verify selecting all children individually checks the Home folder

**Objective:** Verify that selecting all child folders individually automatically checks the Home folder.

**Test Data:**
- Select the Desktop folder
- Select the Documents folder
- Select the Downloads folder
  
**Expected Result:** All child folders and the Home folder should be fully checked.

**Actual Result:** All child folders and the Home folder are fully checked.

**Status:** Pass 

---
### AUTO-TC-009: Verify selecting Home after partial selection checks all children

**Objective:** Verify that selecting the Home folder after partial selection automatically checks all its child folders.

**Test Data:**
- Select the Desktop folder
- Verify that the Home folder is partially checked
- Select the Home folder

**Expected Result:** The Home folder and all its child folders should be fully checked.

**Actual Result:** The Home folder and all its child folders are fully checked.

**Status:** Pass 

---



