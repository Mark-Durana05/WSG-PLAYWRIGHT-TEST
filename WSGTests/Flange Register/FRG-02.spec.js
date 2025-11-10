import { test, expect } from '@playwright/test';
import { LoginUrl } from '../helpers/auth.js';


test.describe('Flange Management', () => {
  test.beforeEach(async ({ page }) => {
   LoginUrl(page);
      await page.getByRole('button', { name: 'Flange Register' }).click();
  });


test('Empty Fields', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Flange' }).click();
  await page.getByRole('textbox', { name: "Joint ID" }).fill("Joint ID - 999");
   await page.locator('div:nth-child(12) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container').click();
  await page.getByRole('option', { name: 'to re assign workpack' }).click();
   await page.locator('div:nth-child(8) > .col-md-12 > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container').click();
  await page.getByRole('option', { name: 'Low' }).click();
  await page.locator('.react-select__input-container').first().click();
  await page.getByRole('option', { name: 'New' }).click();
  await page.locator('div:nth-child(12) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').first().click();
  await page.getByRole('option', { name: 'Automatic' }).click();
  await page.locator('div').filter({ hasText: /^\*Leak Test Method$/ }).first().click();
  await page.getByRole('option', { name: 'TBC' }).click();
  await page.locator('.col-md-12 > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').first().click();
  await page.getByRole('option', { name: 'API' }).click();
  await page.getByText('Add Specifications').click();
  await page.getByRole('button', { name: 'Add Flange' }).click();
  // await expect(page.locator('form')).toContainText('Joint ID is required');
  // await expect(page.locator('form')).toContainText('Criticality is required');
  // await expect(page.locator('form')).toContainText('Installation is required');
  // await expect(page.locator('form')).toContainText('Pack is required');
  // await expect(page.locator('form')).toContainText('Leak test method is required');
  await expect(page.locator('#root')).toContainText('Joint type is required');
  await expect(page.locator('#root')).toContainText('Joint model is required');
  await expect(page.locator('#root')).toContainText('Joint material is required');
  await expect(page.locator('#root')).toContainText('Bolt material is required');
  await expect(page.locator('#root')).toContainText('Nut thickness is required');
  await expect(page.locator('#root')).toContainText('Gasket type is required');
  await expect(page.locator('#root')).toContainText('Gasket material is required');
  await expect(page.locator('#root')).toContainText('Initial compression is required');
  await expect(page.locator('#root')).toContainText('Work pressure is required');
  await expect(page.locator('#root')).toContainText('Test pressure is required');
  await expect(page.locator('#root')).toContainText('Inner diameter is required');
  await expect(page.locator('#root')).toContainText('Outer diameter is required');
});

})


