import { test, expect } from '@playwright/test';

test('Verify selecting Yes radio button', async ({page}) => {
    await page.goto('https://demoqa.com/radio-button');

    await page.getByRole('radio', {name: 'Yes'}).check();

    await expect(page.getByRole('radio', {name: 'Yes'})).toBeChecked();

});


test('Verify selecting Impressive deselects Yes', async ({page}) => {
    await page.goto('https://demoqa.com/radio-button');

    await page.getByRole('radio', {name: 'Yes'}).check();
    await page.getByRole('radio', {name: 'Impressive'}).check();

    await expect(page.getByRole('radio', {name: 'Impressive'})).toBeChecked();
    await expect(page.getByRole('radio', {name: 'Yes'})).not.toBeChecked();

});


test('Verify No radio button is disabled', async ({page}) => {
    await page.goto('https://demoqa.com/radio-button');
    
    await expect(page.getByRole('radio', {name: 'No'})).toBeDisabled();
});


test('Verify No radio button is selectable', async ({page}) => {
    test.fail(); // expected failure: No is disabled on DemoQA

    await page.goto('https://demoqa.com/radio-button');

    const noRadio = page.getByRole('radio', {name: 'No'});

    await expect(noRadio).toBeEnabled();
    await noRadio.check();
    await expect(noRadio).toBeChecked();
});


test ('Verify switching between radio buttons multiple times', async ({page}) => {
    await page.goto('https://demoqa.com/radio-button');

    // select Yes, Impressive, Yes and Impressive again
    await page.getByRole('radio', {name: 'Yes'}).check();
    await page.getByRole('radio', {name: 'Impressive'}).check();
    await page.getByRole('radio', {name: 'Yes'}).check();
    await page.getByRole('radio', {name: 'Impressive'}).check();

    // verify only the most recent radio button is checked
    await expect(page.getByRole('radio', {name: 'Impressive'})).toBeChecked();
    await expect(page.getByRole('radio', {name: 'Yes'})).not.toBeChecked();
    await expect(page.getByRole('radio', {name: 'No'})).not.toBeChecked();


});


test ('Verify selection result updates correctly', async ({page}) => {
    await page.goto('https://demoqa.com/radio-button'); 

    // select Yes
    await page.getByRole('radio', {name: 'Yes'}).check();

    // verify Yes result
    await expect(page.getByText('You have selected Yes')).toBeVisible();

    // select Impressive
    await page.getByRole('radio', {name: 'Impressive'}).check();

    // verify result updates
    await expect(page.getByText('You have selected Impressive')).toBeVisible();
    await expect(page.getByText('You have selected Yes')).not.toBeVisible();

    // verify radio button states
    await expect(page.getByRole('radio', {name: 'Impressive'})).toBeChecked();
    await expect(page.getByRole('radio', {name: 'Yes'})).not.toBeChecked();


});