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


test('Verify empty form submission does not add a record', async ({page}) => {
    await page.goto('https://demoqa.com/webtables');

    // count existing data rows (excluding header)
    const initialRowCount = await page.locator('tbody tr').count();

    await page.getByRole('button', {name: 'Add'}).click();

    // submit empty form
    await page.getByRole('button', {name: 'Submit'}).click();

    // modal stays open
    await expect(page.getByRole('dialog')).toBeVisible();

    // no new data row is added
    await expect(page.locator('tbody tr')).toHaveCount(initialRowCount);

    // fields are required
    await expect(page.getByPlaceholder('First Name')).toHaveAttribute('required', '');
    await expect(page.getByPlaceholder('Last Name')).toHaveAttribute('required', '');
    await expect(page.getByPlaceholder('Age')).toHaveAttribute('required', '');
    await expect(page.getByPlaceholder('name@example.com')).toHaveAttribute('required', '');
    await expect(page.getByPlaceholder('Salary')).toHaveAttribute('required', '');
    await expect(page.getByPlaceholder('Department')).toHaveAttribute('required', '')

});


test('Verify name fields reject numeric characters', async ({page}) => {
    test.fail();
    await page.goto('https://demoqa.com/webtables');

    await page.getByRole('button', {name: 'Add'}).click();

    // fill in registration form with invalid names
    await page.getByPlaceholder('First Name').fill('12');
    await page.getByPlaceholder('Last Name').fill('3');
    await page.getByPlaceholder('name@example.com').fill('adam123@yahoo.com');
    await page.getByPlaceholder('Age').fill('25');
    await page.getByPlaceholder('Salary').fill('45000');
    await page.getByPlaceholder('Department').fill('Science');

    // submit form
    await page.getByRole('button', {name: 'Submit'}).click();

    // verify record was not added
    const invalidNameRow = page.locator('tbody tr').filter({hasText: 'adam123@yahoo.com'});
    await expect(invalidNameRow).toHaveCount(0);

});


test('Verify email fields rejects invalid email format', async ({page}) => {
    await page.goto('https://demoqa.com/webtables');

    await page.getByRole('button', {name: 'Add'}).click();
    
    const emailField = page.getByPlaceholder('name@example.com');

    // fill in registration form with an invalid email
    await page.getByPlaceholder('First Name').fill('Adam');
    await page.getByPlaceholder('Last Name').fill('Smith');
    await page.getByPlaceholder('name@example.com').fill('adam123');
    await page.getByPlaceholder('Age').fill('25');
    await page.getByPlaceholder('Salary').fill('45000');
    await page.getByPlaceholder('Department').fill('Science');

    // submit the form
    await page.getByRole('button', {name: 'Submit'}).click();

    // verify that the email field rejects the invalid format
    await expect.poll(() => emailField.evaluate(input => input.validity.patternMismatch)).toBe(true);

});


test('Verify searching by the first name', async ({page}) => {
    await page.goto('https://demoqa.com/webtables');

    // type first name
    await page.getByPlaceholder('Type to search').fill("Kierra");

    // verify the result
    await expect(page.locator('tbody tr')).toHaveCount(1);  
    const kierraRow = page.locator('tbody tr').filter({hasText: 'Kierra'});
    await expect(kierraRow).toBeVisible();

});


test('Verify search with no matching results', async ({page}) => {
    await page.goto('https://demoqa.com/webtables');

    // type non existent name 
    await page.getByPlaceholder('Type to search').fill("Adam");

    // verify no results are displayed
    await expect(page.locator('tbody tr')).toHaveCount(0);  

});


test('Verify clearing the search shows all names', async ({page}) => {
    await page.goto('https://demoqa.com/webtables');

    // count initial records
    const initialRowCount = await page.locator('tbody tr').count();

    // search a name
    await page.getByPlaceholder('Type to search').fill("Kierra");

    // verify filtered result
    await expect(page.locator('tbody tr')).toHaveCount(1);  
    await expect(page.locator('tbody tr').filter({hasText: 'Kierra'})).toBeVisible();

    // clear search
    await page.getByPlaceholder('Type to search').clear();
    
    // verify all records return
    await expect(page.locator('tbody tr')).toHaveCount(initialRowCount);

});


