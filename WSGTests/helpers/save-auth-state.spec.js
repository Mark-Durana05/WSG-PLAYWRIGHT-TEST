// /*
// npx playwright test WSGTests/helpers/save-auth-state.spec.js
// */

// import fs from 'fs';
// import { AUTH_FILE } from './constants.js';
// import { loginAdmin } from './auth.js';
// import { test } from '@playwright/test';

// export async function saveStorageState(page) {
//   const dir = AUTH_FILE.substring(0, AUTH_FILE.lastIndexOf('/'));
//   if (!fs.existsSync(dir)) {
//     fs.mkdirSync(dir, { recursive: true });
//   }
//   await loginAdmin(page);
//   await page.waitForLoadState('networkidle');
//   await page.context().storageState({ path: AUTH_FILE });
//   console.log(`Storage state saved to ${AUTH_FILE}`);
// }

// test('Save authenticated state', async ({ page }) => {
//   await saveStorageState(page);
// });