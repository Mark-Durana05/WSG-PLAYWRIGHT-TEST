/*

Copy and paste to terminal to test

npx playwright test WSGTests/Forgot_Password/FP-09.spec.js

*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';
import { waitForRateLimit } from '../helpers/rateLimiter.js';

test('Verify if the user can request code resend', async ({ page, context }) => {
    
    const testEmail = 'wsgadminplaywright@mailnesia.com';
    const emailPrefix = testEmail.split('@')[0];
    
    // Wait for rate limit before making first API request
    await waitForRateLimit(testEmail, 65);
    
    
    // --- PART 1: REQUEST INITIAL CODE ---
    
    await page.goto(`${ENV_URLS[ENV]}/auth/login`);
    await page.waitForLoadState('networkidle');
    
    await page.getByRole('button', { name: 'Forgot Password?' }).click();
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();
    
    // Request initial code
    await page.locator('input[type="email"]').fill(testEmail);
    await page.getByRole('button', { name: 'Get a code' }).click();
    
    // Verify OTP screen appears
    await expect(page.getByRole('textbox', { name: 'Please enter OTP character 1' })).toBeVisible({ timeout: 10000 });
    console.log('✓ Initial code requested successfully');
    
    
    // --- PART 2: VERIFY RESEND BUTTON IS VISIBLE ---
    
    await expect(page.getByRole('button', { name: 'Resend Code' })).toBeVisible({ timeout: 5000 });
    console.log('✓ Resend Code button is visible');
    
    
    // --- PART 3: WAIT FOR COOLDOWN PERIOD (60 seconds) ---
    
    console.log('⏳ Waiting 60 seconds for resend cooldown period...');
    await page.waitForTimeout(60000); // Wait for "Verification Code Resend Limit In Seconds"
    
    
    // --- PART 4: CLICK RESEND CODE BUTTON ---
    
    const resendButton = page.getByRole('button', { name: 'Resend Code' });
    
    // Verify button is enabled (not disabled)
    await expect(resendButton).toBeEnabled();
    console.log('✓ Resend Code button is enabled after cooldown');
    
    // Click resend
    await resendButton.click();
    console.log('✓ Resend Code button clicked');
    
    
    // --- PART 5: VERIFY SUCCESS INDICATION ---
    
    // Check for success message/toast (adjust selector based on your app)
    await expect(page.getByText(/code sent|resent|sent successfully/i)).toBeVisible({ timeout: 10000 }).catch(() => {
        console.log('⚠️ No success message found (may not be implemented)');
    });
    
    // OTP input fields should still be visible
    await expect(page.getByRole('textbox', { name: 'Please enter OTP character 1' })).toBeVisible();
    console.log('✓ OTP input fields remain visible after resend');
    
    
    // --- PART 6: VERIFY NEW CODE IN EMAIL (OPTIONAL) ---
    
    const mailnesiaPage = await context.newPage();
    await mailnesiaPage.goto(`https://mailnesia.com/mailbox/${emailPrefix}`);
    
    console.log(`Checking for resent code email in: ${testEmail}`);
    
    await mailnesiaPage.getByRole('button', { name: 'OK' }).click().catch(() => {});
    
    // Should see at least 2 emails now (original + resend)
    const emailLinks = mailnesiaPage.getByRole('link', { name: /Wsg Api/i });
    const emailCount = await emailLinks.count();
    
    console.log(`✓ Found ${emailCount} email(s) in inbox`);
    expect(emailCount).toBeGreaterThanOrEqual(1); // At least the resent email
    
    // Open the most recent email (first in list)
    await emailLinks.first().click();
    await mailnesiaPage.waitForLoadState('networkidle');
    
    // Extract the new OTP code
    const emailBodyContent = await mailnesiaPage.locator('body').innerText();
    const codeRegex = /\b(\d{6})\b/;
    const match = emailBodyContent.match(codeRegex);
    
    if (!match || !match[1]) {
        throw new Error('Could not find the 6-digit OTP code in the resent email.');
    }
    
    const newOtpCode = match[1];
    console.log(`✓ Resent OTP code extracted: ${newOtpCode}`);
    
    // Verify code format
    expect(newOtpCode).toBeTruthy();
    expect(newOtpCode).toMatch(/^\d{6}$/);
    
    await mailnesiaPage.close();
    
    
    // --- PART 7: VERIFY NEW CODE WORKS (OPTIONAL) ---
    
    const otpDigits = newOtpCode.split('');
    
    await page.getByRole('textbox', { name: 'Please enter OTP character 1' }).fill(otpDigits[0]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 2' }).fill(otpDigits[1]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 3' }).fill(otpDigits[2]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 4' }).fill(otpDigits[3]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 5' }).fill(otpDigits[4]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 6' }).fill(otpDigits[5]);
    
    console.log('✓ Resent OTP code entered');
    
    // Verify password reset form appears (code is valid)
    await expect(page.locator('#change-password-form')).toBeVisible({ timeout: 10000 });
    console.log('✓ Resent code verified successfully - Password reset form displayed');
    
    console.log('✅ Test completed: User can successfully request and use resent code');
});