# Radio Button – Automation Test Cases

**Application:** [DemoQA Radio Button](https://demoqa.com/radio-button)  
**Automation Tool:** Playwright   
**Automation Code:** [radio-button.spec.js](../tests/radio-button.spec.js)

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
- Select the Yes radio button.
- Select the Impressive radio button.

**Expected Result:** The Impressive radio button should be selected, and the Yes radio button should be deselected.

**Actual Result:** The Impressive radio button is selected, and the Yes radio button is deselected.

**Status:** Pass

---

### AUTO-TC-003: Verify No radio button is disabled

**Objective:** Verify that the No radio button is disabled and cannot be selected.

**Test Data:** Check whether the No radio button is disabled.

**Expected Result:** The No radio button should be disabled and unavailable for selection.

**Actual Result:** The No radio button is disabled and unavailable for selection.

**Status:** Pass

---

### AUTO-TC-004: Verify switching between radio buttons multiple times

**Objective:** Verify that selecting different radio buttons updates the selection correctly, leaving only the most recently selected option selected.

**Test Data:** 
- Select the Yes radio button.
- Select the Impressive radio button.
- Select the Yes radio button.
- Select the Impressive radio button.

**Expected Result:** The Impressive radio button should be selected, and the Yes radio button should be deselected. The No radio button should remain disabled.

**Actual Result:** The Impressive radio button is selected, the Yes radio button is deselected, and the No radio button remains disabled.

**Status:** Pass

---

### AUTO-TC-005: Verify selection result updates correctly

**Objective:** Verify that the displayed selection result updates when a different radio button is selected.

**Test Data:** 
- Select the Yes radio button.
- Select the Impressive radio button.

**Expected Result:** The Impressive radio button should be selected, and the message `You have selected Impressive` should be visible. The Yes radio button should be deselected, and the message `You have selected Yes` should no longer be visible.

**Actual Result:** The Impressive radio button is selected, and the message `You have selected Impressive` is visible. The Yes radio button is deselected, and the message `You have selected Yes` is no longer visible.

**Status:** Pass

---

### AUTO-TC-006: Verify ArrowRight moves selection to Impressive

**Objective:** Verify that the ArrowRight key moves the radio button selection to the next available option.

**Test Data:** 
- Select the Yes radio button.
- Press the ArrowRight key to move the selection to the Impressive radio button.

**Expected Result:** The Impressive radio button should be selected, and the Yes radio button should be deselected.

**Actual Result:** The Impressive radio button is selected, and the Yes radio button is deselected.

**Status:** Pass

---

### AUTO-TC-007: Verify selecting Impressive initially

**Objective:** Verify that selecting the Impressive radio button displays the correct confirmation message.

**Test Data:** Select the Impressive radio button.

**Expected Result:** The Impressive radio button should be selected, and the message `You have selected Impressive` should be visible.

**Actual Result:** The Impressive radio button is selected, and the message `You have selected Impressive` is visible.

**Status:** Pass
---

### AUTO-TC-008: Verify no radio button is selected initially

**Objective:** Verify that no radio button is selected and no confirmation message is displayed when the page first loads.

**Test Data:** Open the Radio Button web page.

**Expected Result:** No radio button should be selected, and all confirmation messages should be hidden.

**Actual Result:** No radio button is selected, and all confirmation messages are hidden.

**Status:** Pass

---

### AUTO-TC-009: Verify ArrowLeft moves selection to Yes

**Objective:** Verify that the ArrowLeft key moves the radio button selection to the previous available option.

**Test Data:** 
- Select the Impressive radio button.
- Press the ArrowLeft key to move the selection to the Yes radio button.

**Expected Result:** The Yes radio button should be selected, and the Impressive radio button should be deselected.

**Actual Result:** The Yes radio button is selected, and the Impressive radio button is deselected.

**Status:** Pass

---

### AUTO-TC-010: Verify result updates after multiple selections

**Objective:** Verify that the displayed selection result updates correctly when switching between radio buttons multiple times.

**Test Data:** 
- Select the Yes radio button.
- Select the Impressive radio button.
- Select the Yes radio button.

**Expected Result:** The Yes radio button should be selected, and the displayed result should show You have selected Yes.

**Actual Result:** The Yes radio button is selected, and the displayed result shows You have selected Yes.

**Status:** Pass

---

### AUTO-TC-011: Click Yes via label click

**Objective:** Verify that the Yes radio button can be selected using its associated label.

**Test Data:** Select the Yes radio button using its label.

**Expected Result:** The Yes radio button should be selected, and the message `You have selected Yes` should be visible.

**Actual Result:** The Yes radio button is selected, and the message `You have selected Yes` is visible.

**Status:** Pass

---

### AUTO-TC-012: Space key selects a focused radio

**Objective:** Verify that pressing the Space key selects a focused radio button.

**Test Data:** 
- Focus on the Impressive radio button.
- Press the Space key.

**Expected Result:** The Impressive radio button should be selected, and the message `You have selected Impressive` should be visible.

**Actual Result:** The Impressive radio button is selected, and the message `You have selected Impressive` is visible.

**Status:** Pass

---

