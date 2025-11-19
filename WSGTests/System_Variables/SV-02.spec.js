// Run this test with:
/*

Whole folder: 
npx playwright test WSGTests/System_Variables --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

Single file:
npx playwright test WSGTests/System_Variables/SV-02.spec.js --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

Headless mode (recommended for CI/CD):
npx playwright test WSGTests/System_Variables/SV-02.spec.js --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000
*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';

test('Verify if the user can view Tools in System Variables', async ({ page }) => {
  
  // Step 1: Navigate to the application
  await page.goto(`${ENV_URLS[ENV]}/wsg`);
  await page.waitForLoadState('networkidle');
  
  // Step 2: Verify user is logged in
  await expect(page.getByRole('link', { name: 'company logo' })).toBeVisible();
  console.log('✓ User is logged in');
  
  // Step 3: Open menu
  await page.getByRole('listitem').filter({ hasText: /^$/ }).getByRole('button').click();
  console.log('✓ Menu opened');
  
  // Step 4: Click System Variables
  await page.getByRole('button', { name: 'System Variables' }).click();
  await expect(page.getByText('System Variables')).toBeVisible({ timeout: 10000 });
  console.log('✓ System Variables page opened');
  
  // Step 5: Click Tools tab
  await page.getByRole('button', { name: 'Tools' }).nth(1).click();
  console.log('✓ Tools tab clicked');
  
  // Step 6: Open Tools dropdown
  await page.locator('#ddTools').click();
  console.log('✓ Tools dropdown opened');
  
  // Step 7: Verify Tools table columns are visible
  await expect(page.getByText('Type', { exact: true })).toBeVisible({ timeout: 5000 });
  console.log('✓ "Type" column visible');
  
  await expect(page.getByText('Supplier', { exact: true })).toBeVisible();
  console.log('✓ "Supplier" column visible');
  
  await expect(page.getByText('Model', { exact: true })).toBeVisible();
  console.log('✓ "Model" column visible');
  
  await expect(page.getByText('Serial Number', { exact: true })).toBeVisible();
  console.log('✓ "Serial Number" column visible');
  
  // Step 8: Verify Tools section is functional
  const toolsDropdown = page.locator('#ddTools');
  await expect(toolsDropdown).toBeVisible();
  console.log('✓ Tools dropdown is functional');
  
  console.log('✅ Test completed: User can successfully view Tools in System Variables');
});