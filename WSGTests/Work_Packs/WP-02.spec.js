// // Run this test with:
// /*

// Whole folder: 
// npx playwright test WSGTests/Login.spec.js --project=chromium --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Single file:
// npx playwright test WSGTests/Work_Packs/WP-01.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed
// */

// import { test, expect } from '@playwright/test';
// import { loginAdmin } from '../helpers/auth.js';

// test('Add more personnel', async ({ page }) => {
//   await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
//      await page.getByRole('button', { name: 'Select Project' }).click();
//       await page.getByRole('option', { name: 'Test 1' }).click();

//   // Wait for both networkidle and domcontentloaded
//   await page.waitForLoadState('domcontentloaded');
//   await page.waitForLoadState('networkidle');

//   // Limit name to <25 chars, include 'Playwright' and a random 4-digit number
//   const uniqueName = `Playwright${Math.floor(1000 + Math.random() * 9000)}`;



//   page.reload();
//   await page.waitForLoadState('networkidle');
//   await page.waitForLoadState('domcontentloaded');

//   await page.getByRole('button', { name: 'Project Personnel' }).click();
//   await page.getByRole('button', { name: 'Add Personnel' }).click();

//   await page.getByRole('textbox', { name: 'First Name' }).fill(uniqueName);
//   await page.getByRole('textbox', { name: 'Last Name' }).fill('Sample Lastname');
//   await page.getByRole('textbox', { name: 'Job Title' }).fill('Sample Jobtitle');
//   await page.getByRole('textbox', { name: 'Company' }).fill('SampleCompany');

//   await page.getByRole('button', { name: 'Create' }).click();

//   await expect(page.getByText('Personnel has been added')).toBeVisible();
//   // Purposely fail the test
//   expect(false, 'Intentional failure to allow rerun').toBe(true);
// });

