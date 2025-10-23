// // Run this test with:
// /*

// Whole folder: 
// npx playwright test WSGTests/Login.spec.js --project=chromium --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Single file:
// npx playwright test WSGTests/Login/LGN-03.spec.js --workers=1 --headed
// */

// import { test, expect } from '@playwright/test';
// import { goToAuthPage } from '../helpers/global.js';

// // LGN-02: Invalid email with valid password should not log in

// test('User cannot login with valid email and valid password', async ({ page }) => {
//   // Step 1: Navigate to the login page
//   await goToAuthPage(page);

//   // Step 2: Fill in valid email
//   await page.getByPlaceholder('Email').fill('admin@jlabs.team');

//   // Step 3: Fill in valid password
//   await page.getByPlaceholder('Password').fill('123456');

//   // Step 4: Click the login button
//   await page.getByRole('button', { name: 'Log In' }).click();
  
//   // Step 5: Ensure the user stays on the login page
//   await expect(page).toHaveURL(/.*d28hbaebvkopun.cloudfront\.net\/auth.*/);

//   });
