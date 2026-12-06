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