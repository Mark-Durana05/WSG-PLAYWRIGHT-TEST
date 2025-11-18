/*

Copy and paste to terminal to test

npx playwright test WSGTests/Forgot_Password/FP-10.spec.js --headed --workers=1

*/

import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js';
import { waitForRateLimit } from '../helpers/rateLimiter.js';

test('Verify OTP inputs accept any characters and system shows incorrect code for wrong OTPs', async ({ page }) => {
  const testEmail = 'wsgadminplaywright@mailnesia.com';

  // ensure not hitting rate limits before requesting code
  await waitForRateLimit(testEmail, 65);

  // navigate to login -> forgot password -> request code
  await page.goto(`${ENV_URLS[ENV]}/auth/login`);
  await page.waitForLoadState('networkidle');

  await page.getByRole('button', { name: 'Forgot Password?' }).click();
  await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();

  await page.locator('input[type="email"]').fill(testEmail);
  await page.getByRole('button', { name: 'Get a code' }).click();

  // Wait for OTP input fields
  const otpField = (n) => page.getByRole('textbox', { name: `Please enter OTP character ${n}` });
  await expect(otpField(1)).toBeVisible({ timeout: 10000 });
  console.log('✓ OTP input screen displayed');

  // helper to fill OTP and assert values + incorrect-code message
  async function fillAndAssert(values, label) {
    // fill all fields
    for (let i = 0; i < values.length; i++) {
      await otpField(i + 1).fill(values[i]);
    }
    // verify each field kept the typed value
    for (let i = 0; i < values.length; i++) {
      const val = await otpField(i + 1).inputValue();
      expect(val).toBe(values[i]);
    }
    // system should show Incorrect Verification Code for wrong OTP
    await expect(page.getByLabel('Notifications Alt+T').getByText('Incorrect Verification Code')).toBeVisible({ timeout: 50000 });
    console.log(`✓ ${label}: fields accepted input and incorrect-code message shown`);
    // clear for next test
    for (let i = 0; i < values.length; i++) {
      await otpField(i + 1).clear();
    }
  }

  // PART 2: letters
  await fillAndAssert(['A','B','C','D','E','F'], 'Letter input test');

  // PART 3: special characters
  await fillAndAssert(['!','@','#','$','%','&'], 'Special character input test');

  // PART 4: numeric input (still incorrect unless correct code)
  await fillAndAssert(['1','2','3','4','5','6'], 'Numeric input test');

  // PART 5: mixed input
  await fillAndAssert(['1','A','3','B','5','C'], 'Mixed alphanumeric input test');

  console.log('✅ Test completed: OTP inputs accept any characters and system responds with incorrect-code for wrong OTPs');
});