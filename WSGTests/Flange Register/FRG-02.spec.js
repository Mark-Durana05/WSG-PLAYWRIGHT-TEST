import { test, expect } from '@playwright/test';



test.describe('Flange Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
     await page.getByRole('button', { name: 'Select Project' }).click();
    await page.getByRole('option', { name: 'Test 1' }).click({ timeout: 60000 });
      await page.getByRole('button', { name: 'Flange Register' }).click();
  });


test('Empty Fields', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Flange' }).click();
  await page.getByText('Add Specifications').click();
  await page.getByRole('button', { name: 'Add Flange' }).click();
  await expect(page.locator('form')).toContainText('Joint ID is required');
  await expect(page.locator('form')).toContainText('Criticality is required');
  await expect(page.locator('form')).toContainText('Installation is required');
  await expect(page.locator('form')).toContainText('Pack is required');
  await expect(page.locator('form')).toContainText('Leak test method is required');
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