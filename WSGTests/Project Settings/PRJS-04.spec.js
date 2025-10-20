import { test, expect } from '@playwright/test';
import { loginAdmin } from '../helpers/auth.js';

async function login(page) {
  await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
  await loginAdmin(page);
     await page.getByRole('button').filter({ name: "Select Project" }).first().click();
     await page.waitForTimeout(2000);
        await page.getByRole('option', { name: 'Test 1' }).click();
           await page.waitForTimeout(2000);
     await page.getByRole('button').filter({ hasText: /^$/ }).click();
  await page.getByRole('button', { name: 'Project Settings' }).click();
}

test.describe('Project Settings(Preferences)', () => {
test.beforeEach(async ({ page }) => {
    await login(page);
  });
  
test('Edit Preferences(DataBase)', async ({ page }) => {
 await page.getByText('Preferences').click();
  await expect(page.locator('#root')).toContainText('Certification expiry warning period');
  await page.getByText('Allow duplicate Flange ID').click();
  await expect(page.locator('#root')).toContainText('Allow duplicate Flange ID');
  await page.locator('.react-select__input-container').first().click();
  await page.getByRole('option', { name: '60 days' }).click();
  await page.locator('.react-select__control.css-13cymwt-control').click();
  await page.getByRole('option', { name: 'Yes' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('alert').last()).toHaveText(
            /Preference has been saved successfully./,
        { timeout: 10000 }
      );
});

  
test.only('Edit Preferences(Flange Activities)', async ({ page }) => {
  await page.getByText('Preferences').click();
  await page.getByRole('button', { name: 'Database' }).click();
  await page.getByRole('button', { name: 'Flange Activities' }).click();
  await page.locator('.react-select__input-container').first().click();
  await page.getByRole('option', { name: 'Yes' }).click();
await page.locator('.aligned-fields-row.mt-3 > div:nth-child(2)').click();
  await page.getByRole('option', { name: 'No' }).click();
  await page.locator('div:nth-child(4)').first().click();
  await page.getByRole('option', { name: 'Yes' }).click();
  await page.locator('.aligned-fields-row.mt-3 > div:nth-child(4)').click();
  await page.getByRole('option', { name: '(33%, 66%, 100%)' }).click();
  await expect(page.locator('#root')).toContainText('Allow editing of activity history');
  await expect(page.locator('#root')).toContainText('Tools require calibration certificate to be used');
  await expect(page.locator('#root')).toContainText('Allow flange specification edit after tightening');
  await expect(page.locator('#root')).toContainText('Number of torque increment');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('alert').last()).toHaveText(
            /Preference has been saved successfully./,
        { timeout: 10000 }
      );
});


});