// Run this test with:
/*

Whole folder: 
npx playwright test WSGTests/System_Variables --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

Single file:
npx playwright test WSGTests/System_Variables/SV-03.spec.js --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

Headless mode (recommended for CI/CD):
npx playwright test WSGTests/System_Variables/SV-03.spec.js --project=chromium-authenticated --workers=1 --retries=0 --reporter=list,html --timeout=60000
*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';

test('Verify if the user can add Type in Tools', async ({ page }) => {
  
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
  
  
  // --- TEST 1: Add Valid Type ---
  
  console.log('\nTest 1: Adding valid Type...');
  
  // Step 2: Click + button to open Add Type field
  await page.locator('div').filter({ hasText: /^Type$/ }).getByRole('button').click();
  await expect(page.getByRole('textbox', { name: 'Add Type' })).toBeVisible({ timeout: 5000 });
  console.log('✓ Add Type textbox is visible');
  
  // Step 3: Enter valid type name
  const validTypeName = `SampleType_${Date.now()}`; // Unique name
  await page.getByRole('textbox', { name: 'Add Type' }).fill(validTypeName);
  console.log(`✓ Entered type name: ${validTypeName}`);
  
  // Step 4: Click checkmark/submit button to add
  await page.locator('.right-icon > .icon-button').click();
  console.log('✓ Clicked submit button');
  
  // Step 5: Verify new type is visible in the list
  await expect(page.getByText(validTypeName)).toBeVisible({ timeout: 5000 });
  console.log(`✓ Type "${validTypeName}" successfully added and visible`);
  
  
  // --- TEST 2: Add Another Type Using Enter Key ---
  
  console.log('\nTest 2: Adding type with Enter key...');
  
  // Step 6: Field should still be open, enter another type
  await expect(page.getByRole('textbox', { name: 'Add Type' })).toBeVisible();
  
  const secondTypeName = `TypeAB_${Date.now()}`;
  await page.getByRole('textbox', { name: 'Add Type' }).clear();
  await page.getByRole('textbox', { name: 'Add Type' }).fill(secondTypeName);
  console.log(`✓ Entered type name: ${secondTypeName}`);
  
  // Step 7: Submit using Enter key
  await page.getByRole('textbox', { name: 'Add Type' }).press('Enter');
  
  // Step 8: Verify second type was added
  await expect(page.getByText(secondTypeName)).toBeVisible({ timeout: 5000 });
  console.log(`✓ Type "${secondTypeName}" successfully added`);
  
  
  // --- TEST 3: Verify Multiple Types Exist ---
  
  console.log('\nTest 3: Verifying multiple types...');
  
  // Verify both types are visible in the list
  await expect(page.getByText(validTypeName)).toBeVisible();
  await expect(page.getByText(secondTypeName)).toBeVisible();
  console.log('✓ Multiple types visible in the list');
  
  
  // --- OPTIONAL TEST: Character Limit (Future Feature) ---
  
  console.log('\nOptional Test: Testing character limit behavior (may not be implemented yet)...');
  
  // Enter very long text
  const longText = '255 plus word character here'.repeat(30); // 840+ characters
  await page.getByRole('textbox', { name: 'Add Type' }).clear();
  await page.getByRole('textbox', { name: 'Add Type' }).fill(longText);
  console.log(`✓ Entered ${longText.length} characters`);
  
  // Try to submit
  await page.locator('.right-icon > .icon-button').click();
  await page.waitForTimeout(2000);
  
  // Check if validation exists
  const errorVisible = await page.getByText(/error|invalid|maximum|limit/i).isVisible({ timeout: 3000 }).catch(() => false);
  const inputValue = await page.getByRole('textbox', { name: 'Add Type' }).inputValue().catch(() => '');
  const longTypeVisible = await page.getByText(longText.substring(0, 50)).isVisible({ timeout: 3000 }).catch(() => false);
  
  if (errorVisible) {
    console.log('✓ Character limit validation exists - Error message displayed');
  } else if (inputValue.length < longText.length) {
    console.log(`✓ Character limit exists - Input truncated to ${inputValue.length} characters`);
  } else if (longTypeVisible) {
    console.log('⚠️ Character limit NOT implemented - Long text accepted (expected for now)');
  } else {
    console.log('⚠️ Character limit behavior unclear');
  }
  
  console.log('\n✅ Test completed: User can successfully add Types in Tools');
  console.log('📝 Note: Character limit test is optional and may be updated when feature is implemented');
});