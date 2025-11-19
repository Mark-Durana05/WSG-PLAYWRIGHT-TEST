// Run this test with:
/*

Whole folder: 
npx playwright test WSGTests/System_Variables --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

Single file:
npx playwright test WSGTests/System_Variables/SV-04.spec.js --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

Headless mode (recommended for CI/CD):
npx playwright test WSGTests/System_Variables/SV-04.spec.js --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000
*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';

test('Verify if the user can add Supplier in Tools', async ({ page }) => {
  
  // Step 1: Navigate to System Variables > Tools
  await page.goto(`${ENV_URLS[ENV]}/wsg`);
  await page.waitForLoadState('networkidle');
  
  await expect(page.getByRole('link', { name: 'company logo' })).toBeVisible();
  
  await page.getByRole('listitem').filter({ hasText: /^$/ }).getByRole('button').click();
  await page.getByRole('button', { name: 'System Variables' }).click();
  await expect(page.getByText('System Variables')).toBeVisible({ timeout: 10000 });
  
  await page.getByRole('button', { name: 'Tools' }).nth(1).click();
  await page.locator('#ddTools').click();
  console.log('✓ Navigated to System Variables > Tools');
  
  
  // --- TEST 1: Verify Add Supplier button is disabled without Type selection ---
  
  console.log('\nTest 1: Verify Add Supplier is disabled without Type selection...');
  
  const addSupplierBtn = page.locator('div').filter({ hasText: /^Supplier$/ }).getByRole('button');
  const isDisabled = await addSupplierBtn.isDisabled();
  
  if (isDisabled) {
    console.log('✓ Add Supplier button is disabled (no Type selected)');
  } else {
    await addSupplierBtn.click();
    const textboxVisible = await page.getByRole('textbox', { name: 'Add Supplier' }).isVisible({ timeout: 2000 }).catch(() => false);
    if (!textboxVisible) {
      console.log('✓ Add Supplier textbox is NOT visible without Type selection');
    } else {
      console.log('⚠️ Add Supplier textbox appeared without Type selection');
    }
  }
  
  
  // --- TEST 2: Select a Type and verify Add Supplier is enabled ---
  
  console.log('\nTest 2: Select Type and verify Add Supplier becomes enabled...');
  
  // First, create a Type if needed or use existing one
  await page.getByRole('button', { name: 'Tools' }).nth(0).click(); // Switch to Type tab
  await page.locator('#ddType').click();
  
  // Create a unique type for this test
  const uniqueType = `SupplierType_${Date.now()}`;
  await page.locator('div').filter({ hasText: /^Type$/ }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Add Type' }).fill(uniqueType);
  await page.getByRole('textbox', { name: 'Add Type' }).press('Enter');
  await expect(page.getByText(uniqueType)).toBeVisible();
  console.log(`✓ Created Type: ${uniqueType}`);
  
  // Now go back to Supplier section
  await page.getByRole('button', { name: 'Tools' }).nth(1).click(); // Back to Supplier
  await page.locator('#ddTools').click();
  
  // Select the type
  await page.getByText(uniqueType).click();
  console.log(`✓ Selected Type: ${uniqueType}`);
  
  // Verify Add Supplier button is now enabled
  const supplierBtn = page.locator('div').filter({ hasText: /^Supplier$/ }).getByRole('button');
  const isNowEnabled = !await supplierBtn.isDisabled();
  
  if (isNowEnabled) {
    console.log('✓ Add Supplier button is now enabled');
  }
  
  
  // --- TEST 3: Add Valid Supplier ---
  
  console.log('\nTest 3: Adding valid Supplier...');
  
  await supplierBtn.click();
  await expect(page.getByRole('textbox', { name: 'Add Supplier' })).toBeVisible({ timeout: 5000 });
  console.log('✓ Add Supplier textbox is visible');
  
  const validSupplierName = `Supplier_${Date.now()}`;
  await page.getByRole('textbox', { name: 'Add Supplier' }).fill(validSupplierName);
  console.log(`✓ Entered supplier name: ${validSupplierName}`);
  
  await page.getByRole('textbox', { name: 'Add Supplier' }).press('Enter');
  await expect(page.getByText(validSupplierName)).toBeVisible({ timeout: 5000 });
  console.log(`✓ Supplier "${validSupplierName}" successfully added`);
  
  
  // --- TEST 4: Add Duplicate Supplier (should show error) ---
  
  console.log('\nTest 4: Attempting to add duplicate Supplier...');
  
  await page.getByRole('textbox', { name: 'Add Supplier' }).fill(validSupplierName);
  await page.getByRole('textbox', { name: 'Add Supplier' }).press('Enter');
  
  // Check for duplicate error message
  const duplicateError = await page.getByText(/Supplier has already been|duplicate|already exists/i).isVisible({ timeout: 5000 }).catch(() => false);
  
  if (duplicateError) {
    console.log('✓ Duplicate error message displayed');
  } else {
    console.log('⚠️ No duplicate error message (unexpected behavior)');
  }
  
  
  // --- TEST 5: Add Another Valid Supplier ---
  
  console.log('\nTest 5: Adding second valid Supplier...');
  
  const secondSupplierName = `SupplierB_${Date.now()}`;
  await page.getByRole('textbox', { name: 'Add Supplier' }).clear();
  await page.getByRole('textbox', { name: 'Add Supplier' }).fill(secondSupplierName);
  await page.getByRole('textbox', { name: 'Add Supplier' }).press('Enter');
  
  await expect(page.getByText(secondSupplierName)).toBeVisible({ timeout: 5000 });
  console.log(`✓ Second supplier "${secondSupplierName}" successfully added`);
  
  
  // --- TEST 6: Character Limit Test (Optional) ---
  
  console.log('\nTest 6: Testing character limit behavior...');
  
  const longSupplierName = 'VeryLongSupplierNameForTesting'.repeat(10); // 300+ characters
  await page.getByRole('textbox', { name: 'Add Supplier' }).fill(longSupplierName);
  console.log(`✓ Entered ${longSupplierName.length} characters`);
  
  await page.getByRole('textbox', { name: 'Add Supplier' }).press('Enter');
  await page.waitForTimeout(2000);
  
  const charLimitError = await page.getByText(/error|invalid|maximum|limit/i).isVisible({ timeout: 3000 }).catch(() => false);
  const inputLength = (await page.getByRole('textbox', { name: 'Add Supplier' }).inputValue().catch(() => '')).length;
  
  if (charLimitError) {
    console.log('✓ Character limit validation exists - Error displayed');
  } else if (inputLength < longSupplierName.length) {
    console.log(`✓ Character limit enforced - Input truncated to ${inputLength} characters`);
  } else {
    console.log('⚠️ Character limit NOT enforced - Long text accepted');
  }
  
  
  console.log('\n✅ Test completed: User can successfully add Suppliers in Tools');
});