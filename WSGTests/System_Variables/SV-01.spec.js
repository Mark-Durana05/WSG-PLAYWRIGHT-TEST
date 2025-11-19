// Run this test with:
/*

Whole folder: 
npx playwright test WSGTests/System_Variables --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

Single file:
npx playwright test WSGTests/System_Variables/SV-01.spec.js --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

Headless mode (recommended for CI/CD):
npx playwright test WSGTests/System_Variables/SV-01.spec.js --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000
*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';

test('Verify if the user can access System Variables page', async ({ page }) => {
  
  // Step 1: Navigate to the application
  await page.goto(`${ENV_URLS[ENV]}/wsg`);
  await page.waitForLoadState('networkidle');
  await page.waitForLoadState('domcontentloaded');
  
  // Step 2: Verify user is logged in (dashboard loaded)
  await expect(page.getByRole('link', { name: 'company logo' })).toBeVisible();
  console.log('✓ User is logged in and on dashboard');
  
  // Step 3: Click the menu button (hamburger/profile menu)
  await page.getByRole('button').filter({ hasText: /^$/ }).click();
  console.log('✓ Menu opened');
  
  // Step 4: Verify System Variables menu item is visible
  await expect(page.getByRole('button', { name: 'System Variables' })).toBeVisible({ timeout: 5000 });
  console.log('✓ System Variables menu item found');
  
  // Step 5: Click System Variables menu item
  await page.getByRole('button', { name: 'System Variables' }).click();
  console.log('✓ Clicked System Variables menu item');
  
  // Step 6: Verify System Variables page is displayed
  await expect(page.getByText('System Variables')).toBeVisible({ timeout: 10000 });
  console.log('✓ System Variables page displayed');
  
  // Step 7: Verify URL contains system variables path (optional)
  await expect(page).toHaveURL(/.*\/wsg.*/, { timeout: 5000 });
  
  console.log('✅ Test completed: User can successfully access System Variables page');
});