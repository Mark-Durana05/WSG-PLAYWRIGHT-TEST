import { test, expect } from '@playwright/test';

const credentials = {
  email: 'admin@jlabs.team',
  password: '123456',
};

const testProject = {
  name: 'Test project',
  year: '2024',
  description: 'Sample Description',
  client: 'Client sample',
  location: 'Cavite',
  tenderNo: '09141',
  installationType: 'Installation A Type',
};

async function login(page) {
  await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
  await page.getByRole('textbox', { name: 'Email' }).fill(credentials.email);
  await page.getByRole('textbox', { name: 'Password' }).fill(credentials.password);
  await page.getByRole('button', { name: 'Log In' }).click();
}

async function navigateToProjectSelection(page) {
  await page.getByRole('button').filter({ hasText: /^$/ }).click(); 
  await page.getByText('Projects').click();
  await page.getByRole('button', { name: 'Select Project' }).click();
  await page.getByRole('option', { name: 'Test for Qualification' }).click();
}

test.describe('Project Management Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
    await page.getByText('Projects').click();
  await page.getByRole('button', { name: 'Select Project' }).click();
  await page.getByRole('option', { name: 'Test 1' }).click();
  });

  test('Add project', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Project' }).click();

    await page.getByRole('textbox', { name: 'Name' }).fill(testProject.name);
    await page.getByPlaceholder('Year').fill(testProject.year);
    await page.getByRole('textbox', { name: 'Description' }).fill(testProject.description);
    await page.getByRole('textbox', { name: 'Client' }).fill(testProject.client);
    await page.getByRole('textbox', { name: 'Location' }).fill(testProject.location);
    await page.getByRole('textbox', { name: 'Sales / Tender No.' }).fill(testProject.tenderNo);
    await page.locator('.react-select__input-container').click();
    await page.getByRole('option', { name: testProject.installationType }).click();
    await page.getByRole('button', { name: 'Create' }).click();

    await expect(page.locator('#root')).toContainText(testProject.name);
  });

  test('Validation: Leave a required field empty', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Project' }).click();

    await page.getByRole('textbox', { name: 'Name' }).fill('');
    await page.getByPlaceholder('Year').fill(testProject.year);
    await page.getByRole('textbox', { name: 'Description' }).fill(testProject.description);
    await page.getByRole('textbox', { name: 'Client' }).fill(testProject.client);
    await page.getByRole('textbox', { name: 'Location' }).fill(testProject.location);
    await page.getByRole('textbox', { name: 'Sales / Tender No.' }).fill(testProject.tenderNo);
    await page.locator('.react-select__input-container').click();
    await page.getByRole('option', { name: testProject.installationType }).click();
    await page.getByRole('button', { name: 'Create' }).click();

    await expect(page.locator('#add-project-modal')).toContainText('Project Name is required.');
  });

  test('Verify all projects appear in dropdown list', async ({ page }) => {
    await page.getByRole('searchbox', { name: 'Search by Text' }).fill(testProject.name);
    await page.getByText(testProject.name, { exact: true }).first().click();

    await expect(page.locator('#root')).toContainText(testProject.name);
    await expect(page.locator('#root')).toContainText(testProject.year);
    await expect(page.locator('#root')).toContainText(testProject.client);
  });

  test('User can edit project personnel', async ({ page }) => {
    await page.getByText('Personnel', { exact: true }).click();
    await page.locator('table tbody tr').nth(1).locator('td').nth(0).click();
    await page.getByRole('button', { name: 'Edit' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill('Updated sample');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Updated sample name');
    await page.getByRole('textbox', { name: 'Job Title' }).fill('Updated job sample');
    await page.getByRole('textbox', { name: 'Company' }).fill('Updated sample company');
    await page.getByRole('button', { name: 'Save Changes' }).click();

    await expect(page.locator('h2')).toContainText('Updated sample Updated sample name');
    await expect(page.locator('#root')).toContainText('Updated job sample');
    await expect(page.locator('#root')).toContainText('Updated sample company');
  });
});





