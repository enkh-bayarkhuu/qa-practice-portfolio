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