test('Verify users can delete all records', async ({page}) => {

    test.fail();   // known defect

    await page.goto('https://demoqa.com/webtables');

    const emails = ['cierra@example.com', 'alden@example.com','kierra@example.com'];

    for (const email of emails) {
        const row = page.locator('tbody tr').filter({hasText: email});

        // delete record
        await row.getByTitle('Delete').click();

        // verify record is deleted
        await expect(row).toHaveCount(0);
    }

    // verify no records remain
    await expect(page.locator('tbody tr')).toHaveCount(0);

});


test('Verify search is case-insensitive', async ({page}) => {
    await page.goto('https://demoqa.com/webtables');

    // search Alden using uppercase letters
    await page.getByPlaceholder('Type to search').fill('ALDEN');

    // locate Alden's row
    const aldenRow = page.locator('tbody tr').filter({hasText: 'Alden'});

    // verify search result
    await expect(page.locator('tbody tr')).toHaveCount(1);
    await expect(aldenRow).toBeVisible();

});


test("Verify editing an employee's first name", async ({page}) =>{
    await page.goto('https://demoqa.com/webtables');

    // locate Alden's row using email
    const aldenRow = page.locator('tbody tr').filter({hasText: 'alden@example.com'});

    // click edit 
    await aldenRow.getByTitle('Edit').click();

    // update first name
    await page.getByPlaceholder('First name').fill('Adam');

    // submit changes
    await page.getByRole('button', {name: 'Submit'}).click();
    
    // verify first name was updated
    await expect(aldenRow.locator('td').nth(0)).toHaveText('Adam');

});


test("Verify editing an employee's email", async ({page}) =>{
    await page.goto('https://demoqa.com/webtables');

    // locate Cierra's original row
    const cierraRow = page.locator('tbody tr').filter({hasText: 'cierra@example.com'});

    // click edit
    await cierraRow.getByTitle('Edit').click();

    // update email
    await page.getByPlaceholder('name@example.com').fill('adam123@example.com');
 
    // click submit
    await page.getByRole('button', {name: 'Submit'}).click();
    
    // locate updated row using new email
    const updatedRow = page.locator('tbody tr').filter({ hasText: 'adam123@example.com'});

    // verify updated email
    await expect(updatedRow.locator('td').nth(3)).toHaveText('adam123@example.com');

});


test("Verify form rejects duplicate email addresses", async ({page}) =>{
    
    test.fail(); // Known bug: duplicate emails are accepted.
    await page.goto('https://demoqa.com/webtables');

    // count existing data rows 
    const initialRowCount = await page.locator('tbody tr').count();

    // verify Cierra's email already exists
    await expect(page.locator('tbody tr').filter({hasText: 'cierra@example.com'})).toBeVisible();

    await page.getByRole('button', {name: 'Add'}).click();


    // fill in registration form with duplicate email
    await page.getByPlaceholder('First Name').fill('Adam');
    await page.getByPlaceholder('Last Name').fill('Smith');
    await page.getByPlaceholder('name@example.com').fill('cierra@example.com');
    await page.getByPlaceholder('Age').fill('25');
    await page.getByPlaceholder('Salary').fill('45000');
    await page.getByPlaceholder('Department').fill('Science');

    await page.getByRole('button', {name: 'Submit'}).click();

    // modal stays open
    await expect(page.getByRole('dialog')).toBeVisible();

    // no new data row is added
    await expect(page.locator('tbody tr')).toHaveCount(initialRowCount);

});


test('Verify cancelling form works', async ({page}) => {
    await page.goto('https://demoqa.com/webtables');

    const initialRowCount = await page.locator('tbody tr').count();

    await page.getByRole('button', {name: 'Add'}).click();

    // fill in registration form
    await page.getByPlaceholder('First Name').fill('Adam');
    await page.getByPlaceholder('Last Name').fill('Smith');
    await page.getByPlaceholder('name@example.com').fill('adam123@yahoo.com');
    await page.getByPlaceholder('Age').fill('25');
    await page.getByPlaceholder('Salary').fill('45000');
    await page.getByPlaceholder('Department').fill('Science');

    // close form without submitting
    await page.getByRole('button', {name: 'Close'}).click();

    // verify modal closes
    await expect(page.getByRole('dialog')).toBeHidden();
    // verify no new row is added
    await expect(page.locator('tbody tr')).toHaveCount(initialRowCount);

});


test('Verify searching by age', async ({page}) => {
    await page.goto('https://demoqa.com/webtables');

    // type age
    await page.getByPlaceholder('Type to search').fill('45');

    // verify the result
    await expect(page.locator('tbody tr')).toHaveCount(1);
    const aldenRow = page.locator('tbody tr').filter({hasText: 'Alden'});
    await expect(aldenRow).toBeVisible();

});


