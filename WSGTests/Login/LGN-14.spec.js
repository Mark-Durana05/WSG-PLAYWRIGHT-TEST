// // Run this test with:
// /*

// Whole folder: 
// npx playwright test WSGTests/Login --project=chromium --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Single file:
// npx playwright test WSGTests/Login/LGN-14.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000 --headed

// Headless mode (recommended for CI/CD):
// npx playwright test WSGTests/Login/LGN-14.spec.js --workers=1 --retries=0 --reporter=list,html --timeout=60000
// */

// import { test, expect } from '@playwright/test';
// import { goToAuthPage } from '../helpers/global.js';


// test('Verify if the user session persists after refresh', async ({ page }) => {
//   // Step 1: Navigate to the login page
//   await goToAuthPage(page);
//   await page.waitForLoadState('networkidle');
//   // Step 2: Fill in valid email
//   await page.getByPlaceholder('Email').fill('admin@jlabs.team');

//   // Step 3: Fill in valid password
//   await page.getByPlaceholder('Password').fill('123456');

//   // Step 4: Set up response listener for the login API call
//   const responsePromise = page.waitForResponse(
//     res => res.url().includes('/auth/login') || res.url().includes('/login'),
//     { timeout: 15000 }
//   );

//   // Step 5: Click the login button
//   await page.getByRole('button', { name: 'Log In' }).click();

//   // Step 6: Wait for the response and verify successful login
//   const response = await responsePromise;
//   console.log(`Login response status: ${response.status()}`);

//   // Step 7: Wait for navigation to authenticated area (dashboard/home)
//   await page.waitForURL(/^(?!.*\/auth).*/, { timeout: 15000 });
  
//   // Step 8: Verify user is logged in (not on auth page)
//   await expect(page).not.toHaveURL(/.*d28hbaebvkopun\.cloudfront\.net\/auth.*/);
//   const urlBeforeRefresh = page.url();
//   console.log(`✓ User logged in successfully. Current URL: ${urlBeforeRefresh}`);

//   // Step 9: Wait for any post-login loading to complete
//   await page.waitForLoadState('networkidle');

//   // Step 10: Capture user indicator before refresh (e.g., username, profile icon)
//   // Adjust selector based on your app's UI
//   const userIndicator = page.locator('[class*="user"], [class*="profile"], [data-testid*="user"]').first();
//   const hasUserIndicator = await userIndicator.isVisible().catch(() => false);
  
//   if (hasUserIndicator) {
//     console.log('✓ User indicator found before refresh');
//   }

//   // Step 11: Refresh the page
//   console.log('Refreshing page...');
//   await page.reload({ waitUntil: 'networkidle' });

//   // Step 12: Verify user remains logged in after refresh
//   await page.waitForLoadState('domcontentloaded');
  
//   // Step 13: Check user is still not on auth page
//   await expect(page).not.toHaveURL(/.*d28hbaebvkopun\.cloudfront\.net\/auth.*/);
//   const urlAfterRefresh = page.url();
//   console.log(`✓ After refresh, current URL: ${urlAfterRefresh}`);

//   // Step 14: Verify user stayed on the same page or authenticated area
//   expect(urlAfterRefresh).toBe(urlBeforeRefresh);

//   // Step 15: Verify user indicator still present (session maintained)
//   if (hasUserIndicator) {
//     await expect(userIndicator).toBeVisible({ timeout: 10000 });
//     console.log('✓ User indicator still present after refresh');
//   }

//   // Step 16: Verify no redirect to login page happened
//   await page.waitForTimeout(2000); // Brief wait to catch any delayed redirects
//   await expect(page).not.toHaveURL(/.*\/auth.*/);
  
//   console.log('✅ User session persisted successfully after page refresh');
// });