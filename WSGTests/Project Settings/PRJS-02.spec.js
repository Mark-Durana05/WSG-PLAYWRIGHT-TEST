import { test, expect } from '@playwright/test';
import { loginAdmin } from '../helpers/auth.js';

async function login(page) {
  await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
  await page.getByRole('button').filter({ name: "Select Project" }).first().click();
  await page.waitForTimeout(2000);
  await page.getByRole('option', { name: 'Test 1' }).click();
  await page.waitForTimeout(2000);
  await page.getByRole('button').filter({ hasText: /^$/ }).click();
  await page.getByRole('button', { name: 'Project Settings' }).click();
}

test.describe.serial('Project Settings(Functional)', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
    await page.getByRole('button', { name: 'Physical' }).click();
    await page.getByRole('button', { name: 'Functional' }).click();
    // Wait for the Functional section to fully load
    await page.locator('div').filter({ hasText: /^System$/ }).waitFor({ state: 'visible' });
  });

  test('Add System', async ({ page }) => {
    await page.locator('div').filter({ hasText: /^System$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Add System' }).fill('Sample System');
    await page.getByRole('button').filter({ hasText: /^$/ }).nth(2).click();
    // Wait for the new system to appear in the list
    await expect(page.getByRole('cell', { name: 'Sample System', exact: true  })).toBeVisible({ timeout: 10000 });
  });

  test('Add Sub-System', async ({ page }) => {
    // Wait for System to be visible before clicking
    await expect(page.getByRole('cell', { name: 'Sample System' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: 'Sample System' }).locator('div').first().click();
    
    // Wait for Sub-System section to be ready
    await page.locator('div').filter({ hasText: /^Sub-System$/ }).waitFor({ state: 'visible' });
    await page.locator('div').filter({ hasText: /^Sub-System$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Add Sub-System' }).fill('Sub-System');
    await page.locator('.right-icon > .icon-button').click();
    
    // Wait for the new sub-system to appear
    await expect(page.getByRole('cell', { name: 'Sub-System' })).toBeVisible({ timeout: 10000 });
  });

  test('Add Line Number', async ({ page }) => {
    // Navigate through hierarchy
    await expect(page.getByRole('cell', { name: 'Sample System' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: 'Sample System' }).locator('div').first().click();
    
    await expect(page.getByRole('cell', { name: 'Sub-System' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: 'Sub-System' }).locator('div').first().click();
    
    // Wait for Line Number section to be ready
    await page.locator('div').filter({ hasText: /^Line Number$/ }).waitFor({ state: 'visible' });
    await page.locator('div').filter({ hasText: /^Line Number$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Add Line Number' }).fill('09888');
    await page.locator('.right-icon > .icon-button').click();
    
    // Wait for the new line number to appear
    await expect(page.getByRole('cell', { name: '09888' })).toBeVisible({ timeout: 10000 });
  });

  test('Edit System', async ({ page }) => {
    await expect(page.getByRole('cell', { name: 'Sample System' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: 'Sample System' }).locator('div').first().click();
    await page.getByRole('cell', { name: 'Sample System' }).getByRole('button').first().click();
    
    // Wait for edit field to be ready
    await page.locator('#add-custom-field').waitFor({ state: 'visible' });
    await page.fill('#add-custom-field', 'Sample System Edited');
    
    // Wait for save button to be clickable
    const saveButton = page.getByRole('cell', { name: 'Sample System Edited' }).getByRole('button');
    await expect(saveButton).toBeVisible({ timeout: 5000 });
    await saveButton.click();
      await page.waitForTimeout(2000);
      // await page.getByRole('cell', { name: 'Sample System edited' }).getByRole('button').click()
    // Verify the edit was saved
    await expect(page.getByRole('cell', { name: 'Sample System Edited' })).toBeVisible({ timeout: 10000 });
  });

  test('Edit Sub-System', async ({ page }) => {
    await expect(page.getByRole('cell', { name: 'Sample System Edited' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: 'Sample System Edited' }).click();
    
    await expect(page.getByRole('cell', { name: 'Sub-System' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: 'Sub-System' }).locator('div').nth(1).click();
    await page.getByRole('cell', { name: 'Sub-System' }).getByRole('button').first().click();
    
    // Wait for edit field
    await page.locator('#add-custom-field').waitFor({ state: 'visible' });
    await page.fill('#add-custom-field', 'Sub-System Edited');
    
    const saveButton = page.getByRole('cell', { name: 'Sub-System Edited' }).getByRole('button');
    await expect(saveButton).toBeVisible({ timeout: 5000 });
    await saveButton.click();
     await page.waitForTimeout(2000);
    // Verify the edit was saved
    await expect(page.getByRole('cell', { name: 'Sub-System Edited' })).toBeVisible({ timeout: 10000 });
  });

  test('Edit Line Number', async ({ page }) => {
    // Navigate through hierarchy
    await expect(page.getByRole('cell', { name: 'Sample System Edited' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: 'Sample System Edited' }).click();
    
    await expect(page.getByRole('cell', { name: 'Sub-System Edited' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: 'Sub-System Edited' }).locator('div').first().click();
    
    await expect(page.getByRole('cell', { name: '09888' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: '09888' }).locator('div').nth(1).click();
    await page.getByRole('cell', { name: '09888' }).getByRole('button').first().click();
    
    // Wait for edit field
    await page.locator('#add-custom-field').waitFor({ state: 'visible' });
    await page.locator('#add-custom-field').fill('09888009');
    
    const saveButton = page.getByRole('cell', { name: '09888009' }).getByRole('button');
    await expect(saveButton).toBeVisible({ timeout: 5000 });
    await saveButton.click();
     await page.waitForTimeout(2000);
    // Verify the edit was saved
    await expect(page.getByRole('cell', { name: '09888009' })).toBeVisible({ timeout: 10000 });
  });

  test('Delete Line Number', async ({ page }) => {
    // Navigate through hierarchy
    await expect(page.getByRole('cell', { name: 'Sample System Edited' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: 'Sample System Edited' }).click();
    
    await expect(page.getByRole('cell', { name: 'Sub-System Edited' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: 'Sub-System Edited' }).locator('div').first().click();
    
    await expect(page.getByRole('cell', { name: '09888009' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: '09888009' }).locator('div').first().click();
    await page.getByRole('cell', { name: '09888009' }).getByRole('button').nth(1).click();
    
    // Wait for confirmation dialog
    await expect(page.locator('#swal2-title')).toContainText('Delete 09888009 in the Line Number List?', { timeout: 5000 });
    await page.getByRole('button', { name: 'Delete' }).click();
    
    // Wait for deletion to complete
    await expect(page.getByRole('cell', { name: '09888009' })).toHaveCount(0, { timeout: 10000 });
  });

  test('Delete Sub-System', async ({ page }) => {
    await expect(page.getByRole('cell', { name: 'Sample System Edited' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: 'Sample System Edited' }).click();
    
    await expect(page.getByRole('cell', { name: 'Sub-System Edited' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: 'Sub-System Edited' }).locator('div').first().click();
    await page.getByRole('cell', { name: 'Sub-System Edited' }).getByRole('button').nth(1).click();
    
    // Wait for confirmation dialog
    await expect(page.locator('#swal2-title')).toContainText('Delete Sub-System Edited in the Sub-System List?', { timeout: 5000 });
    await page.getByRole('button', { name: 'Delete' }).click();
    
    // Wait for deletion to complete
    await expect(page.getByRole('cell', { name: 'Sub-System Edited' })).toHaveCount(0, { timeout: 10000 });
  });

  test('Delete System', async ({ page }) => {
    await expect(page.getByRole('cell', { name: 'Sample System Edited' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('cell', { name: 'Sample System Edited' }).locator('div').first().click();
    await page.getByRole('cell', { name: 'Sample System Edited' }).getByRole('button').nth(1).click();
    
    // Wait for confirmation dialog
    await expect(page.locator('#swal2-title')).toContainText('Delete Sample System Edited in the System List?', { timeout: 5000 });
    await page.getByRole('button', { name: 'Delete' }).click();
    
    // Wait for deletion to complete
    await expect(page.getByRole('cell', { name: 'Sample System Edited' })).toHaveCount(0, { timeout: 10000 });
  });
});