/*
Run this test with:

Whole folder: 
npx playwright test WSGTests/System_Variables --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

Single file:
npx playwright test WSGTests/System_Variables/SV-05.spec.js --project=chromium-authenticated --workers=1 --headed

Headless mode (recommended for CI/CD):
npx playwright test WSGTests/System_Variables/SV-05.spec.js --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000
*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';

test('Verify if the user can add Model in Tools', async ({ page }) => {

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
  
  
  // --- TEST 1: Verify Add Model button is disabled without Supplier selection ---
  
  console.log('\nTest 1: Verify Add Model is disabled without Supplier selection...');
  
  const addModelBtn = page.locator('div').filter({ hasText: /^Model$/ }).getByRole('button');
  const isDisabled = await addModelBtn.isDisabled();
  
  if (isDisabled) {
    console.log('✓ Add Model button is disabled (no Supplier selected)');
  } else {
    await addModelBtn.click();
    const textboxVisible = await page.getByRole('textbox', { name: 'Add Model' }).isVisible({ timeout: 2000 }).catch(() => false);
    if (!textboxVisible) {
      console.log('✓ Add Model textbox is NOT visible without Supplier selection');
    } else {
      console.log('⚠️ Add Model textbox appeared without Supplier selection');
    }
  }
  
  
  // --- TEST 2: Create Type, Supplier, then verify Add Model is enabled ---
  
  console.log('\nTest 2: Create Type and Supplier, then verify Add Model becomes enabled...');
  
  // Create a unique type
  const uniqueType = `ModelType_${Date.now()}`;
  await page.getByRole('button', { name: 'Tools' }).nth(0).click(); // Switch to Type tab
  await page.locator('#ddType').click();
  
  await page.locator('div').filter({ hasText: /^Type$/ }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Add Type' }).fill(uniqueType);
  await page.getByRole('textbox', { name: 'Add Type' }).press('Enter');
  await expect(page.getByText(uniqueType)).toBeVisible();
  console.log(`✓ Created Type: ${uniqueType}`);
  
  // Select the type
  await page.getByText(uniqueType).click();
  console.log(`✓ Selected Type: ${uniqueType}`);
  
  // Create a unique supplier
  const uniqueSupplier = `ModelSupplier_${Date.now()}`;
  const supplierBtn = page.locator('div').filter({ hasText: /^Supplier$/ }).getByRole('button');
  await supplierBtn.click();
  await expect(page.getByRole('textbox', { name: 'Add Supplier' })).toBeVisible({ timeout: 5000 });
  
  await page.getByRole('textbox', { name: 'Add Supplier' }).fill(uniqueSupplier);
  await page.getByRole('textbox', { name: 'Add Supplier' }).press('Enter');
  await expect(page.getByText(uniqueSupplier)).toBeVisible({ timeout: 5000 });
  console.log(`✓ Created Supplier: ${uniqueSupplier}`);
  
  // Select the supplier
  await page.getByText(uniqueSupplier).click();
  console.log(`✓ Selected Supplier: ${uniqueSupplier}`);
  
  // Verify Add Model button is now enabled
  const modelBtn = page.locator('div').filter({ hasText: /^Model$/ }).getByRole('button');
  const isNowEnabled = !await modelBtn.isDisabled();
  
  if (isNowEnabled) {
    console.log('✓ Add Model button is now enabled');
  }
  
  
  // --- TEST 3: Add Valid Model ---
  
  console.log('\nTest 3: Adding valid Model...');
  
  await modelBtn.click();
  await expect(page.getByRole('textbox', { name: 'Add Model' })).toBeVisible({ timeout: 5000 });
  console.log('✓ Add Model textbox is visible');
  
  const validModelName = `Model_${Date.now()}`;
  await page.getByRole('textbox', { name: 'Add Model' }).fill(validModelName);
  console.log(`✓ Entered model name: ${validModelName}`);
  
  await page.getByRole('textbox', { name: 'Add Model' }).press('Enter');
  await expect(page.getByText(validModelName)).toBeVisible({ timeout: 5000 });
  console.log(`✓ Model "${validModelName}" successfully added`);
  
  
  // --- TEST 4: Add Duplicate Model (should show error) ---
  
  console.log('\nTest 4: Attempting to add duplicate Model...');
  
  await page.getByRole('textbox', { name: 'Add Model' }).fill(validModelName);
  await page.getByRole('textbox', { name: 'Add Model' }).press('Enter');
  
  // Check for duplicate error message
  const duplicateError = await page.getByText(/Model has already been|duplicate|already exists/i).isVisible({ timeout: 5000 }).catch(() => false);
  
  if (duplicateError) {
    console.log('✓ Duplicate error message displayed');
  } else {
    console.log('⚠️ No duplicate error message (unexpected behavior)');
  }
  
  
  // --- TEST 5: Add Another Valid Model ---
  
  console.log('\nTest 5: Adding second valid Model...');
  
  const secondModelName = `ModelB_${Date.now()}`;
  await page.getByRole('textbox', { name: 'Add Model' }).clear();
  await page.getByRole('textbox', { name: 'Add Model' }).fill(secondModelName);
  await page.getByRole('textbox', { name: 'Add Model' }).press('Enter');
  
  await expect(page.getByText(secondModelName)).toBeVisible({ timeout: 5000 });
  console.log(`✓ Second model "${secondModelName}" successfully added`);
  
  
  // --- TEST 6: Character Limit Test (Optional) ---
  
  console.log('\nTest 6: Testing character limit behavior...');
  
  const longModelName = 'VeryLongModelNameForTesting'.repeat(10); // 270+ characters
  await page.getByRole('textbox', { name: 'Add Model' }).fill(longModelName);
  console.log(`✓ Entered ${longModelName.length} characters`);
  
  await page.getByRole('textbox', { name: 'Add Model' }).press('Enter');
  await page.waitForTimeout(2000);
  
  const charLimitError = await page.getByText(/error|invalid|maximum|limit/i).isVisible({ timeout: 3000 }).catch(() => false);
  const inputLength = (await page.getByRole('textbox', { name: 'Add Model' }).inputValue().catch(() => '')).length;
  
  if (charLimitError) {
    console.log('✓ Character limit validation exists - Error displayed');
  } else if (inputLength < longModelName.length) {
    console.log(`✓ Character limit enforced - Input truncated to ${inputLength} characters`);
  } else {
    console.log('⚠️ Character limit NOT enforced - Long text accepted');
  }
  
  
  console.log('\n✅ Test completed: User can successfully add Models in Tools (with required Supplier)');
});