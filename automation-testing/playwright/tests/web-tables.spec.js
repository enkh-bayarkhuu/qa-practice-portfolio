import { test, expect } from '@playwright/test';

test('Verify Web Tables record submission', async ({page}) => {
    await page.goto('https://demoqa.com/webtables');
    
    await page.getByRole('button', {name: 'Add'}).click();

    // fill in registration form
    await page.getByPlaceholder('First Name').fill('Adam');
    await page.getByPlaceholder('Last Name').fill('Smith');
    await page.getByPlaceholder('name@example.com').fill('adam123@yahoo.com');
    await page.getByPlaceholder('Age').fill('25');
    await page.getByPlaceholder('Salary').fill('45000');
    await page.getByPlaceholder('Department').fill('Science');

    // submit form
    await page.getByRole('button', {name: 'Submit'}).click();

    // locate Adam's row
    const adamRow = page.locator('tr').filter({hasText:'adam123@yahoo.com'});    
    
    // verify submitted information
    await expect(adamRow).toContainText('adam123@yahoo.com');
    await expect(adamRow).toContainText('25');
    await expect(adamRow).toContainText('45000');
    await expect(adamRow).toContainText('Science');

});