import { test, expect } from '@playwright/test';
import { loginAdmin } from '../helpers/auth.js';
async function login(page) {
  await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
     await page.getByRole('button').filter({ name: "Select Project" }).first().click();
     await page.waitForTimeout(2000);
        await page.getByRole('option', { name: 'Test 1' }).first().click();
           await page.waitForTimeout(2000);
     await page.getByRole('button').filter({ hasText: /^$/ }).click();
  await page.getByRole('button', { name: 'Project Settings' }).click();
}

test.describe.serial('Project Settings(Physical)', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });
test('Add Module', async ({ page }) => {
  // await page.click('.icon-button');
await page.locator('div').filter({ hasText: /^Module$/ }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Add Module' }).fill('Sample Module');
await page.getByRole('button').filter({ hasText: /^$/ }).nth(2).click();
await expect(page.getByRole('cell', { name: 'Sample Module' })).toBeVisible();


});

test('Add Area', async ({ page }) => {
  await page.getByRole('cell', { name: 'Sample Module' }).locator('div').first().click();
  await page.locator('div').filter({ hasText: /^Area$/ }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Add Area' }).fill('Sample Area');
  await page.locator('.right-icon > .icon-button').click();
  await expect(page.locator('#root')).toContainText('Sample Area');
  await page.waitForTimeout(1000)
});
test('Add Sub-Area', async ({ page }) => {
 await page.getByRole('cell', { name: 'Sample Module' }).locator('div').first().click();
  await page.getByRole('cell', { name: 'Sample Area' }).locator('div').nth(1).click();
  await page.locator('div').filter({ hasText: /^Sub-Area$/ }).getByRole('button').click();;
  await page.getByRole('textbox', { name: 'Add Sub-Area' }).fill('Sample Sub-Area');
  await page.locator('.right-icon > .icon-button').click();
  await expect(page.locator('#root')).toContainText('Sample Sub-Area');
  await page.waitForTimeout(1000)
});

test('Edit Module', async ({ page }) => {
 await page.getByRole('cell', { name: 'Sample Module' }).locator('div').first().click();
 await page.getByRole('cell', { name: 'Sample Module' }).getByRole('button').nth(0).click();
 await page.fill('#add-custom-field', 'Sample Module Edited');
await page.getByRole('cell', { name: 'Sample Module Edited' }).getByRole('button').click();
await page.waitForTimeout(1000)
});

test('Edit Area', async ({ page }) => {
await page.getByRole('cell', { name: 'Sample Module Edited' }).locator('div').first().click();
 await page.getByRole('cell', { name: 'Sample Area' }).locator('div').first().click();
 await page.getByRole('cell', { name: 'Sample Area' }).getByRole('button').nth(0).click();
 await page.fill('#add-custom-field', 'Sample Area Edited');
await page.getByRole('cell', { name: 'Sample Area Edited' }).getByRole('button').click();
await page.waitForTimeout(1000);
});

test('Edit Sub-Area', async ({ page }) => {
await page.getByRole('cell', { name: 'Sample Module Edited' }).locator('div').first().click();
await page.getByRole('cell', { name: 'Sample Area Edited' }).locator('div').first().click();
 await page.getByRole('cell', { name: 'Sample Sub-Area' }).locator('div').first().click();
 await page.getByRole('cell', { name: 'Sample Sub-Area' }).getByRole('button').nth(0).click();
 await page.fill('#add-custom-field', 'Sample Sub-Area Edited');
await page.getByRole('cell', { name: 'Sample Sub-Area Edited' }).getByRole('button').click();
await page.waitForTimeout(2000);
});

test('Delete Sub-Area', async ({ page }) => {
await page.getByRole('cell', { name: 'Sample Module Edited' }).locator('div').first().click();
await page.getByRole('cell', { name: 'Sample Area Edited' }).locator('div').first().click();
   await page.getByRole('cell', { name: 'Sample Sub-Area Edited' }).locator('div').first().click();
  await page.getByRole('cell', { name: 'Sample Sub-Area Edited' }).getByRole('button').nth(1).click();
  await expect(page.locator('#swal2-title')).toContainText('Delete Sample Sub-Area Edited in the Sub-Area List?');
  await page.getByRole('button', { name: 'Delete' }).click();
  await page.waitForTimeout(1000)
});

test('Delete Area', async ({ page }) => {
await page.getByRole('cell', { name: 'Sample Module Edited' }).locator('div').first().click();
   await page.getByRole('cell', { name: 'Sample Area Edited' }).locator('div').first().click();
  await page.getByRole('cell', { name: 'Sample Area Edited' }).getByRole('button').nth(1).click();
  await expect(page.locator('#swal2-title')).toContainText('Delete Sample Area Edited in the Area List?');
  await page.getByRole('button', { name: 'Delete' }).click();
  await page.waitForTimeout(2000);
});

test('Delete Module', async ({ page }) => {
await page.getByRole('cell', { name: 'Sample Module Edited' }).locator('div').first().click();
  await page.getByRole('cell', { name: 'Sample Module Edited' }).getByRole('button').nth(1).click();
  await expect(page.locator('#swal2-title')).toContainText('Delete Sample Module Edited in the Module List?');
  await page.getByRole('button', { name: 'Delete' }).click();
  await page.waitForTimeout(2000);
});
});