test('Verify editing a record preserves unchanged fields', async ({page}) => {
    await page.goto('https://demoqa.com/webtables');
    
    // count initial records
    const initialRowCount = await page.locator('tbody tr').count();

    // locate Alden's row using email
    const aldenRow = page.locator('tbody tr').filter({hasText: 'alden@example.com'});

    // click edit
    await aldenRow.getByTitle('Edit').click();

    // update first name only
    await page.getByPlaceholder('First Name').fill('Adam');

    await page.getByRole('button', {name: 'Submit'}).click();

    // verify updated first name
    await expect(aldenRow.locator('td').nth(0)).toHaveText('Adam');

    // verify other fields are unchanged
    await expect(aldenRow.locator('td').nth(1)).toHaveText('Cantrell');
    await expect(aldenRow.locator('td').nth(2)).toHaveText('45');
    await expect(aldenRow.locator('td').nth(3)).toHaveText('alden@example.com');
    await expect(aldenRow.locator('td').nth(4)).toHaveText('12000');
    await expect(aldenRow.locator('td').nth(5)).toHaveText('Compliance');

    // verify no records were added or removed
    await expect(page.locator('tbody tr')).toHaveCount(initialRowCount);

});

// temporarily skipped due to inconsistent DemoQA search behavior after editing a record
test.skip('Verify editing a record while search is active', async ({page}) => {
    await page.goto('https://demoqa.com/webtables');

    // search for Kierra
    await page.getByPlaceholder('Type to search').fill('Kierra');

    const kierraRow = page.locator('tbody tr').filter({hasText: 'Kierra'});
    
    // verify Kierra's email 
    await expect(page.locator('tbody tr')).toHaveCount(1);
    await expect(kierraRow).toBeVisible();
    await expect(kierraRow.locator('td').nth(3)).toHaveText('kierra@example.com');

    // edit Kierra's email
    await kierraRow.getByTitle('Edit').click();

    await page.getByPlaceholder('name@example.com').fill('new@example.com');

    await page.getByRole('button', {name: 'Submit'}).click();

    // verify updated email
    await expect(kierraRow.locator('td').nth(3)).toHaveText('new@example.com');


    // clear search
    await page.getByPlaceholder('Type to search').fill('');

    // verify search field is empty
    await expect(page.getByPlaceholder('Type to search')).toHaveValue('');

    // verify updated record still exists
    const updatedRow = page.locator('tbody tr').filter({hasText: 'new@example.com'});

    await expect(updatedRow).toBeVisible();

    await expect(updatedRow.locator('td').nth(0)).toHaveText('Kierra');

    // verify old email no longer exists
    await expect(page.locator('tbody tr').filter({hasText: 'kierra@example.com'})).toHaveCount(0);
    
});


test('Verify newly added records persist after page reload', async ({page}) => {

    test.fail(); // known limitation: records disappear after reload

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

    // verify record was initially added
    const adamRow = page.locator('tbody tr').filter({hasText: 'adam123@yahoo.com'});
    await expect(adamRow).toBeVisible();

    // reload page
    await page.reload();
    
    // verify record still exists
    const reloadedAdamRow = page.locator('tbody tr').filter({hasText: 'adam123@yahoo.com'});
    await expect(reloadedAdamRow).toBeVisible();

});


test('Verify cancelling an edit preserves original data', async ({page}) => {
    await page.goto('https://demoqa.com/webtables');
    
    const kierraRow = page.locator('tbody tr').filter({hasText: 'kierra@example.com'});

    // change first name to Adam
    await kierraRow.getByTitle('Edit').click();
    await page.getByPlaceholder('First Name').fill('Adam');

    // close without submitting
    await page.getByRole('button', {name: 'Close'}).click();

    // verify original name remains unchanged
    await expect(kierraRow.locator('td').nth(0)).toHaveText('Kierra');

    // verify the remaining fields are unchanged
    await expect(kierraRow.locator('td').nth(1)).toHaveText('Gentry');
    await expect(kierraRow.locator('td').nth(2)).toHaveText('29');
    await expect(kierraRow.locator('td').nth(3)).toHaveText('kierra@example.com');
    await expect(kierraRow.locator('td').nth(4)).toHaveText('2000');
    await expect(kierraRow.locator('td').nth(5)).toHaveText('Legal');


});


