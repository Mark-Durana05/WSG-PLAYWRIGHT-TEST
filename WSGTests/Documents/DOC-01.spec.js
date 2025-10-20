import { test, expect } from '@playwright/test';
import path from 'path';


test.describe.only('Documents Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
     await page.getByRole('button', { name: 'Select Project' }).click();
      await page.getByRole('option', { name: 'Test 1' }).click();
  });
let num;
test('Verify that users can add new documents', async ({ page }) => {
  
  const filePath = path.resolve(__dirname, '../../assets/Documents-sample.jpeg');
  await page.getByRole('button', { name: 'Documents' }).click();
  await page.getByRole('button', { name: 'Add Document' }).first().click();
  await page.locator('input[type="file"]').setInputFiles(filePath);
  await page.getByRole('textbox', { name: 'File Name' }).fill('Sample File Name');
   for (let i = 0; i < 5; i++) {
        try{
           num = `${Math.floor(Math.random() * 1000)}`;

        await page.getByRole('textbox', { name: 'Number' }).fill(num);
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await page.waitForTimeout(2000);
  await expect(page.locator('tbody')).toContainText('Sample File Name');
  await expect(page.locator('tbody')).toContainText(num);
  await expect(page.getByRole('alert').last()).toHaveText(
            /Document created successfully./,
        { timeout: 10000 }
      );
    
      console.log('num used:', num);
      console.log('Document created successfully.');
      break;
        } catch (e) {
            console.log('Number already in use, retrying...');
            continue;
        }

    }
  
});

test('Verify that users can edit a document file from the list', async ({ page }) => {
  const filePath = path.resolve(__dirname, '../../assets/Edited.png');
  await page.getByRole('button', { name: 'Documents' }).click();
 await page.getByText('Sample File Name').click();
  await page.getByRole('button', { name: 'Edit' }).nth(1).click();
   await page.locator('input[type="file"]').setInputFiles(filePath);
  await page.getByRole('textbox', { name: 'File Name' }).fill('Sample File Name Edited');
  await page.getByTitle('Edit').click();
  await expect(page.getByRole('alert').last()).toHaveText(
            /Document updated successfully./,
        { timeout: 10000 }
      );

});

test('Verify that users can delete documents', async ({ page }) => {
  await page.getByRole('button', { name: 'Documents' }).click();
 await page.getByText('Sample File Name Edited').click();
  await page.getByRole('button', { name: 'Delete' }).click();
   await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page.getByRole('alert').last()).toHaveText(
            /Sample File Name Edited has been deleted successfully./,
        { timeout: 10000 }
      );

});

test('Verify that users cannot add new documents with invalid, missing required fields(Documents) and blank form', async ({ page }) => {
 await page.getByRole('button', { name: 'Documents' }).click();
  await page.getByRole('button', { name: 'Add Document' }).first().click();
  await page.getByRole('textbox', { name: 'File Name' }).fill('Sample File Name Edited');
  await page.getByRole('textbox', { name: 'Number' }).fill("01");
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  expect(await page.getByText('File is required.'))
  await page.waitForTimeout(2000);
  await expect(page.getByRole('dialog')).toContainText('File is required.');
  await expect(page.getByRole('dialog')).toContainText('File name is required');
  await expect(page.getByRole('dialog')).toContainText('Number is required.');
})
});
  