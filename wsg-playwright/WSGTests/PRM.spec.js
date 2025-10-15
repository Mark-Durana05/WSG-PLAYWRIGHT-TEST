import { test, expect } from '@playwright/test';


const credentials = {
  email: 'admin@jlabs.team',
  password: '123456',
};

const testPersonnel = {
  Fname: 'Mark',
  Lname: 'Chrsitian',
  Jtitle: 'Sample Jobs',
  Company: 'Company sample',
  Projects: 'Test 1',
};

const testEditPersonnel = {
  Fname: 'Mark23',
  Lname: 'Chrstian',
  Jtitle: 'Sample 1Jobs',
  Company: 'Company sample',
  Projects: 'Test 1',
};

async function login(page) {
  await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
  await page.getByRole('textbox', { name: 'Email' }).fill(credentials.email);
  await page.getByRole('textbox', { name: 'Password' }).fill(credentials.password);
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByText('Personnel').click();
}


test.describe('Personnel Management', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

   test.only('User can add personnel from project details list', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Personnel' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill(testPersonnel.Fname);
  await page.getByRole('textbox', { name: 'Last Name' }).fill(testPersonnel.Lname);
  await page.getByRole('textbox', { name: 'Job Title' }).fill(testPersonnel.Jtitle);
  await page.getByRole('textbox', { name: 'Company' }).fill(testPersonnel.Company);
  await page.locator('.react-select__input-container').first().click();
  await page.locator('#react-select-2-option-1').click();
  await page.getByRole('button', { name: 'Create' }).click();
  await expect(page.getByRole('alert').last()).toHaveText(
    /Personnel has been added successfully./,
    { timeout: 10000 }
  );
  console.log('Personnel has been added successfully.');
    });

  test.only('User can edit project personnel', async ({ page }) => {
    await page.locator('table tbody tr').nth(1).locator('td').nth(0).click();
    await page.getByRole('button', { name: 'Edit' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill(testEditPersonnel.Fname);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(testEditPersonnel.Lname);
    await page.getByRole('textbox', { name: 'Job Title' }).fill(testEditPersonnel.Jtitle);
    await page.getByRole('textbox', { name: 'Company' }).fill(testEditPersonnel.Company);
    await page.getByRole('button', { name: 'Save Changes' }).click();

    await expect(page.locator('h2')).toContainText(testEditPersonnel.Fname + ' ' + testEditPersonnel.Lname);
    await expect(page.locator('#root')).toContainText(testEditPersonnel.Jtitle);
    await expect(page.locator('#root')).toContainText(testEditPersonnel.Company);
    await expect(page.getByRole('alert').last()).toHaveText(
    /Personnel has been updated successfully./,
    { timeout: 10000 }
  );
  console.log('Personnel has been updated successfully.');
  });
test.only('Verify if the user can delete personnel', async ({ page }) => {
  await page.locator('table tbody tr').nth(1).locator('td').nth(0).click();
  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page.locator('#swal2-title')).toContainText(`Delete ${testEditPersonnel.Fname} ${testEditPersonnel.Lname} in the Personnel List?`);
  await page.getByRole('button', { name: 'Delete' }).click();
   await expect(page.getByRole('alert').last()).toHaveText(
    `${testEditPersonnel.Fname} ${testEditPersonnel.Lname} has been successfully deleted.`,
    { timeout: 10000 }
  );
    console.log(`${testEditPersonnel.Fname} ${testEditPersonnel.Lname} has been successfully deleted.`);
});
  test('Verify if the user can view personnel details', async ({ page }) => {
  await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('admin@jlabs.team');
  await page.getByRole('textbox', { name: 'Email' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password' }).fill('123456');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByText('Personnel').click();
  await page.getByRole('cell', { name: 'Mark Christian23 Team' }).click();
  await expect(page.getByRole('heading')).toContainText('Mark Christian23 Team');
  await expect(page.locator('#root')).toContainText('Electrician');
  await expect(page.locator('#root')).toContainText('None4');
  await expect(page.locator('#root')).toContainText('Will the home be fully gutted? (If already gutted, select yes.)');
});



test('test', async ({ page }) => {
  await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('admin@jlabs.team');
  await page.getByRole('textbox', { name: 'Email' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password' }).fill('123456');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByText('Personnel').click();
  await page.getByRole('cell', { name: 'Mark Christian23 Team' }).click();
  await expect(page.getByRole('heading')).toContainText('Mark Christian23 Team');
  await expect(page.locator('#root')).toContainText('Electrician');
  await expect(page.locator('#root')).toContainText('None4');
  await expect(page.locator('#root')).toContainText('Will the home be fully gutted? (If already gutted, select yes.)');
  await page.getByRole('button', { name: 'Add Personnel' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'First Name' }).fill('S');
  await page.getByRole('textbox', { name: 'First Name' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'First Name' }).fill('Sample 23');
  await page.getByRole('textbox', { name: 'Last Name' }).click();
  await page.getByRole('textbox', { name: 'Last Name' }).fill('ahsd');
  await page.getByRole('textbox', { name: 'Job Title' }).click();
  await page.getByRole('textbox', { name: 'Job Title' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Job Title' }).fill('J');
  await page.getByRole('textbox', { name: 'Job Title' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Job Title' }).fill('Job title');
  await page.getByRole('textbox', { name: 'Company' }).click();
  await page.getByRole('textbox', { name: 'Company' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Company' }).fill('C');
  await page.getByRole('textbox', { name: 'Company' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Company' }).fill('Companys');
  await page.locator('.react-select__input-container').first().click();
  await page.locator('#react-select-2-option-1').click();
  await page.getByRole('button', { name: 'Create' }).click();
  await expect(page.locator('tbody')).toContainText('Sample 23 ahsd');
  await page.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('button', { name: 'Back to list' }).click();
  await page.getByRole('button', { name: 'Delete' }).click();
  await page.getByRole('button', { name: 'Close this dialog' }).click();
  await page.getByRole('cell', { name: 'Sample 23 ahsd' }).getByRole('img').click();
  await page.getByRole('cell', { name: 'Mark Christian23 Team' }).locator('path').nth(1).click();
  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page.locator('#swal2-title')).toContainText('Delete Sample 23 ahsd in the Personnel List?');
  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page.locator('[id="2"]')).toContainText('Sample 23 ahsd has been successfully deleted.');
  await page.getByText('Mark Christian23 Team').click();
  await page.locator('.personnel-view-page > .top-bar').click();
});
});
