import { test, expect } from '@playwright/test';
import path from 'path';


test.describe.serial('Flange Management(Documents)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
     await page.getByRole('button', { name: 'Select Project' }).click();
    await page.getByRole('option', { name: 'Test 1' }).click({ timeout: 60000 });
      await page.getByRole('button', { name: 'Flange Register' }).click();
      await page.locator('tr:nth-child(3) > td > .checkbox > span').click();
     await page.getByText('Documents').nth(1).click();
  });
let num;
  test('Add Documents', async ({ page }) => {
  const filePath = path.resolve(__dirname, '../../assets/Documents-sample.jpeg');
  await page.getByRole('button', { name: 'Add New Document' }).click();
  await page.getByRole('button', { name: 'Add New', exact: true }).click();
  await page.locator('div').filter({ hasText: /^\*Document$/ }).click();
  await page.locator('input[type="file"]').setInputFiles(filePath);
  await page.getByRole('textbox', { name: 'File Name' }).fill('New File');
   for (let i = 0; i < 5; i++) {
        try{
          num = `${Math.floor(Math.random() * 1000)}`;

     await page.getByRole('textbox', { name: 'Number' }).fill(num);
  await page.getByRole('textbox', { name: 'Revision' }).fill('04');
  await page.getByRole('textbox', { name: 'Revision' }).fill('20');
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(page.getByRole('alert').last()).toHaveText(
      /Successfully created a flange document./,
      { timeout: 10000 }
    );
     console.log('Successfully created a flange document.');
      break;
        } catch (e) {
            console.log('number already in use, retrying...');
            continue;
        }

    }
  })

  test('Add Documents with empty required fields', async ({ page }) => {
 await page.getByRole('cell', { name: 'JD-001(Edited)' }).first().click();
  await page.getByText('Documents').nth(1).click();
  await page.getByRole('button', { name: 'Add New Document' }).click();
  await page.getByRole('button', { name: 'Add New', exact: true }).click();
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(page.getByRole('heading')).toContainText('Add Document');
  await expect(page.getByRole('dialog')).toContainText('File is required.');
  await expect(page.getByRole('heading')).toContainText('Add Document');
  await expect(page.getByRole('dialog')).toContainText('File name is required');
  await expect(page.getByRole('dialog')).toContainText('Number is required.');
  })


})

