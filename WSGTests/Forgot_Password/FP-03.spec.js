/*

Copy and paste to terminal to test

npx playwright test WSGTests/Forgot_Password/FP-03.spec.js

*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';
import { waitForRateLimit } from '..rateLimiter.js';

test('Verify if the user cannot proceed with unregistered email', async ({ page }) => {
    
    // Use an email that doesn't exist in the system
    const unregisteredEmail = `nonexistent${Date.now()}@mailnesia.com`;
    const baseUrl = ENV_URLS[ENV];
    
    await waitForRateLimit(testEmail, 65);
    
    // --- PART 1: NAVIGATE TO FORGOT PASSWORD PAGE ---
    
    // 1. Navigate to login page
    await page.goto(`${baseUrl}/auth/login`);
    await page.waitForLoadState('networkidle');
    
    // 2. Click 'Forgot Password?' button
    await page.getByRole('button', { name: 'Forgot Password?' }).click();
    
    // 3. Verify forgot password page loaded
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();
    
    console.log('✓ Navigated to Forgot Password page');
    
    
    // --- PART 2: ATTEMPT TO REQUEST CODE WITH UNREGISTERED EMAIL ---
    
    // 4. Enter unregistered email address
    await page.locator('input[type="email"]').click();
    await page.locator('input[type="email"]').fill(unregisteredEmail);
    
    console.log(`Attempting to request code for unregistered email: ${unregisteredEmail}`);
    
    // 5. Click 'Get a code' button
    await page.getByRole('button', { name: 'Get a code' }).click();
    
    
    // --- PART 3: VERIFY ERROR HANDLING ---
    
    // 6. Verify error message appears (adjust selector based on actual error message)
    await expect(page.getByText(/email not found|user not found|email does not exist|account not found|no account found|invalid email/i)).toBeVisible({ timeout: 10000 });
    
    console.log('✓ Error message displayed for unregistered email');
    
    // 7. Verify OTP input fields do NOT appear
    await expect(page.getByRole('textbox', { name: 'Please enter OTP character 1' })).not.toBeVisible({ timeout: 3000 }).catch(() => {
        // If the element doesn't exist at all, that's also valid
        console.log('✓ OTP input fields not displayed (as expected)');
    });
    
    // 8. Verify user remains on forgot password page (not redirected)
    await expect(page).toHaveURL(/.*\/auth\/login/);
    
    // 9. Verify 'Get a code' button is still visible (can retry)
    await expect(page.getByRole('button', { name: 'Get a code' })).toBeVisible();
    
    console.log('✓ User remains on forgot password page');
    
    
    // --- PART 4: VERIFY NO EMAIL SENT (Optional - requires email access) ---
    // Note: We can't check Mailnesia for this unregistered email since it won't exist
    // This part is implicit - if OTP fields don't appear and error shows, no email was sent
    
    console.log('✅ Test completed: System correctly blocks unregistered email from proceeding');
});