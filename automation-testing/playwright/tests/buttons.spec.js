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

