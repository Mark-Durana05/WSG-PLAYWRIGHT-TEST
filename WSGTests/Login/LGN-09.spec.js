// // Run this test with:
// /*

// Whole folder: 
// npx playwright test WSGTests/Login --project=chromium --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Single file:
// npx playwright test WSGTests/Login/LGN-09.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Headless mode (recommended for CI/CD):
// npx playwright test WSGTests/Login/LGN-09.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000
// */

// import { test, expect } from '@playwright/test';
// import { goToAuthPage } from '../helpers/global.js';


// test('Verify if the user account is locked after repeated failed attempts', async ({ page }) => {
//   // Step 1: Navigate to the login page
//   await goToAuthPage(page);

//   // Step 2: Fill in valid email/username
//   await page.getByPlaceholder('Email').fill('admin');

//   // Step 3: Fill in invalid password
//   await page.getByPlaceholder('Password').fill('654321');

//   // Step 4: Click the login button 5 times and verify responses
//   for (let i = 0; i < 5; i++) {
//     console.log(`Login attempt ${i + 1}/5`);
    
//     // Ensure button is ready
//     const loginButton = page.getByRole('button', { name: 'Log In' });
//     await expect(loginButton).toBeVisible();
//     await expect(loginButton).toBeEnabled();
    
//     // Set up response listener before clicking
//     const responsePromise = page.waitForResponse(
//       res => res.url().includes('/auth/login'),
//       { timeout: 10000 }
//     );
    
//     // Click the button
//     await loginButton.click();
    
//     // Wait for the response
//     const response = await responsePromise;
//     console.log(`Response status: ${response.status()}`);
    
//     // Step 5: Verify the appropriate error message based on attempt
//     if (i < 4) {
//       // First 4 attempts should show regular error (if applicable)
//       // Wait for error message to appear
//       await expect(page.locator('.error-message, [class*="error"], [class*="alert"]')).toBeVisible({ timeout: 5000 });
//     } else {
//       // 5th attempt should show account locked message
//       await expect(page.getByText('You\'ve reached the limit for')).toBeVisible({ timeout: 5000 });
//     }
    
//     // Wait for button to be enabled again before next iteration (if not last iteration)
//     if (i < 4) {
//       await expect(loginButton).toBeEnabled({ timeout: 10000 });
      
//       // Re-fill password if it was cleared after failed attempt
//       const passwordField = page.getByPlaceholder('Password');
//       const passwordValue = await passwordField.inputValue();
//       if (!passwordValue) {
//         await passwordField.fill('654321');
//       }
//     }
//   }
  
//   // Step 6: Verify final state - account is locked
//   await expect(page.getByText('You\'ve reached the limit for')).toBeVisible();
  
//   // Step 7: Ensure the user stays on the login page
//   await expect(page).toHaveURL(/.*d28hbaebvkopun\.cloudfront\.net\/auth.*/);
  
//   // Step 8: Verify login button is disabled or form is locked
//   const loginButton = page.getByRole('button', { name: 'Log In' });
//   // Check if button is disabled OR if the error message persists
//   const isButtonDisabled = await loginButton.isDisabled().catch(() => false);
//   const isErrorVisible = await page.getByText('You\'ve reached the limit for').isVisible().catch(() => false);
  
//   expect(isButtonDisabled || isErrorVisible).toBeTruthy();
  
//   console.log('✓ Account lockout test completed successfully');
// });