// // Run this test with:
// /*

// Whole folder: 
// npx playwright test WSGTests/Login.spec.js --project=chromium --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Single file:
// npx playwright test WSGTests/Work_Packs/WP-01.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed
// */

// import { test, expect } from '@playwright/test';
// import { loginAdmin } from '../helpers/auth.js';

// test('Add more workpack', async ({ page }) => {

// await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
//      await page.getByRole('button', { name: 'Select Project' }).click();
//       await page.getByRole('option', { name: 'Test 1' }).click();
//   // Wait for both networkidle and domcontentloaded
//   await page.waitForLoadState('domcontentloaded');
//   await page.waitForLoadState('networkidle');

//   const uniqueName = `Playwright Workpack ${Date.now()}`;


//   page.reload()
//   await page.waitForLoadState('networkidle');
//   await page.waitForLoadState('domcontentloaded');

//   await page.getByRole('button', { name: 'Work Packs' }).click();
//   await page.getByRole('button', { name: 'Add Work Pack' }).click();
//   await page.getByRole('textbox', { name: 'Enter name' }).fill(uniqueName);
//   await page.getByRole('textbox', { name: 'Enter title' }).fill('Sample Title');
//   await page.getByRole('textbox', { name: 'Enter note' }).fill('Sample Note');
//   await page.getByRole('textbox', { name: 'Enter client signatory' }).fill('Sample Sig');
//   await page.getByRole('button', { name: 'Create Work Pack' }).click();
//   await expect(page.getByText('Work pack created successfully')).toBeVisible();
//   // Purposely fail the test
//   expect(false, 'Intentional failure to allow rerun').toBe(true);
// });
