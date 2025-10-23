import { test, expect } from '@playwright/test';
import path from 'path';


test.describe.serial('Flange Management(Photos)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
     await page.getByRole('button', { name: 'Select Project' }).click();
     await page.getByRole('option', { name: 'Test 1' }).click({ timeout: 60000 });
      await page.getByRole('button', { name: 'Flange Register' }).click();
      await page.locator('tr:nth-child(3) > td > .checkbox > span').click();
   await page.getByText('Photos').click();
   
  });
let num;
  test('Add Photo', async ({ page }) => {
  const filePath = path.resolve(__dirname, '../../assets/Documents-sample.jpeg');
  await page.getByRole('button', { name: 'Upload Photo' }).click();
  for (let i = 0; i < 5; i++) {
        try{
          num = `DN-${Math.floor(Math.random() * 1000)}`;
            await page.getByRole('textbox', { name: 'Document Number' }).fill(num);
    await page.getByRole('textbox', { name: 'Document Name' }).fill('File names');
  await page.locator('input[type="file"]').setInputFiles(filePath);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('alert').last()).toHaveText(
      /Successfully created a flange photo./,
      { timeout: 10000 }
  
    );
     console.log(num)
     console.log('Successfully created a flange document.');
      break;
        } catch (e) {
            console.log('number already in use, retrying...');
            continue;
        }

    }
  })
 

  test('Edit Photo', async ({ page }) => {
  const filePath = path.resolve(__dirname, '../../assets/Edited.png');
 await page.getByRole('cell', { name: num }).click();
  await page.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('textbox', { name: 'Document Number' }).fill(num);
  await page.getByRole('textbox', { name: 'Document Name' }).fill('File names(Edited)');
    await page.locator('input[type="file"]').setInputFiles(filePath);
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await expect(page.getByRole('alert').last()).toHaveText(
      /Successfully updated a flange document./,
      { timeout: 10000 }
    );
    console.log('Successfully updated a flange document.');
  })
  test.use({
  viewport: { width: 1280, height: 800 }  // or any size you want
});

 test('Delete Photo', async ({ page }) => {
  const photosTable = page.locator('table').last();
  const cell = photosTable.getByRole('cell', { name: num });
  
  await expect(cell).toBeVisible();
  await cell.click();
  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page.locator('#swal2-title')).toContainText(`Delete ${num} in the Photos List?`);
  await expect(page.locator('#swal2-html-container')).toContainText('Are you sure you would like to remove this photo from the flange?');
  await page.getByRole('button', { name: 'Delete' }).click();
});


test('Add Photo with empty required fields', async ({ page }) => {
  await page.getByRole('button', { name: 'Upload Photo' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('dialog')).toContainText('Document Number is required.');
  await expect(page.getByRole('heading')).toContainText('Upload New Photo?');
  await expect(page.getByRole('dialog')).toContainText('Document Name is required');
  await expect(page.getByRole('dialog')).toContainText('Photo is required.');
  })

 })


