// import { test, expect } from '@playwright/test'; // Make sure 'expect' is imported
// import { AUTH_FILE } from '../helpers/constants.js';

// test.use({ storageState: AUTH_FILE });

// test('My test using saved login', async ({ page }) => {
//   // Navigate to the protected page
//   await page.goto('https://d28hbaebvkopun.cloudfront.net/wsg/project');

//   // Wait for the network to be idle, suggesting the page has fully loaded
//   await page.waitForLoadState('networkidle');

//   // ASSERTION FIX: Check that the final URL is the protected page, 
//   // confirming the saved login worked and prevented a redirect to /auth/.
//   await expect(page).toHaveURL(/.*d28hbaebvkopun\.cloudfront\.net\/wsg\/project/); 
// });