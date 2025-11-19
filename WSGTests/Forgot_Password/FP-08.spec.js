/*

Copy and paste to terminal to test

npx playwright test WSGTests/Forgot_Password/FP-08.spec.js

*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';
import { waitForRateLimit } from '../helpers/rateLimiter.js';

test('Verify if Code expires after a set time and user is prompted to request a new one', async ({ page, context }) => {
    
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
    
    // 4. Enter email and request code
    await page.locator('input[type="email"]').click();
    await page.locator('input[type="email"]').fill(testEmail);
    await page.getByRole('button', { name: 'Get a code' }).click();
    
    // 5. Verify OTP input fields appear
    await expect(page.getByRole('textbox', { name: 'Please enter OTP character 1' })).toBeVisible({ timeout: 10000 });
    
    console.log(`✓ Code request submitted for: ${testEmail}`);
    
    
    // --- PART 2: ENTER INVALID OTP CODE ---
    
    // 11. Enter each digit of the OTP code
    
    await page.getByRole('textbox', { name: 'Please enter OTP character 1' }).fill('1');
    await page.getByRole('textbox', { name: 'Please enter OTP character 2' }).fill('0');
    await page.getByRole('textbox', { name: 'Please enter OTP character 3' }).fill('6');
    await page.getByRole('textbox', { name: 'Please enter OTP character 4' }).fill('7');
    await page.getByRole('textbox', { name: 'Please enter OTP character 5' }).fill('4');
    await page.getByRole('textbox', { name: 'Please enter OTP character 6' }).fill('3');
    
    console.log('✓ OTP code entered');

    // 12. Verify error message for invalid/expired code
    await expect(page.getByLabel('Notifications Alt+T').getByText('Incorrect Verification Code')).toBeVisible();
    //await expect(page.getByText('Incorrect Verification Code')).toBeVisible();
    

    await expect(page.getByRole('button', { name: 'Resend Code' })).toBeVisible({ timeout: 300000 });
    console.log('✅ Test completed: Error message displayed for invalid/expired code');
});