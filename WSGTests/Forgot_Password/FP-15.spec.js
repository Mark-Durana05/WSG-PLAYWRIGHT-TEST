/*

Copy and paste to terminal to test

npx playwright test WSGTests/Forgot_Password/FP-15.spec.js

*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';
import { waitForRateLimit } from '../helpers/rateLimiter.js';

test('Same with FP-06: Verify if user is redirected to login after successful reset and can log in with new password', async ({ page, context }) => {
    
    // Use existing test account
    const testEmail = 'wsgadminplaywright@mailnesia.com';
    const emailPrefix = testEmail.split('@')[0];
    const newPassword = 'NewPassword123!';
    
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
    
    
    // --- PART 2: GET OTP CODE FROM MAILNESIA ---
    
    // 6. Open Mailnesia inbox
    const mailnesiaPage = await context.newPage();
    await mailnesiaPage.goto(`https://mailnesia.com/mailbox/${emailPrefix}`);
    
    // 7. Dismiss popup
    await mailnesiaPage.getByRole('button', { name: 'OK' }).click().catch(() => {});
    
    // 8. Find and open the reset email
    const resetEmailLocator = mailnesiaPage.getByRole('link', { name: /Wsg Api/i }).first();
    await resetEmailLocator.waitFor({ state: 'visible', timeout: 20000 });
    await resetEmailLocator.click();
    await mailnesiaPage.waitForLoadState('networkidle');
    
    // 9. Extract OTP code
    const emailBodyContent = await mailnesiaPage.locator('body').innerText();
    const codeRegex = /\b(\d{6})\b/;
    const match = emailBodyContent.match(codeRegex);
    
    if (!match || !match[1]) {
        throw new Error('Could not find the 6-digit OTP code in the email.');
    }
    
    const otpCode = match[1];
    console.log(`✓ OTP code extracted: ${otpCode}`);
    
    // 10. Close Mailnesia page
    await mailnesiaPage.close();
    
    
    // --- PART 3: ENTER OTP CODE ---
    
    // 11. Enter each digit of the OTP code
    const otpDigits = otpCode.split('');
    
    await page.getByRole('textbox', { name: 'Please enter OTP character 1' }).fill(otpDigits[0]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 2' }).fill(otpDigits[1]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 3' }).fill(otpDigits[2]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 4' }).fill(otpDigits[3]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 5' }).fill(otpDigits[4]);
    await page.getByRole('textbox', { name: 'Please enter OTP character 6' }).fill(otpDigits[5]);
    
    console.log('✓ OTP code entered');
    
    // 12. Wait for password reset form to appear (indicates OTP was accepted)
    await expect(page.locator('#change-password-form')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('#change-password-form').getByRole('textbox', { name: 'Password', exact: true })).toBeVisible();
    
    console.log('✓ OTP verified - Password reset form displayed');
    
    
    // --- PART 4: SET NEW PASSWORD ---
    
    // 13. Enter new password
    await page.locator('#change-password-form').getByRole('textbox', { name: 'Password', exact: true }).click();
    await page.locator('#change-password-form').getByRole('textbox', { name: 'Password', exact: true }).fill(newPassword);
    
    // 14. Confirm new password
    await page.getByRole('textbox', { name: 'Confirm Password' }).click();
    await page.getByRole('textbox', { name: 'Confirm Password' }).fill(newPassword);
    
    console.log('✓ New password entered');
    
    // 15. Click 'Update Password' button
    await page.getByRole('button', { name: 'Update Password' }).click();
    
    // 16. Verify password update success (redirected to login or success message)
    await expect(page).toHaveURL(/.*\/auth\/login/, { timeout: 15000 });
    // Or check for success message if it stays on the same page:
    // await expect(page.getByText(/password updated|password changed|success/i)).toBeVisible({ timeout: 10000 });
    
    console.log('✓ Password successfully updated');
    
    
    // --- PART 5: VERIFY LOGIN WITH NEW PASSWORD ---
    
    // 17. Login with new password
    await page.getByRole('textbox', { name: 'Email' }).click();
    await page.getByRole('textbox', { name: 'Email' }).fill(testEmail);
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill(newPassword);
    await page.getByRole('button', { name: 'Log In' }).click();
    
    // 18. Verify successful login
    await expect(page).toHaveURL(/.*\/wsg\/project/, { timeout: 15000 });
    await expect(page.getByRole('link', { name: 'company logo' })).toBeVisible();
    
    console.log('✅ Test completed: User successfully reset password and logged in');
});