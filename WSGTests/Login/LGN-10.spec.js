// Run this test with:
/*

Whole folder: 
npx playwright test WSGTests/Login --project=chromium --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

Single file:
npx playwright test WSGTests/Login/LGN-10.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

Headless mode (recommended for CI/CD):
npx playwright test WSGTests/Login/LGN-10.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000
*/

import { test, expect } from '@playwright/test';
import { goToAuthPage } from '../helpers/global.js';


test('Verify if the user can toggle "Show/Hide" Password', async ({ page }) => {
  // Step 1: Navigate to the login page
  await goToAuthPage(page);

  // Step 2: Fill in valid email/username
  await page.getByPlaceholder('Email').fill('admin');

  // Step 3: Fill in invalid password
  const passwordField = page.getByPlaceholder('Password');
  await passwordField.fill('654321');

  // Step 3a: Verify password visibility toggle functionality
  console.log('Testing password Show/Hide toggle...');
  
  // Get the toggle button
  const toggleButton = page.getByRole('button').filter({ hasText: /^$/ });
  
  // Verify initial state - password hidden
  await expect(passwordField).toHaveAttribute('type', 'password');
  console.log('✓ Password field is initially hidden');
  
  // Check if eye icon is present (hidden state icon)
  const eyeIconHidden = page.locator('svg[data-icon="eye"], .eye-icon, [class*="eye"]:not([class*="eye-off"]):not([class*="eye-slash"])').first();
  if (await eyeIconHidden.isVisible().catch(() => false)) {
    console.log('✓ Eye icon (show) is visible');
  }
  
  // Click to show password
  await toggleButton.click();
  
  // Verify password is now visible
  await expect(passwordField).toHaveAttribute('type', 'text');
  console.log('✓ Password is now visible as text');
  
  // Check if eye-slash/eye-off icon is present (visible state icon)
  const eyeIconVisible = page.locator('svg[data-icon="eye-slash"], svg[data-icon="eye-off"], .eye-off-icon, [class*="eye-off"], [class*="eye-slash"]').first();
  if (await eyeIconVisible.isVisible().catch(() => false)) {
    console.log('✓ Eye-off icon (hide) is visible');
  }
  
  // Verify the actual value is displayed correctly
  await expect(passwordField).toHaveValue('654321');
  console.log('✓ Password value is correct and visible');
  
  // Toggle back to hidden state before proceeding
  await toggleButton.click();
  await expect(passwordField).toHaveAttribute('type', 'password');
  console.log('✓ Password toggled back to hidden state');

  // Step 4: Click the login button
  console.log('Attempting login with invalid credentials...');
  
  // Set up response listener for the login API call
  const responsePromise = page.waitForResponse(
    res => res.url().includes('/auth/login') || res.url().includes('/login'),
    { timeout: 10000 }
  ).catch(() => null);
  
  await page.getByRole('button', { name: 'Log In' }).click();
  
  // Wait for response and log status
  const response = await responsePromise;
  if (response) {
    console.log(`Login response status: ${response.status()}`);
  }

  // Step 5: Verify the error message is displayed
  await expect(page.getByText('Your email and/or password do')).toBeVisible({ timeout: 10000 });
  console.log('✓ Error message is displayed');
  
  // Step 6: Ensure the user stays on the login page
  await expect(page).toHaveURL(/.*d28hbaebvkopun\.cloudfront\.net\/auth.*/);
  console.log('✓ User remains on login page');
  
  // Step 7: Verify login button is still enabled (user can retry)
  const loginButton = page.getByRole('button', { name: 'Log In' });
  await expect(loginButton).toBeEnabled();
  console.log('✓ Login button is still enabled for retry');
  
  console.log('✅ Password Show/Hide toggle test completed successfully');
});