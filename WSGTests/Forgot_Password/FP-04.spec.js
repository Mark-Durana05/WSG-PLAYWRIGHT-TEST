/*

Copy and paste to terminal to test

npx playwright test WSGTests/Forgot_Password/FP-04.spec.js

*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';

test('Verify if the user can enter and validate code', async ({ page, context }) => {
    
    // Use existing test account
    const testEmail = 'wsgadminplaywright@mailnesia.com';
    const emailPrefix = testEmail.split('@')[0];
    const newPassword = 'NewPassword123!';
    
    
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
    await expect(page.getByRole('heading', { name: 'Update Your Password' })).toBeVisible();

});