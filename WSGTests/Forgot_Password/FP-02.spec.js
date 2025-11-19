/*

Copy and paste to terminal to test

npx playwright test WSGTests/Forgot_Password/FP-02.spec.js

*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';
import { waitForRateLimit } from '../helpers/rateLimiter.js'; 

test('Verify if the system sends a Code when user submits valid email', async ({ page, context }) => {
    
    // Use existing test account
    const testEmail = 'wsgadminplaywright@mailnesia.com';
    const emailPrefix = testEmail.split('@')[0];
    
    await waitForRateLimit(testEmail, 65);

    // --- PART 1: NAVIGATE TO FORGOT PASSWORD PAGE ---
    
    // 1. Navigate to login page
    await page.goto(`${ENV_URLS[ENV]}/auth/login`);
    await page.waitForLoadState('networkidle');
    
    // 2. Click 'Forgot Password?' button
    await page.getByRole('button', { name: 'Forgot Password?' }).click();
    
    // 3. Verify forgot password page loaded
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();
    
    
    // --- PART 2: SUBMIT EMAIL AND REQUEST CODE ---
    
    // 4. Enter the valid email address
    await page.locator('input[type="email"]').click();
    await page.locator('input[type="email"]').fill(testEmail);
    
    // 5. Click 'Get a code' button
    await page.getByRole('button', { name: 'Get a code' }).click();
    
    // 6. Verify OTP input fields appear (indicates code was requested)
    await expect(page.getByRole('textbox', { name: 'Please enter OTP character 1' })).toBeVisible({ timeout: 10000 });
    
    console.log(`✓ Code request submitted for: ${testEmail}`);
    
    
    // --- PART 3: VERIFY CODE IN MAILNESIA INBOX ---
    
    // 7. Open Mailnesia inbox in new page
    const mailnesiaPage = await context.newPage();
    const inboxUrl = `https://mailnesia.com/mailbox/${emailPrefix}`;
    await mailnesiaPage.goto(inboxUrl);
    
    console.log(`Checking email inbox for reset code: ${testEmail}`);
    
    // 8. Dismiss cookie/welcome popup if present
    await mailnesiaPage.getByRole('button', { name: 'OK' }).click().catch(() => {});
    
    // 9. Wait for the password reset email to appear
    const resetEmailLocator = mailnesiaPage.getByRole('link', { name: /Wsg Api/i }).first();
    await resetEmailLocator.waitFor({ state: 'visible', timeout: 20000 });
    
    console.log('✓ Password reset email found in inbox');
    
    // 10. Click the email to open it
    await resetEmailLocator.click();
    await mailnesiaPage.waitForLoadState('networkidle');
    
    // 11. Extract the OTP code from email body
    const emailBodyContent = await mailnesiaPage.locator('body').innerText();
    
    // Look for 6-digit OTP code
    const codeRegex = /\b(\d{6})\b/;
    const match = emailBodyContent.match(codeRegex);
    let otpCode = '';
    
    if (match && match[1]) {
        otpCode = match[1];
    }
    
    if (otpCode.length === 0) {
        throw new Error('Could not find the 6-digit OTP code in the email. Email body content: ' + emailBodyContent.substring(0, 500));
    }
    
    console.log(`✓ OTP code extracted: ${otpCode}`);
    
    // 12. Verify OTP code format
    expect(otpCode).toBeTruthy();
    expect(otpCode).toMatch(/^\d{6}$/); // Exactly 6 digits
    
    // 13. Verify the OTP code is visible in the email (additional check)
    await expect(mailnesiaPage.getByText(otpCode)).toBeVisible();
    
    // 14. Close Mailnesia page
    await mailnesiaPage.close();
    
    console.log('✅ Test completed: System successfully sent 6-digit OTP code to valid email');
    
    // Note: We don't enter the OTP or complete password reset in this test
    // This test only verifies that the code is sent successfully
});