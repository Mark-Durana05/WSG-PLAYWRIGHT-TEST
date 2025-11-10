// // WSGTests/auth.setup.js
// // This runs ONCE per worker/project run to create authenticated state.
// // Since the application tokens are short-lived, we run the full login 
// // every time an authenticated project depends on 'setup' to ensure a fresh token.

// import { test as setup, expect } from '@playwright/test';
// import { AUTH_FILE, AUTH_DIR } from './helpers/constants.js';
// import { loginAdmin } from './helpers/auth.js';
// import fs from 'fs';

// setup('authenticate as admin', async ({ page }) => {
//   console.log('🔐 Setting up FRESH authentication state...');

//   // 1. Ensure the auth directory exists
//   if (!fs.existsSync(AUTH_DIR)) {
//     fs.mkdirSync(AUTH_DIR, { recursive: true });
//     console.log(`✓ Created directory: ${AUTH_DIR}`);
//   }

//   // 2. Perform login using existing helper (This generates the FRESH token)
//   await loginAdmin(page);

//   // 3. Wait for page to be fully loaded
//   await page.waitForLoadState('networkidle');

//   // 4. Verify we're logged in (should be on /wsg/project)
//   await expect(page).toHaveURL(/.*\/wsg\/project/);
//   console.log('✓ Login successful');

//   // 5. Save authenticated state to file
//   await page.context().storageState({ path: AUTH_FILE });
//   console.log(`✅ FRESH Authentication state saved to ${AUTH_FILE}`);
  
//   // NOTE: There is NO manual skip check (fs.existsSync) here. This is intentional 
//   // for short-lived tokens to ensure the state is always fresh before a test runs.
// });
