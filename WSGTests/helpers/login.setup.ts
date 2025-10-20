import { expect, test as setup } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();
setup('Write login session data', async ({ page }) => {
     await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
    
      await page.getByPlaceholder('Email').fill("admin@jlabs.team");
      await page.getByPlaceholder('Password').fill("123456");
      await page.getByRole('button', { name: 'Log In' }).click();
      await page.waitForURL(/\/wsg\/project/); // Adjust if your dashboard URL is different

    // 🔹 Save session only if login is successful
    await page.context().storageState({ path: ".auth/login.json" });
});