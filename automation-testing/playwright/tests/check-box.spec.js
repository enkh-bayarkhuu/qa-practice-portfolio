import { test, expect } from '@playwright/test';

test('Verify Home checkbox selects all child checkboxes', async ({page}) => {
    await page.goto('https://demoqa.com/checkbox');

    // expand checkbox tree
    await page.locator('.rc-tree-switcher').first().click();

    // expand documents folder
    const documentsNode = page.locator('.rc-tree-treenode').filter({ hasText: 'Documents' });
    await documentsNode.locator('.rc-tree-switcher').click();

    // select Home
    await page.getByRole('checkbox', {name: 'Home'}).click();

    // verify Home and child checkboxes
    await expect(page.getByRole('checkbox', { name: 'Home' })).toBeChecked();  
    await expect(page.getByRole('checkbox', {name: 'Desktop'})).toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'Documents'})).toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'WorkSpace'})).toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'Office'})).toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'Downloads'})).toBeChecked();

});


test ('Verify Home checkbox deselects all children checkboxes', async ({page}) => {
    await page.goto('https://demoqa.com/checkbox');

    // expand home folder
    await page.locator('.rc-tree-switcher').first().click();

    // expand documents folder
    const documentsNode = page.locator('.rc-tree-treenode').filter({ hasText: 'Documents' });
    await documentsNode.locator('.rc-tree-switcher').click();

    // select and then deselect Home
    await page.getByRole('checkbox', {name: 'Home'}).check();
    await page.getByRole('checkbox', {name: 'Home'}).uncheck();

    // verify all checkboxes are unchecked
    await expect(page.getByRole('checkbox', { name: 'Home' })).not.toBeChecked();  
    await expect(page.getByRole('checkbox', {name: 'Desktop'})).not.toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'Documents'})).not.toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'WorkSpace'})).not.toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'Office'})).not.toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'Downloads'})).not.toBeChecked();
})

test ('Verify Desktop selection only', async ({page}) =>{
    await page.goto('https://demoqa.com/checkbox');

    // expand home folder
    await page.locator('.rc-tree-switcher').first().click();

    // select desktop
    await page.getByRole('checkbox', {name: 'Desktop'}).check();

    // verify desktop is checked
    await expect(page.getByRole('checkbox', {name: 'Desktop'})).toBeChecked();

    // verify home is partially selected
    await expect(page.getByRole('checkbox', { name: 'Home' })).toBeChecked({ indeterminate: true });
    
    // verify other children remain unchecked
    await expect(page.getByRole('checkbox', {name: 'Documents'})).not.toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'Downloads'})).not.toBeChecked();
});

test('Verify clicking Home checkbox twice returns it to unchecked state', async ({page})=>{
    await page.goto('https://demoqa.com/checkbox');

    // Click Home checkbox
    const homeCheckbox =  page.getByRole('checkbox', {name: 'Home'});

    await homeCheckbox.click();

    // Click Home checkbox again
    await homeCheckbox.click();

    await expect(homeCheckbox).not.toBeChecked();

});

test('Verify deselecting one child does not affect other children', async ({page}) => {
    await page.goto('https://demoqa.com/checkbox');

    // expand home folder
    await page.locator('.rc-tree-switcher').first().click();

    // select Home and all its children
    await page.getByRole('checkbox', {name : 'Home'}).check();

    // deselect Desktop
    await page.getByRole('checkbox', {name : 'Desktop'}).click();
   
    // verify Desktop is unchecked
    await expect(page.getByRole('checkbox', {name : 'Desktop'})).not.toBeChecked();

    // verify other children remain checked
    await expect(page.getByRole('checkbox', {name : 'Documents'})).toBeChecked();
    await expect(page.getByRole('checkbox', {name : 'Downloads'})).toBeChecked();

    // verify Home is partially selected
    await expect(page.getByRole('checkbox', { name: 'Home' })).toBeChecked({ indeterminate: true });

});

