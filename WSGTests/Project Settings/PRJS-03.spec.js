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

test.describe('Project Settings(Configuration)', () => {
test.beforeEach(async ({ page }) => {
    await login(page);
  });
  
test('Edit Configuration(Global Input Format)', async ({ page }) => {
  test.setTimeout(40000);
  await page.getByText('Configuration').click();
  await page.locator('.react-select__input-container').first().click();
  await page.getByRole('option', { name: 'Psig' }).click();
  await page.locator('div:nth-child(2) > div:nth-child(2) > .mb-3 > .css-b62m3t-container > .react-select__control > .react-select__value-container > .react-select__input-container').click();
  await page.getByRole('option', { name: 'scf' }).click();
  await page.locator('div:nth-child(3) > div:nth-child(2) > .mb-3 > .css-b62m3t-container > .react-select__control > .react-select__value-container > .react-select__input-container').click();
  await page.getByRole('option', { name: 'Nm3/day' }).click();
  await page.locator('div:nth-child(4) > div:nth-child(2)').click();
  await page.getByRole('option', { name: 'hours' }).click();
  await page.locator('div:nth-child(5) > div:nth-child(2)').click();
  await page.getByRole('option', { name: 'm' }).click();
  await page.locator('div:nth-child(6) > div:nth-child(2)').click();
  await page.getByRole('option', { name: 'mm' }).click();
  await page.locator('div:nth-child(7) > .col-md-4').click();
  await page.getByRole('option', { name: 'scf/min' }).click();
  await page.waitForTimeout(500);
  await page.locator('div:nth-child(4)').first().click();
  await page.getByRole('option', { name: 'DegF' }).click();
  await page.locator('div:nth-child(2) > div:nth-child(4)').click();
  await page.getByRole('option', { name: 'scf' }).click();
  await page.locator('div:nth-child(3) > div:nth-child(4)').first().click();
  await page.getByRole('option', { name: 'scf/min' }).click();
  await page.locator('div:nth-child(4) > div:nth-child(4)').click();
  await page.getByRole('option', { name: 'm' }).click();
  await page.locator('div:nth-child(5) > div:nth-child(4)').click();
  await page.getByRole('option', { name: 'm' }).click();
  await page.locator('div:nth-child(6) > div:nth-child(4)').click();
  await page.getByRole('option', { name: 'm/s' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('alert').last()).toHaveText(
            /Configuration has been saved successfully./,
        { timeout: 10000 }
      );
});

test('Edit Configuration(Report Input Format)', async ({ page }) => {
  test.setTimeout(45000);
  await page.getByText('Configuration').click();
  await page.getByRole('button', { name: 'Global Input Format' }).click();
  await page.getByRole('button', { name: 'Report Input Format' }).click();
  await page.locator('.react-select__input-container').first().click();
  await page.getByRole('option', { name: 'lbf.ft/Nm' }).click();
  await page.locator('div:nth-child(2) > div:nth-child(2) > .mb-3 > .css-b62m3t-container > .react-select__control > .react-select__value-container > .react-select__input-container').click();
  await page.getByRole('option', { name: 'Psig' }).click();
  await page.locator('.loading-overlay-wrapper > div:nth-child(3) > div:nth-child(2)').click();
  await page.getByRole('option', { name: 'DegC' }).click();
  await page.locator('div:nth-child(4) > div:nth-child(2)').click();
  await page.getByRole('option', { name: 'scf' }).click();
  await page.locator('div:nth-child(5) > div:nth-child(2)').click();
  await page.getByRole('option', { name: 'Nm3/day' }).click();
  await page.locator('div:nth-child(6) > div:nth-child(2)').click();
  await page.getByRole('option', { name: 'hours' }).click();
  await page.locator('div:nth-child(7) > div:nth-child(2)').click();
  await page.getByRole('option', { name: 'm' }).click();
  await page.locator('div:nth-child(8) > div:nth-child(2)').click();
  await page.getByRole('option', { name: 'mm' }).click();
  await page.locator('div:nth-child(9) > .col-md-4').click();
  await page.getByRole('option', { name: 'scf/min' }).click();
  await page.locator('div:nth-child(4)').first().click();
  await page.getByRole('option', { name: 'kN' }).click();
  await page.locator('div:nth-child(2) > div:nth-child(4)').click();
  await page.getByRole('option', { name: 'N/mm^' }).click();
  await page.locator('div:nth-child(3) > div:nth-child(4)').first().click();
  await page.getByRole('option', { name: 'Enhanced' }).click();
  await page.locator('div:nth-child(4) > div:nth-child(4)').click();
  await page.getByRole('option', { name: 'scf' }).click();
  await page.locator('div:nth-child(5) > div:nth-child(4)').click();
  await page.getByRole('option', { name: 'scf/min' }).click();
    await page.waitForTimeout(500);
  await page.locator('div:nth-child(6) > div:nth-child(4)').click();
  await page.getByRole('option', { name: 'm' }).click();
  await page.locator('div:nth-child(7) > div:nth-child(4)').click();
  await page.getByRole('option', { name: 'm' }).click();
  await page.locator('div:nth-child(8) > div:nth-child(4)').click();
  await page.getByRole('option', { name: 'm/s' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('alert').last()).toHaveText(
            /Configuration has been saved successfully./,
        { timeout: 10000 }
      );
});
});