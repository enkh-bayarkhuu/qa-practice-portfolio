import { test, expect } from '@playwright/test';

test('Verify double-click displays the correct confirmation message', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // double-click on the Double Click Me button
    await page.getByRole('button', {name: 'Double Click Me'}).dblclick();

    // verify the correct confirmation message appears
    await expect(page.getByText('You have done a double click')).toBeVisible();

    // verify that other  confirmation messages do not appear
    await expect(page.getByText('You have done a right click')).not.toBeVisible();
    await expect(page.getByText('You have done a dynamic click')).not.toBeVisible();

});


test('Verify click displays the correct confirmation message', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // click on the Click Me button
    await page.getByRole('button', { name: 'Click Me', exact: true }).click();

    // verify the correct confirmation message appears
    await expect(page.getByText('You have done a dynamic click')).toBeVisible();

    // verify that other confirmation messages do not appear
    await expect(page.getByText('You have done a right click')).not.toBeVisible();
    await expect(page.getByText('You have done a double click')).not.toBeVisible();

});


test('Verify right click displays the correct confirmation message', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // right click on the Right Click Me button
    await page.getByRole('button', { name: 'Right Click Me', exact: true }).click({button: 'right'});

    // verify the correct confirmation message appears
    await expect(page.getByText('You have done a right click')).toBeVisible();

    // verify that other confirmation messages do not appear
    await expect(page.getByText('You have done a dynamic click')).not.toBeVisible();
    await expect(page.getByText('You have done a double click')).not.toBeVisible();

});


test('Verify right-clicking Click Me does not trigger a confirmation message', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // perform a right click on the Click Me button
    await page.getByRole('button', {name: 'Click Me', exact: true}).click({button: 'right'});

    // verify no click confirmation messages appear
    await expect(page.getByText('You have done a right click')).not.toBeVisible();
    await expect(page.getByText('You have done a double click')).not.toBeVisible();
    await expect(page.getByText('You have done a dynamic click')).not.toBeVisible();

});


test('Verify double-clicking Right Click Me does not trigger a confirmation message', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // perform a double click on the Right Click Me button
    await page.getByRole('button', {name: 'Right Click Me', exact: true}).dblclick();

    // verify no click confirmation messages appear
    await expect(page.getByText('You have done a right click')).not.toBeVisible();
    await expect(page.getByText('You have done a double click')).not.toBeVisible();
    await expect(page.getByText('You have done a dynamic click')).not.toBeVisible();

});


test('Verify left-clicking Right Click Me does not trigger a confirmation message', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // perform a regular left-click on the Right Click Me button
    await page.getByRole('button', {name: 'Right Click Me', exact: true}).click();

    // verify no click confirmation messages appear
    await expect(page.getByText('You have done a right click')).not.toBeVisible();
    await expect(page.getByText('You have done a double click')).not.toBeVisible();
    await expect(page.getByText('You have done a dynamic click')).not.toBeVisible();

});



test('Verify left-clicking Double Click Me does not trigger a confirmation message', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // perform a left click on the Double Click Me button
    await page.getByRole('button', {name: 'Double Click Me', exact: true}).click();

    // verify no click confirmation messages appear
    await expect(page.getByText('You have done a right click')).not.toBeVisible();
    await expect(page.getByText('You have done a double click')).not.toBeVisible();
    await expect(page.getByText('You have done a dynamic click')).not.toBeVisible();

});


test('Verify right-clicking Double Click Me does not trigger a confirmation message', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // perform a right click on the Double Click Me button
    await page.getByRole('button', {name: 'Double Click Me', exact: true}).click({button: 'right'});

    // verify no click confirmation messages appear
    await expect(page.getByText('You have done a right click')).not.toBeVisible();
    await expect(page.getByText('You have done a double click')).not.toBeVisible();
    await expect(page.getByText('You have done a dynamic click')).not.toBeVisible();

});


test('Verify confirmation messages are not displayed before any interaction', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // verify no click confirmation messages appear in the beginning
    await expect(page.getByText('You have done a right click')).not.toBeVisible();
    await expect(page.getByText('You have done a double click')).not.toBeVisible();
    await expect(page.getByText('You have done a dynamic click')).not.toBeVisible();

});


test('Verify all three confirmation messages visible at once', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // click on the Click Me button
    await page.getByRole('button', { name: 'Click Me', exact: true }).click();
    // verify the correct confirmation message appears
    await expect(page.getByText('You have done a dynamic click')).toBeVisible();

    // double-click on the Double Click Me button
    await page.getByRole('button', {name: 'Double Click Me'}).dblclick();
    // verify the correct confirmation message appears
    await expect(page.getByText('You have done a double click')).toBeVisible();

    // right click on the Right Click Me button
    await page.getByRole('button', { name: 'Right Click Me', exact: true }).click({button: 'right'});
    // verify the correct confirmation message appears
    await expect(page.getByText('You have done a right click')).toBeVisible();

    // verify all confirmation messages appear simultaneously
    await expect(page.getByText('You have done a right click')).toBeVisible();
    await expect(page.getByText('You have done a double click')).toBeVisible();
    await expect(page.getByText('You have done a dynamic click')).toBeVisible();

});


