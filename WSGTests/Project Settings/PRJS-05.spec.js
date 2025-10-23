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

test.describe('Project Settings(Preferences)', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test('The data from the Physical section in Project Settings should appear as options in the "Add Flange" dropdown.', async ({ page }) => {
    // Add Module
    await page.locator('div').filter({ hasText: /^Module$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Add Module' }).fill('Add Flanges(Module)');
    await page.getByRole('button').filter({ hasText: /^$/ }).nth(2).click();
    await page.getByRole('cell', { name: 'Add Flanges(Module)' }).locator('div').first().waitFor({ state: 'visible' });
    await page.getByRole('cell', { name: 'Add Flanges(Module)' }).locator('div').first().click();
    // Add Area
    await page.locator('div').filter({ hasText: /^Area$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Add Area' }).fill('Add Flanges(Area)');
    await page.locator('.right-icon > .icon-button').click();
    await page.getByRole('cell', { name: 'Add Flanges(Area)' }).locator('div').first().waitFor({ state: 'visible' });
    await page.getByRole('cell', { name: 'Add Flanges(Area)' }).locator('div').first().click();
    
    // Add Sub-Area
    await page.locator('div').filter({ hasText: /^Sub-Area$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Add Sub-Area' }).fill('Add Flanges(Sub-Area)');
    await page.locator('.right-icon > .icon-button').click();
    await page.getByRole('cell', { name: 'Add Flanges(Sub-Area)' }).locator('div').first().waitFor({ state: 'visible' });
    
    // Navigate to Add Flange form
    await page.getByRole('button', { name: 'Flange Register' }).click();
    await page.getByRole('button', { name: 'Add Flange' }).click();
    
    // Test Module dropdown
    const moduleDropdown = page.locator('div:nth-child(12) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control');
    await moduleDropdown.click();
    await expect(page.getByRole('option', { name: 'Add Flanges(Module)' })).toBeVisible();
    await page.getByRole('option', { name: 'Add Flanges(Module)' }).click();
    
    // Test Area dropdown - wait for it to be enabled after Module selection
    const areaDropdown = page.locator('div:nth-child(13) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control');
    await areaDropdown.scrollIntoViewIfNeeded();
    await expect(areaDropdown).toBeEnabled();
    await areaDropdown.click();
    
    // Wait for options to load
    await expect(page.getByRole('option', { name: 'Add Flanges(Area)' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('option', { name: 'Add Flanges(Area)' }).click();
    
    // Test Sub-Area dropdown - wait for it to be enabled after Area selection
    const subAreaDropdown = page.locator('div:nth-child(14) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control');
    await subAreaDropdown.scrollIntoViewIfNeeded();
    await expect(subAreaDropdown).toBeEnabled();
    await subAreaDropdown.click();
    
    // Wait for options to load
    await expect(page.getByRole('option', { name: 'Add Flanges(Sub-Area)' })).toBeVisible({ timeout: 10000 });
    
    // Close the form
    await page.getByRole('button').filter({ hasText: /^$/ }).click();
    
    // Clean up - Delete Module
    await page.getByRole('button', { name: 'Project Settings' }).click();
    await page.getByRole('cell', { name: 'Add Flanges(Module)' }).locator('div').first().click();
    await page.getByRole('cell', { name: 'Add Flanges(Module)' }).getByRole('button').nth(1).click();
    await expect(page.locator('#swal2-title')).toContainText('Delete Add Flanges(Module) in the Module List?');
    await page.getByRole('button', { name: 'Delete' }).click();
    
    // Verify deletion
    await page.getByRole('button', { name: 'Flange Register' }).click();
    await page.getByRole('button', { name: 'Add Flange' }).click();
    await moduleDropdown.click();
    await expect(page.getByRole('option', { name: 'Add Flanges(Module)' })).toHaveCount(0);
  });
});