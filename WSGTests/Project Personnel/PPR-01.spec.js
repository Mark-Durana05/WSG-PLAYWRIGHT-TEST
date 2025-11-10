import { test, expect } from '@playwright/test';
import path from 'path';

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

test.describe('Project Personnel', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
        //  await page.getByRole('button', { name: 'Select Project' }).click();
        //   await page.getByRole('option', { name: 'Test 1' }).click();
        await page.getByRole('button', { name: 'Project Personnel' }).click();
    });

    test('Add Personnel', async ({ page }) => {
        const filePath = path.resolve(__dirname, '../../assets/Documents-sample.jpeg');
        await page.getByRole('button', { name: 'Project Personnel' }).click();
        await page.getByRole('button', { name: 'Add Personnel' }).click();
        await expect(page.getByRole('heading')).toContainText('Add New Personnel');
        await page.locator('input[type="file"]').setInputFiles(filePath);
        await page.getByRole('textbox', { name: 'First Name' }).fill(testPersonnel.Fname);
        await page.getByRole('textbox', { name: 'Last Name' }).fill(testPersonnel.Lname);
        await page.getByRole('textbox', { name: 'Job Title' }).fill(testPersonnel.Jtitle);
        await page.getByRole('textbox', { name: 'Company' }).fill(testPersonnel.Company);
        await page.getByText('Add Qualification').click();
        await page.getByRole('button', { name: 'Create' }).click();
        await page.waitForTimeout(1000);
    })
    test('User can edit project personnel', async ({ page }) => {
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
    test('Verify if the user can delete personnel', async ({ page }) => {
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

    test('Verify that users can add new personnel with disabled status, no photo and qualifications', async ({ page }) => {
        await page.getByRole('button', { name: 'Add Personnel' }).click();
        await expect(page.getByRole('heading')).toContainText('Add New Personnel');
        await page.locator('#verification-form rect').nth(1).click();
        await expect(page.locator('#verification-form')).toContainText('Disabled');
        await page.getByRole('textbox', { name: 'First Name' }).fill(testPersonnel.Fname);
        await page.getByRole('textbox', { name: 'Last Name' }).fill(testPersonnel.Lname);
        await page.getByRole('textbox', { name: 'Job Title' }).fill(testPersonnel.Jtitle);
        await page.getByRole('textbox', { name: 'Company' }).fill(testPersonnel.Company);
        await page.getByText('Add Qualification').click();
        await page.getByRole('button', { name: 'Create' }).click();
        await page.waitForTimeout(1000);
    })

});