test('Verify confirmation message using their element IDs', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // click on the Click Me button
    await page.getByRole('button', { name: 'Click Me', exact: true }).click();
    // verify the correct confirmation message appears
    await expect(page.locator('#dynamicClickMessage')).toBeVisible();
    await expect(page.locator('#dynamicClickMessage')).toHaveText('You have done a dynamic click');

    // double click on the Double Click Me button
    await page.getByRole('button', { name: 'Double Click Me', exact: true }).dblclick();
    // verify the correct confirmation message appears
    await expect(page.locator('#doubleClickMessage')).toBeVisible();
    await expect(page.locator('#doubleClickMessage')).toHaveText('You have done a double click');

    // click on the Right Click Me button
    await page.getByRole('button', { name: 'Right Click Me', exact: true }).click({button: 'right'});
    // verify the correct confirmation message appears
    await expect(page.locator('#rightClickMessage')).toBeVisible();
    await expect(page.locator('#rightClickMessage')).toHaveText('You have done a right click');

});


test('Verify button activation using keyboard navigation', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // focus on the Click Me button and activate using Enter
    await page.getByRole('button', { name: 'Click Me', exact: true }).focus();
    await page.keyboard.press('Enter');

    // verify the correct confirmation message appears
    await expect(page.locator('#dynamicClickMessage')).toBeVisible();
    await expect(page.locator('#dynamicClickMessage')).toHaveText('You have done a dynamic click');

});


test('Verify mouse interactions with Shift modifier', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // perform a regular click while holding Shift
    await page.getByRole('button', { name: 'Click Me', exact: true }).click({modifier: ['Shift']});

    // verify the correct confirmation message appears
    await expect(page.locator('#dynamicClickMessage')).toBeVisible();
    await expect(page.locator('#dynamicClickMessage')).toHaveText('You have done a dynamic click');

    // perform a double click while holding Shift
    await page.getByRole('button', { name: 'Double Click Me', exact: true }).click({clickCount: 2, modifier: ['Shift']});

    // verify the correct confirmation message appears
    await expect(page.locator('#doubleClickMessage')).toBeVisible();
    await expect(page.locator('#doubleClickMessage')).toHaveText('You have done a double click');

    // perform a right click while holding Shift
    await page.getByRole('button', { name: 'Right Click Me', exact: true }).click({button: 'right', modifier: ['Shift']});

    // verify the correct confirmation message appears
    await expect(page.locator('#rightClickMessage')).toBeVisible();
    await expect(page.locator('#rightClickMessage')).toHaveText('You have done a right click');

});


test('Verify repeated clicks do not duplicate confirmation messages', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    const singleClick = page.getByRole('button', {name: 'Click Me', exact: true });

    // click on the Click Me button multiple times
    await singleClick.click();
    await singleClick.click();
    await singleClick.click();

    // verify no duplicate confirmation messages
    await expect(page.locator('#dynamicClickMessage')).toHaveCount(1);
    
    // verify the confirmation message is visible and correct
    await expect(page.locator('#dynamicClickMessage')).toBeVisible();
    await expect(page.locator('#dynamicClickMessage')).toHaveText('You have done a dynamic click');

    const doubleClick = page.getByRole('button', {name: 'Double Click Me', exact: true });

    // click on the Double Click Me button multiple times
    await doubleClick.dblclick();
    await doubleClick.dblclick();
    await doubleClick.dblclick();

    // verify no duplicate confirmation message
    await expect(page.locator('#doubleClickMessage')).toHaveCount(1);

    // verify the confirmation message is visible and correct
    await expect(page.locator('#doubleClickMessage')).toBeVisible();
    await expect(page.locator('#doubleClickMessage')).toHaveText('You have done a double click');

    const rightClick = page.getByRole('button', {name: 'Right Click Me', exact: true });

    // click on the Right Click Me button multiple times
    await rightClick.click({button: 'right'});

    // verify the confirmation message is visible and correct
    await rightClick.click({button: 'right'});
    await rightClick.click({button: 'right'});

    // verify no duplicate confirmation message
    await expect(page.locator('#rightClickMessage')).toHaveCount(1);

    // verify the confirmation message is visible and correct
    await expect(page.locator('#rightClickMessage')).toBeVisible();
    await expect(page.locator('#rightClickMessage')).toHaveText('You have done a right click');

});


test('Verify button activation using Space key', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    const singleClick = page.getByRole('button', {name: 'Click Me', exact: true });

    await singleClick.focus();

    await page.keyboard.press('Space');
    
    // verify the confirmation message is visible and correct
    await expect(page.locator('#dynamicClickMessage')).toBeVisible();
    await expect(page.locator('#dynamicClickMessage')).toHaveText('You have done a dynamic click');

});


test('Verify confirmation messages reset after page reload', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');

    // trigger all three confirmation messages
    await page.getByRole('button', {name: 'Click Me', exact: true }).click();
    await page.getByRole('button', {name: 'Double Click Me', exact: true }).dblclick();
    await page.getByRole('button', {name: 'Right Click Me', exact: true }).click({button: 'right'});

    // verify all confirmation messages appear 
    await expect(page.getByText('You have done a right click')).toBeVisible();
    await expect(page.getByText('You have done a double click')).toBeVisible();
    await expect(page.getByText('You have done a dynamic click')).toBeVisible();

    // reload the page
    await page.reload();

    // verify no confirmation messages appear
    await expect(page.getByText('You have done a right click')).not.toBeVisible();
    await expect(page.getByText('You have done a double click')).not.toBeVisible();
    await expect(page.getByText('You have done a dynamic click')).not.toBeVisible();

});

