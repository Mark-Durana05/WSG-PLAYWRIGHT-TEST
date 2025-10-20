import { ENV_URLS, ENV, ADMIN_EMAIL, ADMIN_PASSWORD } from './constants.js';

/**
 * Logs in as an admin user.
 * @param {import('@playwright/test').Page} page
 */
export async function loginAdmin(page) {
  await page.goto(`${ENV_URLS[ENV]}/auth/login`);
  await page.getByPlaceholder('Email').fill(ADMIN_EMAIL);
  await page.getByPlaceholder('Password').fill(ADMIN_PASSWORD);
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.waitForURL(/\/wsg\/project/); // Adjust if your dashboard URL is different
  await page.getByRole('button', { name: 'Select Project' }).click();
  await page.getByRole('option', { name: 'Test 1' }).click();
}