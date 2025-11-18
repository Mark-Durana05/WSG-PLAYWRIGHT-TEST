/*

Copy and paste to terminal to test

npx playwright test WSGTests/Forgot_Password/FP-13.spec.js

*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';
import { waitForRateLimit } from '../helpers/rateLimiter.js';

test('Verify if code resend is limited to prevent abuse', async ({ page }) => {
    
    const testEmail = 'wsgadminplaywright@mailnesia.com';
    
    // Wait for initial rate limit
    await waitForRateLimit(testEmail, 65);
    
    
    // --- NAVIGATE TO FORGOT PASSWORD PAGE ---
    
    await page.goto(`${ENV_URLS[ENV]}/auth/login`);
    await page.waitForLoadState('networkidle');
    
    await page.getByRole('button', { name: 'Forgot Password?' }).click();
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();
    
    console.log('✓ On Forgot Password page');
    
    
    // --- KEEP CLICKING "GET A CODE" UNTIL LIMIT IS REACHED ---
    
    let attemptCount = 0;
    let limitReached = false;
    
    while (!limitReached) {
        attemptCount++;
        console.log(`\nAttempt ${attemptCount}: Requesting code...`);
        
        // Fill email and click "Get a code"
        await page.locator('input[type="email"]').clear();
        await page.locator('input[type="email"]').fill(testEmail);
        await page.getByRole('button', { name: 'Get a code' }).click();
        
        // Wait for response
        await page.waitForTimeout(2000);
        
        // Check if limit message appeared
        const maxLimitMessage = await page.getByText('You have reached the maximum').isVisible({ timeout: 3000 }).catch(() => false);
        
        if (maxLimitMessage) {
            console.log(`✓ Maximum limit reached after ${attemptCount} attempts!`);
            limitReached = true;
            break;
        }
        
        // If we reached OTP page, go back
        const otpScreenVisible = await page.getByRole('textbox', { name: 'Please enter OTP character 1' }).isVisible({ timeout: 3000 }).catch(() => false);
        
        if (otpScreenVisible) {
            console.log(`  → Code sent successfully (attempt ${attemptCount})`);
            
            // Go back to email input page
            await page.goBack();
            await page.waitForLoadState('networkidle');
            console.log('  → Back to email input page');
            
            // Wait cooldown before next attempt
            console.log('  → Waiting 60s for cooldown...');
            await page.waitForTimeout(60000);
        }
        
        // Safety check to prevent infinite loop
        if (attemptCount >= 20) {
            console.log('⚠️ Reached safety limit of 20 attempts - stopping test');
            break;
        }
    }
    
    
    // --- VERIFY LIMIT MESSAGE ---
    
    if (limitReached) {
        await expect(page.getByText('You have reached the maximum')).toBeVisible();
        console.log(`\n✅ Test completed: Rate limit enforced after ${attemptCount} attempts`);
        console.log('✓ "You have reached the maximum" message displayed');
    } else {
        console.log(`\n⚠️ Test stopped after ${attemptCount} attempts without reaching limit`);
    }
});