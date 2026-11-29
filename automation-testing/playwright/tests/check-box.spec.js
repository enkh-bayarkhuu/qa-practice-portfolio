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