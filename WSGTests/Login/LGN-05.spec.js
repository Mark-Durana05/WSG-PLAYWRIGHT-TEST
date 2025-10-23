// // Run this test with:
// /*

// Whole folder: 
// npx playwright test WSGTests/Login --project=chromium --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Single file:
// npx playwright test WSGTests/Login/LGN-05.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed
// */

// import { test, expect } from '@playwright/test';
// import { goToAuthPage } from '../helpers/global.js';


// test('User cannot login with valid email and invalid password', async ({ page }) => {
//   // Step 1: Navigate to the login page
//   await goToAuthPage(page);

//   // Step 2: Fill in valid email/username
//   await page.getByPlaceholder('Email').fill('admin');

//   // Step 3: Fill in invalid password
//   await page.getByPlaceholder('Password').fill('654321');

//   // Step 4: Click the login button
//   await page.getByRole('button', { name: 'Log In' }).click();

//   // Step 5: Verify the error message is displayed
//   await expect(page.getByText('Your email and/or password do')).toBeVisible();
  
//   // Step 6: Ensure the user stays on the login page
//   await expect(page).toHaveURL(/.*d28hbaebvkopun.cloudfront\.net\/auth.*/);

//   });
