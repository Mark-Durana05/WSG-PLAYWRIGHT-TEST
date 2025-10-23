// // Run this test with:
// /*

// Whole folder: 
// npx playwright test WSGTests/Login --project=chromium --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Single file:
// npx playwright test WSGTests/Login/LGN-10.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Headless mode (recommended for CI/CD):
// npx playwright test WSGTests/Login/LGN-10.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000
// */

// import { test, expect } from '@playwright/test';
// import { goToAuthPage } from '../helpers/global.js';


// test('Verify if the user can toggle "Show/Hide" Password', async ({ page }) => {
//   // Step 1: Navigate to the login page
//   await goToAuthPage(page);

//   // Step 2: Enter a password
//   const passwordField = page.getByPlaceholder('Password');
//   await passwordField.fill('TestPassword123');

//   // Step 3: Get the toggle button
//   const toggleButton = page.getByRole('button').filter({ hasText: /^$/ });
  
//   // Step 4: Verify initial state - password is hidden
//   await expect(passwordField).toHaveAttribute('type', 'password');
  
//   // Step 5: Click toggle to show password
//   await toggleButton.click();
  
//   // Step 6: Verify password is now visible
//   await expect(passwordField).toHaveAttribute('type', 'text');
//   await expect(passwordField).toHaveValue('TestPassword123');
  
//   // Step 7: Click toggle to hide password again
//   await toggleButton.click();
  
//   // Step 8: Verify password is hidden again
//   await expect(passwordField).toHaveAttribute('type', 'password');
//   await expect(passwordField).toHaveValue('TestPassword123');
// });