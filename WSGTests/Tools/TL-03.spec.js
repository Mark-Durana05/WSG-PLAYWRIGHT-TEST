 import { test, expect } from '@playwright/test';
 
 
 test.describe.serial('Tool', () => {
   test.beforeEach(async ({ page }) => {
     await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
      await page.getByRole('button', { name: 'Select Project' }).click();
       await page.getByRole('option', { name: 'Test 1' }).click();
       await page.getByRole('button', { name: 'Tools' }).click();
   });
 
 test('Add Tools(with empty fields)', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Tool' }).click();
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(page.locator('#verification-form')).toContainText('Type is required.');
  await expect(page.locator('#verification-form')).toContainText('Supplier is required.');
  await expect(page.locator('#verification-form')).toContainText('Model is required.');
  await expect(page.locator('#verification-form')).toContainText('Serial Number is required.');
  await expect(page.locator('#verification-form')).toContainText('Calibration File is required.');
  await expect(page.locator('#verification-form')).toContainText('Calibration Number is required.');
  await expect(page.locator('#verification-form')).toContainText('Calibration Certificate Expiry is required.');
 });
})