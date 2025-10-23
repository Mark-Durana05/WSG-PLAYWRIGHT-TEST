// // Run this test with:
// /*

// Whole folder: 
// npx playwright test WSGTests/Login --project=chromium --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Single file:
// npx playwright test WSGTests/Login/LGN-07.spec.js --workers=1 --headed
// */

// import { test, expect } from '@playwright/test';
// import { goToAuthPage } from '../helpers/global.js';


// test('Verify if the user cannot log in with a disabled account', async ({ page }) => {
//   // Step 1: Navigate to the login page
//   await goToAuthPage(page);

//   // Step 2: Fill in disabled email/username
//   await page.getByPlaceholder('Email').fill('WSGDisabledPlaywright@mailnesia.com');

//   // Step 3: Fill in disabled email/user password
//   await page.getByPlaceholder('Password').fill('%i71*~Bgp&LA.U,');

//   // Step 4: Click the login button
//   await page.getByRole('button', { name: 'Log In' }).click();

//   // Step 5: Verify the error message is displayed
//   await expect(page.getByText('Your email and/or password do')).toBeVisible();
  
//   // Step 6: Ensure the user stays on the login page
//   await expect(page).toHaveURL(/.*d28hbaebvkopun.cloudfront\.net\/auth.*/);

//   });
