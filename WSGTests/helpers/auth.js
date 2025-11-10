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

export { ENV, ENV_URLS };


export async function LoginUrl(page){
    const BASE_URL = 'https://d28hbaebvkopun.cloudfront.net';
    const PROJECT_NAME = 'Test 1';
    await page.goto(`${BASE_URL}/auth/login`);
    await page.getByRole('button', { name: 'Select Project' }).click();
    await page.getByRole('option', { name: PROJECT_NAME }).first().click({ timeout: 60000 });
}