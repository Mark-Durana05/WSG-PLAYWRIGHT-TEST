import { test, expect } from '@playwright/test';
import { goToAuthPage } from '../helpers/global.js';

// LGN-02: Invalid email with valid password should not log in

test('User cannot login with invalid email and valid password', async ({ page }) => {
  // Step 1: Navigate to the login page
  await goToAuthPage(page);

  // Step 2: Fill in invalid email
  await page.getByPlaceholder('Email').fill('WrongUsername');

  // Step 3: Fill in valid password
  await page.getByPlaceholder('Password').fill('123456');

  // Step 4: Click the login button
  await page.getByRole('button', { name: 'Log In' }).click();

  // Step 5: Verify the error message is displayed
  await expect(page.getByText('Your email and/or password do')).toBeVisible();
  
  // Step 6: Ensure the user stays on the login page
  await expect(page).toHaveURL(/.*d28hbaebvkopun.cloudfront\.net\/auth.*/);

  });
