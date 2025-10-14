import { test } from '@playwright/test';
import { AUTH_FILE } from '../helpers/constants.js';

test.use({ storageState: AUTH_FILE });

test('My test using saved login', async ({ page }) => {
  await page.goto('https://d28hbaebvkopun.cloudfront.net/wsg/project');
  await expect(page).toHaveURL(/.*d28hbaebvkopun.cloudfront\.net\/auth.*/);
});