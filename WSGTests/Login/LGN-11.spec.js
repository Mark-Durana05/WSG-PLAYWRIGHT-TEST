// // Run this test with:
// /*

// Whole folder: 
// npx playwright test WSGTests/Login --project=chromium --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Single file:
// npx playwright test WSGTests/Login/LGN-11.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Headless mode (recommended for CI/CD):
// npx playwright test WSGTests/Login/LGN-11.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000
// */

// import { test, expect } from '@playwright/test';
// import { goToAuthPage } from '../helpers/global.js';


// test('Verify if the "Show/Hide" icon is hidden when password field is empty', async ({ page }) => {
//   // Step 1: Navigate to the login page
//   await goToAuthPage(page);
//   await page.waitForLoadState('networkidle');

//   // Step 2: Locate the password field and toggle button
//   const passwordField = page.getByPlaceholder('Password');
//   const toggleButton = page.getByRole('button').filter({ hasText: /^$/ });
  
//   // Step 3: Verify password field is empty initially
//   await expect(passwordField).toHaveValue('');
  
//   // Step 4: Verify toggle button is NOT visible when password is empty
//   await expect(toggleButton).toBeHidden();
  
//   // Step 5: Fill in a password
//   await passwordField.fill('TestPassword123');
  
//   // Step 6: Verify toggle button becomes visible when password is entered
//   await expect(toggleButton).toBeVisible();
  
//   // Step 7: Clear the password field
//   await passwordField.clear();
  
//   // Step 8: Verify toggle button is hidden again after clearing
//   await expect(toggleButton).toBeHidden();
  
//   // Step 9: Type and delete characters one by one to test reactivity
//   await passwordField.fill('A');
//   await expect(toggleButton).toBeVisible();
  
//   await passwordField.clear();
//   await expect(toggleButton).toBeHidden();
// });