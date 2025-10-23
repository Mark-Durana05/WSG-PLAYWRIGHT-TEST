// // Run this test with:
// /*

// Whole folder: 
// npx playwright test WSGTests/Login --project=chromium --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Single file:
// npx playwright test WSGTests/Login/LGN-12.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Headless mode (recommended for CI/CD):
// npx playwright test WSGTests/Login/LGN-12.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000
// */

// import { test, expect } from '@playwright/test';
// import { goToAuthPage } from '../helpers/global.js';


// test('Verify if the user can log in when email has trailing spaces', async ({ page }) => {
//   // Step 1: Navigate to the login page
//   await goToAuthPage(page);

//   // Step 2: Fill in valid email with trailing spaces
//   const emailWithSpaces = 'admin@jlabs.team   '; // Email with trailing spaces
//   await page.getByPlaceholder('Email').fill(emailWithSpaces);

//   // Step 3: Fill in valid password
//   await page.getByPlaceholder('Password').fill('123456');

//   // Step 4: Set up response listener for the login API call
//   const responsePromise = page.waitForResponse(
//     res => res.url().includes('/auth/login') || res.url().includes('/login'),
//     { timeout: 15000 }
//   );

//   // Step 5: Click the login button
//   await page.getByRole('button', { name: 'Log In' }).click();

//   // Step 6: Wait for the response
//   const response = await responsePromise;
//   console.log(`Login response status: ${response.status()}`);

//   // Step 7: Verify successful login (should trim spaces and allow login)
//   // Wait for navigation away from auth page or success indicator
//   await page.waitForURL(/^(?!.*\/auth).*/, { timeout: 15000 });
  
//   // Step 8: Verify user is redirected to dashboard or home page (not on auth page)
//   await expect(page).not.toHaveURL(/.*d28hbaebvkopun\.cloudfront\.net\/auth.*/);
  
//   console.log('✓ User successfully logged in with email containing trailing spaces');
// });