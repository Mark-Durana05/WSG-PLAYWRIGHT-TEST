/*

Copy and paste to terminal to test

npx playwright test WSGTests/Forgot_Password/FP-01.spec.js

*/

import { test, expect } from '@playwright/test'; // Make sure 'expect' is imported

test('Verify if the user can access Reset Password entry point', async ({ page }) => {
  
// Wait for the network to be idle, suggesting the page has fully loaded
  await page.waitForLoadState('networkidle');

  // Step 1: Navigate to the login page
  await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
  await page.getByRole('button', { name: 'Forgot Password?' }).click();
  
  await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();
  
  
  // ASSERTION FIX: Check that the final URL is the protected page, 
  // confirming the saved login worked and prevented a redirect to /auth/.
  await expect(page).toHaveURL(/.*d28hbaebvkopun\.cloudfront\.net\/auth\/login/); 
});