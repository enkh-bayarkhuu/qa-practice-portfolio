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


test('Verify ArrowRight moves selection to Impressive', async ({page}) => {
    await page.goto('https://demoqa.com/radio-button');

    const yesRadio = page.getByRole('radio', {name: 'Yes'});
    const impressiveRadio = page.getByRole('radio', {name: 'Impressive'});

    // select yes first
    await yesRadio.check();
    // focus yes
    await yesRadio.focus();

    // press ArrowRight
    await page.keyboard.press('ArrowRight');

    // verify impressive is selected
    await expect(impressiveRadio).toBeChecked();

    // verify yes is no longer selected
    await expect(yesRadio).not.toBeChecked();
});


test('Verify selecting Impressive initially', async ({page}) => {
    await page.goto('https://demoqa.com/radio-button'); 

    const impressiveRadio = page.getByRole('radio', {name: 'Impressive'});

    // select impressive
    await impressiveRadio.check();

    // verify impressive selection
    await expect(impressiveRadio).toBeChecked();
    await expect(page.getByText('You have selected Impressive')).toBeVisible();


});


test ('Verify no radio button is selected initially', async ({page}) => {
    await page.goto('https://demoqa.com/radio-button'); 

    // verify no selection is made initially
    await expect(page.getByRole('radio', {name: 'Yes'})).not.toBeChecked();
    await expect(page.getByRole('radio', {name: 'Impressive'})).not.toBeChecked();
    await expect(page.getByRole('radio', {name: 'No'})).not.toBeChecked(); 

    // verify no text appears
    await expect(page.getByText('You have selected Yes')).not.toBeVisible();
    
    await expect(page.getByText('You have selected Impressive')).not.toBeVisible();
});


test ('Verify ArrowLeft moves selection to Yes', async ({page}) => {
    await page.goto('https://demoqa.com/radio-button'); 

    const yesRadio = page.getByRole('radio', {name: 'Yes'});
    const impressiveRadio = page.getByRole('radio', {name: 'Impressive'});

    // select impressive and focus on impressive
    await impressiveRadio.check();
    await impressiveRadio.focus();

    // press on left arrow
    await page.keyboard.press('ArrowLeft');

    // verify yes is selected, other buttons are not
    await expect(yesRadio).toBeChecked();
    await expect(impressiveRadio).not.toBeChecked();
    await expect(page.getByRole('radio', {name: 'No'})).not.toBeChecked();

});


test('Verify result updates after multiple selections', async ({page}) => {
    await page.goto('https://demoqa.com/radio-button'); 

    // select yes and verify the selection
    await page.getByRole('radio', {name: 'Yes'}).check();
    await expect(page.locator('.text-success')).toHaveText('Yes');

    // select impressive and verify the selection
    await page.getByRole('radio', {name: 'Impressive'}).check();
    await expect(page.locator('.text-success')).toHaveText('Impressive');

    // select yes and verify the selection
    await page.getByRole('radio', {name: 'Yes'}).check();
    await expect(page.locator('.text-success')).toHaveText('Yes');

});



test('Click Yes via label click', async ({page}) => {
    await page.goto('https://demoqa.com/radio-button'); 

    // select yes via label click
    await page.getByLabel('Yes').check();

    //verify yes is selected
    await expect(page.getByLabel('Yes')).toBeChecked();
    await expect(page.locator('.text-success')).toHaveText('Yes');
});


test('Space key selects a focused radio', async ({page}) => {
   await page.goto('https://demoqa.com/radio-button'); 
   
   const impressiveRadio = page.getByRole('radio', {name: 'Impressive'});

   // focus on impressive radio button
   await impressiveRadio.focus();

   // press on space
   await page.keyboard.press('Space');
   
   // verify impressive is selected
   await expect(impressiveRadio).toBeChecked();
   await expect(page.locator('.text-success')).toHaveText('Impressive');
 
});

