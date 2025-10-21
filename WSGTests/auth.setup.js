// WSGTests/auth.setup.js
// This runs ONCE before all tests to create authenticated state

import { test as setup, expect } from '@playwright/test';
import { AUTH_FILE, AUTH_DIR } from './helpers/constants.js';
import { loginAdmin } from './helpers/auth.js';
import fs from 'fs';

setup('authenticate as admin', async ({ page }) => {
  console.log('🔐 Setting up authentication...');

  // 1. Check if the authentication state file already exists.
  if (fs.existsSync(AUTH_FILE)) {
    console.log(`✅ Authentication state already exists at ${AUTH_FILE}. Skipping login.`);
    // Using `setup.skip()` here isn't ideal as it might skip dependencies,
    // so we exit the test function early if the file is present.
    return;
  }

  // Ensure the auth directory exists
  if (!fs.existsSync(AUTH_DIR)) {
    fs.mkdirSync(AUTH_DIR, { recursive: true });
    console.log(`✓ Created directory: ${AUTH_DIR}`);
  }

  // Perform login using existing helper
  await loginAdmin(page);

  // Wait for page to be fully loaded
  await page.waitForLoadState('networkidle');

  // Verify we're logged in (should be on /wsg/project)
  await expect(page).toHaveURL(/.*\/wsg\/project/);
  console.log('✓ Login successful');

  // Save authenticated state to file
  await page.context().storageState({ path: AUTH_FILE });
  console.log(`✅ Authentication state saved to ${AUTH_FILE}`);
});
