import fs from 'fs';
import { ENV_URLS, ENV, AUTH_FILE } from './constants.js';
import { loginAdmin } from './auth.js';

export async function goToAuthPage(page) {
await page.goto(`${ENV_URLS[ENV]}/auth/login`);
}

export async function saveStorageState(page) {
  // Ensure the directory exists before saving
  const dir = AUTH_FILE.substring(0, AUTH_FILE.lastIndexOf('/'));
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  await loginAdmin(page);
  await page.waitForLoadState('networkidle');
  await page.context().storageState({ path: AUTH_FILE });
  console.log(`Storage state saved to ${AUTH_FILE}`);
}

