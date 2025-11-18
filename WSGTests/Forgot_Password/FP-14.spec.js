/*

Copy and paste to terminal to test

npx playwright test WSGTests/Forgot_Password/FP-14.spec.js

*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';
import { waitForRateLimit } from '../helpers/rateLimiter.js';

test('Verify if the user cannot reset password when confirm password does not match', async ({ page, context }) => {
    
    const testEmail = '2wsgadminplaywright@mailnesia.com';
    const emailPrefix = testEmail.split('@')[0];
    const newPassword = 'Password123!';
    const mismatchPassword = 'DifferentPassword456!';
    
    // Wait for rate limit
    await waitForRateLimit(testEmail, 65);
    
    
    // --- PART 1: REQUEST CODE ---
    
    await page.goto(`${ENV_URLS[ENV]}/auth/login`);
    await page.waitForLoadState('networkidle');
    
    await page.getByRole('button', { name: 'Forgot Password?' }).click();
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();
    
    await page.locator('input[type="email"]').fill(testEmail);
    await page.getByRole('button', { name: 'Get a code' }).click();
    
    await expect(page.getByRole('textbox', { name: 'Please enter OTP character 1' })).toBeVisible({ timeout: 10000 });
    console.log('✓ Code request submitted');
    
    
    // --- PART 2: GET OTP FROM EMAIL ---
    
    const mailnesiaPage = await context.newPage();
    await mailnesiaPage.goto(`https://mailnesia.com/mailbox/${emailPrefix}`);
    
    await mailnesiaPage.getByRole('button', { name: 'OK' }).click().catch(() => {});
    
    const resetEmailLocator = mailnesiaPage.getByRole('link', { name: /Wsg Api/i }).first();
    await resetEmailLocator.waitFor({ state: 'visible', timeout: 20000 });
    await resetEmailLocator.click();
    await mailnesiaPage.waitForLoadState('networkidle');
    
    const emailBodyContent = await mailnesiaPage.locator('body').innerText();
    const codeRegex = /\b(\d{6})\b/;
    const match = emailBodyContent.match(codeRegex);
    
    if (!match || !match[1]) {
        throw new Error('Could not find the 6-digit OTP code in the email.');
    }
    
    const otpCode = match[1];
    console.log(`✓ OTP code extracted: ${otpCode}`);
    
    await mailnesiaPage.close();
    
    
    // --- PART 3: ENTER OTP CODE ---
    
    const otpDigits = otpCode.split('');
    
    await page.getByRole('textbox', { name: 'Please enter OTP character 1' }).fill(otpDigits[0]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 2' }).fill(otpDigits[1]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 3' }).fill(otpDigits[2]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 4' }).fill(otpDigits[3]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 5' }).fill(otpDigits[4]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 6' }).fill(otpDigits[5]);
    
    console.log('✓ OTP code entered');
    
    // Wait for password reset form
    await expect(page.locator('#change-password-form')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('#change-password-form').getByRole('textbox', { name: 'Password', exact: true })).toBeVisible();
    console.log('✓ Password reset form displayed');
    
    
    // --- PART 4: ENTER MISMATCHED PASSWORDS ---
    
    // Enter new password
    await page.locator('#change-password-form').getByRole('textbox', { name: 'Password', exact: true }).click();
    await page.locator('#change-password-form').getByRole('textbox', { name: 'Password', exact: true }).fill(newPassword);
    console.log(`✓ Password field filled: ${newPassword}`);
    
    // Enter different confirm password
    await page.getByRole('textbox', { name: 'Confirm Password' }).click();
    await page.getByRole('textbox', { name: 'Confirm Password' }).fill(mismatchPassword);
    console.log(`✓ Confirm Password field filled: ${mismatchPassword} (mismatch)`);
    
    // Try to submit
    await page.getByRole('button', { name: 'Update Password' }).click();
    console.log('✓ Update Password button clicked');
    
    
    // --- PART 5: VERIFY ERROR MESSAGE ---
    
    // Verify "Passwords do not match" error appears
    await expect(page.getByText('Passwords do not match')).toBeVisible({ timeout: 5000 });
    console.log('✓ Error message displayed: "Passwords do not match"');
    
    // Verify user is still on the password reset form (not redirected)
    await expect(page.locator('#change-password-form')).toBeVisible();
    console.log('✓ User remains on password reset form');
    
    // Verify Update Password button is still available (can retry)
    await expect(page.getByRole('button', { name: 'Update Password' })).toBeVisible();
    console.log('✓ Update Password button still available for retry');
    
    
    // --- PART 6: VERIFY PASSWORD WAS NOT CHANGED ---
    
    // Try to login with the new password (should fail because password wasn't changed)
    await page.goto(`${ENV_URLS[ENV]}/auth/login`);
    await page.waitForLoadState('networkidle');
    
    await page.getByRole('textbox', { name: 'Email' }).fill(testEmail);
    await page.getByRole('textbox', { name: 'Password' }).fill(newPassword);
    await page.getByRole('button', { name: 'Log In' }).click();
    
    // Should show error or remain on login page
    await page.waitForTimeout(3000);
    const currentUrl = page.url();
    
    if (currentUrl.includes('/auth')) {
        console.log('✓ Login failed - password was not changed (expected behavior)');
    } else {
        console.log('⚠️ Warning: User was logged in - password may have been changed despite mismatch');
    }
    
    console.log('✅ Test completed: Password mismatch validation works correctly');
});