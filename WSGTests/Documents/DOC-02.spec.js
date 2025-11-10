import { test, expect } from '@playwright/test';
import path from 'path';


test.describe('Documents Management(Invalid)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
     await page.getByRole('button', { name: 'Select Project' }).click();
await page.getByRole('option', { name: 'Test 1' }).click({ timeout: 10000 });
  });


test('Verify that users cannot add new documents with invalid, missing required fields(Documents) and blank form', async ({ page }) => {
 await page.getByRole('button', { name: 'Documents' }).click();
  await page.getByRole('button', { name: 'Add Document' }).first().click();
  await page.getByRole('textbox', { name: 'File Name' }).fill('Sample File Name Edited');
  await page.getByRole('textbox', { name: 'Number' }).fill("01");
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await page.waitForTimeout(2000);
  await expect(page.getByRole('dialog')).toContainText('File is required.');

})
test('Verify that users cannot add new documents with invalid, missing required fields(File Name) and blank form', async ({ page }) => {
 const filePath = path.resolve(__dirname, '../../assets/Documents-sample.jpeg');
    await page.getByRole('button', { name: 'Documents' }).click();
  await page.getByRole('button', { name: 'Add Document' }).first().click();
  await page.locator('input[type="file"]').setInputFiles(filePath);
  await page.getByRole('textbox', { name: 'Number' }).fill("010");
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await page.waitForTimeout(2000);
  await expect(page.getByRole('dialog')).toContainText('File name is required');
})

test('Verify that users cannot add new documents with invalid, missing required fields(Number) and blank form', async ({ page }) => {
 const filePath = path.resolve(__dirname, '../../assets/Documents-sample.jpeg');
    await page.getByRole('button', { name: 'Documents' }).click();
  await page.getByRole('button', { name: 'Add Document' }).first().click();
  await page.locator('input[type="file"]').setInputFiles(filePath);
  await page.getByRole('textbox', { name: 'File Name' }).fill('Sample File Name Edited');
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await page.waitForTimeout(2000);
   await expect(page.getByRole('dialog')).toContainText('Number is required.');
})

test('Verify that users cannot add new documents if the number is not unique', async ({ page }) => {
 const filePath = path.resolve(__dirname, '../../assets/Documents-sample.jpeg');
    await page.getByRole('button', { name: 'Documents' }).click();
  await page.getByRole('button', { name: 'Add Document' }).first().click();
  await page.locator('input[type="file"]').setInputFiles(filePath);
  await page.getByRole('textbox', { name: 'File Name' }).fill('Sample File Name Edited');
  await page.getByRole('textbox', { name: 'Number' }).fill("23");
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await page.waitForTimeout(2000);
   await expect(page.getByRole('dialog')).toContainText('The number value must be unique.');
})
});