test('Verify rapid clicks toggle checkbox state correctly', async ({ page }) => {
    await page.goto('https://demoqa.com/checkbox'); 

    const homeCheckbox = page.getByRole('checkbox', {name: 'Home' });

    // rapidly click Home 5 times

    // click 1: Select Home
    await homeCheckbox.click();
    await expect(homeCheckbox).toBeChecked();

    // click 2: Deselect Home
    await homeCheckbox.click();
    await expect(homeCheckbox).not.toBeChecked();

    // click 3: Select Home
    await homeCheckbox.click();
    await expect(homeCheckbox).toBeChecked();

    // click 4: Deselect Home
    await homeCheckbox.click();
    await expect(homeCheckbox).not.toBeChecked();

    // click 5: Select Home
    await homeCheckbox.click();
    await expect(homeCheckbox).toBeChecked();


});


test('Verify selecting Documents folder only affects its children and Home', async ({page}) =>{
    await page.goto('https://demoqa.com/checkbox'); 

    // expand home folder
    await page.locator('.rc-tree-switcher').first().click(); 

    // expand documents folder
    const documentsNode = page.locator('.rc-tree-treenode').filter({ hasText: 'Documents' });
    await documentsNode.locator('.rc-tree-switcher').click();

    // select documents
    await page.getByRole('checkbox', {name: 'Documents'}).check();
    
    // verify documents and its children are checked
    await expect(page.getByRole('checkbox', {name : 'Documents'})).toBeChecked(); 
    await expect(page.getByRole('checkbox', {name : 'WorkSpace'})).toBeChecked(); 
    await expect(page.getByRole('checkbox', {name : 'Office'})).toBeChecked();

    // verify home is partially selected
    await expect(page.getByRole('checkbox', { name: 'Home' })).toBeChecked({ indeterminate: true });

    // verify unrelated children remain unchecked
    await expect(page.getByRole('checkbox', {name : 'Desktop'})).not.toBeChecked(); 
    await expect(page.getByRole('checkbox', {name : 'Downloads'})).not.toBeChecked(); 

});


test('Verify selecting all children individually checks the Home folder', async ({page}) =>{
    await page.goto('https://demoqa.com/checkbox'); 

    // expand home folder
    await page.locator('.rc-tree-switcher').first().click(); 

    // select Desktop, Documents, and Downloads
    await page.getByRole('checkbox', {name: 'Desktop'}).check();
    await page.getByRole('checkbox', {name: 'Documents'}).check();
    await page.getByRole('checkbox', {name: 'Downloads'}).check();

    // verify all children are checked
    await expect(page.getByRole('checkbox', {name: 'Desktop'})).toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'Documents'})).toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'Downloads'})).toBeChecked();

    // verify home is fully checked
    await expect(page.getByRole('checkbox', {name: 'Home'})).toBeChecked();


});


test('Verify selecting Home after partial selection checks all children', async ({page}) =>{
    await page.goto('https://demoqa.com/checkbox'); 

    // expand home folder
    await page.locator('.rc-tree-switcher').first().click(); 

    // expand documents folder
    const documentsNode = page.locator('.rc-tree-treenode').filter({hasText: 'Documents'});
    await documentsNode.locator('.rc-tree-switcher').click();

    // select Desktop
    await page.getByRole('checkbox', {name: 'Desktop'}).check();

    // verify Home is partially selected
    await expect(page.getByRole('checkbox', { name: 'Home' })).toBeChecked({ indeterminate: true });

    // select Home
    await page.getByRole('checkbox', {name: 'Home'}).check();

    // verify Home is fully checked
    await expect(page.getByRole('checkbox', {name: 'Home'})).toBeChecked();

    // verify every child is checked
    await expect(page.getByRole('checkbox', {name: 'Desktop'})).toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'Documents'})).toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'WorkSpace'})).toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'Office'})).toBeChecked();
    await expect(page.getByRole('checkbox', {name: 'Downloads'})).toBeChecked();


});
