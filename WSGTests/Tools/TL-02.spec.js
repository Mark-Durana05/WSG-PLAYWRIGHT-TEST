import { test, expect } from '@playwright/test';
import path from 'path';


test.describe.serial('Tool via Details', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
     await page.getByRole('button', { name: 'Select Project' }).click();
      await page.getByRole('option', { name: 'Test 1' }).click();
      await page.getByRole('button', { name: 'Tools' }).click();
  });

   test('Add Tools(Details)', async ({ page }) => {
    const filePath = path.resolve(__dirname, '../../assets/Documents-sample.jpeg');
    await page.getByRole('button', { name: 'Tools' }).click();
    await page.getByRole('button', { name: 'Add Tool' }).first().click();
    await page.locator('.react-select__input-container').first().click();
    await page.getByRole('option', { name: 'Hydraulic Torque Wrench' }).click();
    await page.locator('div').filter({ hasText: /^\*Supplier$/ }).nth(3).click();
    await page.getByRole('option', { name: 'Atlas Copco' }).click();
    await page.locator('div').filter({ hasText: /^\*Model$/ }).nth(3).click();
    await page.getByText('*SupplierAtlas Copco').click();
    await page.getByRole('option', { name: 'Supplier D' }).click();
    await page.locator('div').filter({ hasText: /^\*Model$/ }).nth(2).click();
    await page.getByRole('option', { name: 'Sample model1' }).click();
    await page.locator('div').filter({ hasText: /^\*Serial Number$/ }).nth(2).click();
    await page.getByRole('option', { name: '1222222888' }).click();
      await page.locator('input[type="file"]').setInputFiles(filePath);
    await page.getByRole('textbox', { name: 'Calibration Number' }).fill('Calibrating');
    await page.getByPlaceholder('Calibration Expiry').fill('2025-02-05');
    await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(page.getByRole('alert').last()).toHaveText(
        /Tool has been added successfully./,
        { timeout: 10000 }
      );
    })

      test('View Details', async ({ page }) => {
        
  await page.getByText('Hydraulic Torque Wrench').first().click();
  await expect(page.locator('#root')).toContainText('Tool Information');
  await page.getByText('Calibration Details').click();
  await expect(page.locator('#root')).toContainText('Calibration Details');
  await expect(page.locator('#root')).toContainText('Calibration Certificate');
  await expect(page.locator('#root')).toContainText('Hydraulic Torque Wrench');
  await expect(page.locator('#root')).toContainText('Supplier D');
  await expect(page.locator('#root')).toContainText('Sample model1');
  await expect(page.locator('#root')).toContainText('1222222888');
      })

  

test('Update Tools', async ({ page }) => {
  const filePath = path.resolve(__dirname, '../../assets/Edited.png');
  await page.getByRole('cell', { name: 'Hydraulic Torque Wrench' }).first().click();
  await page.getByRole('button', { name: 'Edit' }).last().click();
  await page.locator('input[type="file"]').setInputFiles(filePath);
  await page.getByRole('textbox', { name: 'Calibration Number' }).fill('Calibrating Edited');
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await expect(page.getByRole('alert').last()).toHaveText(
      /Tool has been updated successfully./,
      { timeout: 10000 }
    );
})

test('Delete Tools', async ({ page }) => {
  const filePath = path.resolve(__dirname, '../../assets/Edited.png');
  await page.getByRole('cell', { name: 'Hydraulic Torque Wrench' }).first().click();
  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page.locator('#swal2-title')).toContainText('Delete Hydraulic Torque Wrench in the Tool List?');
  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page.getByRole('alert').last()).toHaveText(
      /Hydraulic Torque Wrench has been successfully deleted./,
      { timeout: 10000 }
    );
});
})







