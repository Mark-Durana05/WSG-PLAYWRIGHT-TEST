// // Run this test with:
// /*

// Whole folder: 
// npx playwright test WSGTests/Login --project=chromium --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Single file:
// npx playwright test WSGTests/Login/LGN-08.spec.js --workers=1 --headed
// */

// import { test, expect } from '@playwright/test';
// import { goToAuthPage } from '../helpers/global.js';


// test('Verify if the user can navigate to Forgot Password page', async ({ page }) => {
//   // Step 1: Navigate to the login page
//   await goToAuthPage(page);

//   // Step 2: Click on the "Forgot Password?" link
//   await page.getByRole('button', { name: 'Forgot Password?' }).click();
  
//   // Step 3: Verify the user is navigated to the Forgot Password page
//   await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();
  
//   // Step 4: Verify the presence of the email input field 
//   await expect(page.getByText('Enter the email address on')).toBeVisible();
 
//   // Step 5: Ensure the user stays on the login page
//   await expect(page).toHaveURL(/.*d28hbaebvkopun.cloudfront\.net\/auth.*/);

//   });
