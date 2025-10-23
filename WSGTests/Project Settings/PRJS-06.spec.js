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

test.describe('Project Settings', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test('The data from the Functional section in Project Settings should appear as options in the "Add Flange" dropdown.', async ({ page }) => {
    // Navigate to Functional section
    await page.getByRole('button', { name: 'Physical' }).click();
    await page.getByRole('button', { name: 'Functional' }).click();
    
    // Add System
    await page.locator('div').filter({ hasText: /^System$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Add System' }).fill('Add Flanges(System)');
    await page.getByRole('button').filter({ hasText: /^$/ }).nth(2).click();
    await page.getByRole('cell', { name: 'Add Flanges(System)' }).locator('div').first().waitFor({ state: 'visible' });
    await page.getByRole('cell', { name: 'Add Flanges(System)' }).locator('div').first().click();
    
    // Add Sub-System
    await page.locator('div').filter({ hasText: /^Sub-System$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Add Sub-System' }).fill('Add Flanges(Sub-System)');
    await page.locator('.right-icon > .icon-button').click();
    await page.getByRole('cell', { name: 'Add Flanges(Sub-System)' }).locator('div').first().waitFor({ state: 'visible' });
    await page.getByRole('cell', { name: 'Add Flanges(Sub-System)' }).locator('div').first().click();
    
    
    // Add Line Number
    await page.locator('div').filter({ hasText: /^Line Number$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Add Line Number' }).fill('0966124');
    await page.locator('.right-icon > .icon-button').click();
    await page.getByRole('cell', { name: '0966124' }).locator('div').first().waitFor({ state: 'visible' });
    
    // Navigate to Add Flange form
    await page.getByRole('button', { name: 'Flange Register' }).click();
    await page.getByRole('button', { name: 'Add Flange' }).click();
    
    // Test System dropdown
    const systemDropdown = page.locator('div:nth-child(12) > div > .mb-3 > .react-select-floating > .react-select__control').first();
    await systemDropdown.scrollIntoViewIfNeeded();
    await systemDropdown.click();
    await expect(page.getByRole('option', { name: 'Add Flanges(System)' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('option', { name: 'Add Flanges(System)' }).click();
    
    // Test Sub-System dropdown - wait for it to be enabled after System selection
    const subSystemDropdown = page.locator('div:nth-child(13) > div > .mb-3 > .react-select-floating > .react-select__control').first();
    await subSystemDropdown.scrollIntoViewIfNeeded();
    await expect(subSystemDropdown).toBeEnabled({ timeout: 5000 });
    await subSystemDropdown.click();
    await expect(page.getByRole('option', { name: 'Add Flanges(Sub-System)' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('option', { name: 'Add Flanges(Sub-System)' }).click();
    
    // Test Line Number dropdown - wait for it to be enabled after Sub-System selection
    const lineNumberDropdown = page.locator('div:nth-child(14) > div > .mb-3 > .react-select-floating > .react-select__control').first();
    await lineNumberDropdown.scrollIntoViewIfNeeded();
    await expect(lineNumberDropdown).toBeEnabled({ timeout: 5000 });
    await lineNumberDropdown.click();
    await expect(page.getByRole('option', { name: '0966124' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('option', { name: '0966124' }).click();
    
    // Close the form
    await page.getByRole('button').filter({ hasText: /^$/ }).click();
    
    // Navigate back to Project Settings
    await page.getByRole('button', { name: 'Project Settings' }).click();
    await page.getByRole('button', { name: 'Physical' }).click();
    await page.getByRole('button', { name: 'Functional' }).click();
    
    // Delete System
    await page.getByRole('cell', { name: 'Add Flanges(System)' }).locator('div').first().waitFor({ state: 'visible' });
    await page.getByRole('cell', { name: 'Add Flanges(System)' }).locator('div').first().click();
    await page.getByRole('cell', { name: 'Add Flanges(System)' }).getByRole('button').nth(1).click();
    await expect(page.locator('#swal2-title')).toContainText('Delete Add Flanges(System) in the System List?');
    await page.getByRole('button', { name: 'Delete' }).click();
    
    // Wait for deletion confirmation (optional - add if there's a success message)
    await page.waitForTimeout(1000);
    
    // Verify deletion - System should no longer appear
    await page.getByRole('button', { name: 'Flange Register' }).click();
    await page.getByRole('button', { name: 'Add Flange' }).click();
    await systemDropdown.scrollIntoViewIfNeeded();
    await systemDropdown.click();
    
    // Verify "No options" appears or count is 0
    await expect(page.getByText('No options')).toBeVisible({ timeout: 5000 });
    // Alternative: await expect(page.getByRole('option', { name: 'Add Flanges(System)' })).toHaveCount(0);
  });
});