// // Run this test with:
// /*

// Whole folder: 
// npx playwright test WSGTests/Login --project=chromium --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Single file:
// npx playwright test WSGTests/Login/LGN-15.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Headless mode (recommended for CI/CD):
// npx playwright test WSGTests/Login/LGN-15.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000
// */

// import { test, expect } from '@playwright/test';
// import { goToAuthPage } from '../helpers/global.js';


// test('Verify if the user cannot log in until all mandatory fields are filled', async ({ page }) => {
//   // Step 1: Navigate to the login page
//   await goToAuthPage(page);
//   await page.waitForLoadState('networkidle');
  
//   const emailField = page.getByPlaceholder('Email');
//   const passwordField = page.getByPlaceholder('Password');
//   const loginButton = page.getByRole('button', { name: 'Log In' });

//   // === Scenario 1: Both fields empty ===
//   console.log('Testing with both fields empty...');
  
//   // Step 2: Verify both fields are empty
//   await expect(emailField).toHaveValue('');
//   await expect(passwordField).toHaveValue('');

//   // Step 3: Verify login button is disabled or click has no effect
//   const isButtonDisabled = await loginButton.isDisabled();
  
//   if (isButtonDisabled) {
//     console.log('✓ Login button is disabled when fields are empty');
//   } else {
//     // If button is enabled, clicking should not trigger login
//     await loginButton.click();
//     await expect(page).toHaveURL(/.*d28hbaebvkopun\.cloudfront\.net\/auth.*/);
//     console.log('✓ Login attempt blocked when fields are empty');
//   }

//   // === Scenario 2: Only email filled ===
//   console.log('Testing with only email filled...');
  
//   // Step 4: Fill in email only
//   await emailField.fill('admin@jlabs.team');
//   await expect(passwordField).toHaveValue('');

//   // Step 5: Try to login with only email
//   const isButtonDisabledEmailOnly = await loginButton.isDisabled();
  
//   if (isButtonDisabledEmailOnly) {
//     console.log('✓ Login button is disabled with only email filled');
//   } else {
//     await loginButton.click();
//     await expect(page).toHaveURL(/.*d28hbaebvkopun\.cloudfront\.net\/auth.*/);
//     console.log('✓ Login attempt blocked with only email filled');
//   }

//   // Step 6: Clear email field
//   await emailField.clear();

//   // === Scenario 3: Only password filled ===
//   console.log('Testing with only password filled...');
  
//   // Step 7: Fill in password only
//   await passwordField.fill('123456');
//   await expect(emailField).toHaveValue('');

//   // Step 8: Try to login with only password
//   const isButtonDisabledPasswordOnly = await loginButton.isDisabled();
  
//   if (isButtonDisabledPasswordOnly) {
//     console.log('✓ Login button is disabled with only password filled');
//   } else {
//     await loginButton.click();
//     await expect(page).toHaveURL(/.*d28hbaebvkopun\.cloudfront\.net\/auth.*/);
//     console.log('✓ Login attempt blocked with only password filled');
//   }

//   // === Scenario 4: Both fields filled (should allow login attempt) ===
//   console.log('Testing with both fields filled...');
  
//   // Step 9: Fill in both email and password
//   await emailField.fill('admin@jlabs.team');
//   await passwordField.fill('123456');

//   // Step 10: Verify login button is enabled
//   await expect(loginButton).toBeEnabled();
//   console.log('✓ Login button is enabled when both fields are filled');

//   // Step 11: Verify login attempt can be made
//   const responsePromise = page.waitForResponse(
//     res => res.url().includes('/auth/login') || res.url().includes('/login'),
//     { timeout: 10000 }
//   ).catch(() => null);

//   await loginButton.click();

//   const response = await responsePromise;
//   if (response) {
//     console.log(`✓ Login request sent with status: ${response.status()}`);
//   } else {
//     console.log('✓ Login attempt was made (no response captured)');
//   }

//   console.log('✅ All mandatory field validation tests passed');
// });