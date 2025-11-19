/*

Copy and paste to terminal to test

npx playwright test WSGTests/Forgot_Password/FP-11.spec.js

*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';
import { waitForRateLimit } from '../helpers/rateLimiter.js';

test('Verify if systems prevents brute force code attempts', async ({ page, context }) => {
    
    // Use existing test account
    const testEmail = 'wsgadminplaywright@mailnesia.com';
    
    await waitForRateLimit(testEmail, 65);
    // --- PART 1: REQUEST PASSWORD RESET CODE ---
    
    // 1. Navigate to login page
    await page.goto(`${ENV_URLS[ENV]}/auth/login`);
    await page.waitForLoadState('networkidle');
    
    // 2. Click 'Forgot Password?' button
    await page.getByRole('button', { name: 'Forgot Password?' }).click();
    
    // 3. Verify forgot password page loaded
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();
    
    // 4. Enter email and request code (retry until lockout message appears)
    const maxAttempts = 20;
    let attempts = 0;
    let locked = false;

    const notifLocator = page.getByLabel('Notifications Alt+T').getByText('You have reached the maximum');
    const textLocator = page.getByText('You have reached the maximum');

    for (let i = 1; i <= maxAttempts; i++) {
      attempts = i;
      // fill and request code
      await page.locator('input[type="email"]').fill(testEmail);
      await page.getByRole('button', { name: 'Get a code' }).click();

      // return to entry to trigger another attempt — skip if not present
      const backBtn = page.getByRole('button', { name: 'Back' });
      const forgotHeading = page.getByRole('heading', { name: 'Forgot Password?' });

      if (await backBtn.count() > 0) {
        await backBtn.click();
        // only wait for heading if it exists in DOM
        if (await forgotHeading.count() > 0) {
          await forgotHeading.waitFor({ state: 'visible', timeout: 5000 });
        } else {
          // short safety pause if heading not present
          await page.waitForTimeout(500);
        }
      } else {
        // If there's no Back button, ensure at least the heading is visible before retrying
        if (await forgotHeading.count() > 0) {
          await forgotHeading.waitFor({ state: 'visible', timeout: 2000 }).catch(() => {});
        } else {
          // neither element present — short pause and continue
          await page.waitForTimeout(500);
        }
      }

      // check for lockout message (short timeout)
      try {
        await notifLocator.waitFor({ state: 'visible', timeout: 1500 });
        locked = true;
        break;
      } catch {
        // not visible yet, try checking the generic text locator as fallback
        try {
          await textLocator.waitFor({ state: 'visible', timeout: 1500 });
          locked = true;
          break;
        } catch {
          // still not locked, brief pause then next attempt
          await page.waitForTimeout(500);
        }
      }
    }

    // Final assertions / logging
    console.log(`Attempts performed: ${attempts}`);
    if (!locked) {
      throw new Error(`Lockout message did not appear after ${maxAttempts} attempts (performed ${attempts})`);
    }

    await expect(notifLocator).toBeVisible();
    //await expect(textLocator).toBeVisible();
    
    console.log('✅ Test completed: Error message displayed for invalid/expired code');
});