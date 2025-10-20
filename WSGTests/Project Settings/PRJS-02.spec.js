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

test.describe('Project Settings(Functional)', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
     await page.getByRole('button', { name: 'Physical' }).click();
  await page.getByRole('button', { name: 'Functional' }).click();
  });
  test('Add System', async ({ page }) => {
   await page.locator('div').filter({ hasText: /^System$/ }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Add System' }).fill('Sample System');
  await page.getByRole('button').filter({ hasText: /^$/ }).nth(2).click();
  await page.waitForTimeout(2000);
});

test('Add Sub-System', async ({ page }) => {
await page.getByRole('cell', { name: 'Sample System' }).locator('div').first().click();
  await page.locator('div').filter({ hasText: /^Sub-System$/ }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Add Sub-System' }).fill('Sub-System');
  await page.locator('.right-icon > .icon-button').click();
  await page.waitForTimeout(2000);
});

test('Add Line Number', async ({ page }) => {
await page.getByRole('cell', { name: 'Sample System' }).locator('div').first().click();
await page.getByRole('cell', { name: 'Sub-System' }).locator('div').first().click();
  await page.locator('div').filter({ hasText: /^Line Number$/ }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Add Line Number' }).fill('09888');
  await page.locator('.right-icon > .icon-button').click();
  await page.waitForTimeout(2000);
});

test('Edit System', async ({ page }) => {
  await page.getByRole('cell', { name: 'Sample System' }).locator('div').first().click();
  await page.getByRole('cell', { name: 'Sample System' }).getByRole('button').first().click();
   await page.fill('#add-custom-field', 'Sample System Edited');
  await page.getByRole('cell', { name: 'Sample System Edited' }).getByRole('button').click();
  await page.waitForTimeout(2000);
});

test('Edit Sub-System', async ({ page }) => {
 await page.getByRole('cell', { name: 'Sample System Edited' }).click();
  await page.getByRole('cell', { name: 'Sub-System' }).locator('div').nth(1).click();
  await page.getByRole('cell', { name: 'Sub-System' }).getByRole('button').first().click();
  await page.fill('#add-custom-field', 'Sub-System Edited');
  await page.getByRole('cell', { name: 'Sub-System Edited' }).getByRole('button').click();
  await page.waitForTimeout(2000);
});

test('Edit Line Number', async ({ page }) => {
await page.getByRole('cell', { name: 'Sample System Edited' }).click();
await page.getByRole('cell', { name: 'Sub-System Edited' }).locator('div').first().click();
  await page.getByRole('cell', { name: '09888' }).locator('div').nth(1).click();
  await page.getByRole('cell', { name: '09888' }).getByRole('button').first().click();
  await page.locator('#add-custom-field').fill('09888009');
  await page.getByRole('cell', { name: '09888009' }).getByRole('button').click();
  await page.waitForTimeout(2000);
});

test('Delete Line Number', async ({ page }) => {
await page.getByRole('cell', { name: 'Sample System Edited' }).click();
await page.getByRole('cell', { name: 'Sub-System Edited' }).locator('div').first().click();
 await page.getByRole('cell', { name: '09888009' }).locator('div').first().click();
  await page.getByRole('cell', { name: '09888009' }).getByRole('button').nth(1).click();
  await expect(page.locator('#swal2-title')).toContainText('Delete 09888009 in the Line Number List?');
  await page.getByRole('button', { name: 'Delete' }).click();
  await page.waitForTimeout(2000);
});

test('Delete Sub-System', async ({ page }) => {
await page.getByRole('cell', { name: 'Sample System Edited' }).click();
  await page.getByRole('cell', { name: 'Sub-System Edited' }).locator('div').first().click();
  await page.getByRole('cell', { name: 'Sub-System Edited' }).getByRole('button').nth(1).click();
  await expect(page.locator('#swal2-title')).toContainText('Delete Sub-System Edited in the Sub-System List?');
  await page.getByRole('button', { name: 'Delete' }).click();
  await page.waitForTimeout(2000);
});

test('Delete System', async ({ page }) => {
  await page.getByRole('cell', { name: 'Sample System Edited' }).locator('div').first().click();
  await page.getByRole('cell', { name: 'Sample System Edited' }).getByRole('button').nth(1).click();
  await expect(page.locator('#swal2-title')).toContainText('Delete Sample System Edited in the System List?');
  await page.getByRole('button', { name: 'Delete' }).click();
  await page.waitForTimeout(2000);
});

});
