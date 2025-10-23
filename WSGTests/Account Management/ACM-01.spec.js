import { test, expect } from '@playwright/test';
import { loginAdmin } from '../helpers/auth.js';



const testAccount = {
  name: 'Mark Chrstian',
  role: 'Admin',
};

const testEditAccount = {
  name: 'Mark Chrstian Edited'
};

async function login(page) {
  await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
  await loginAdmin(page);
  await page.getByText('Accounts').click();
}

test.describe('Account Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
     await page.getByRole('button', { name: 'Select Project' }).click();
      await page.getByRole('option', { name: 'Test 1' }).click();
      await page.getByText('Accounts').click();
})

  let email;

   test('User can add personnel from project details list', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Account' }).click();
    await page.getByRole('textbox', { name: 'Name' }).fill(testAccount.name);
    for (let i = 2; i < 5; i++) {
        try{
          email = `mcdurana+${Math.floor(Math.random() * 1000)}@jlabs.team`;

        await page.getByRole('textbox', { name: 'Email' }).fill(email);
        await page.locator('.react-select__input-container').first().click();
         await page.getByRole('option', { name: 'Admin' }).click();
        await page.getByRole('button', { name: 'Invite' }).click();
        await expect(page.getByRole('alert').last()).toHaveText(
            /Account has been added successfully./,
        { timeout: 10000 }
      );
      console.log('Email used:', email);
      console.log('Account has been added successfully.');
      await page.waitForTimeout(1000)
      break;
        } catch (e) {
            console.log('Email already in use, retrying...');
            continue;
        }

    }});
    test('User can edit personnel from project details list', async ({ page }) => {
    await expect(page.locator('table tbody tr').nth(1).locator('td').nth(0)).toHaveText(testAccount.name);
    await page.locator('table tbody tr').nth(1).locator('td').nth(0).click();
    await page.getByRole('button', { name: 'Edit' }).click();
    await page.getByRole('textbox', { name: 'Name' }).fill(testEditAccount.name);
    await page.click('.react-select__control');
    await page.keyboard.type('Admin');
    await page.keyboard.press('Enter');
    await page.getByRole('button', { name: 'Edit' }).last().click();
    await expect(page.getByRole('alert').last()).toHaveText(
        /Account has been edited successfully./,
    { timeout: 10000 }
  );
  console.log('Account has been updated successfully.');
    });

    test('User can disable personnel from project details list', async ({ page }) => {
    await expect(page.locator('table tbody tr').nth(1).locator('td').nth(0)).toHaveText(testEditAccount.name);
    await page.locator('table tbody tr').nth(1).locator('td').nth(0).click();
    await page.getByRole('button', { name: 'Disable' }).click();
    await page.getByRole('button', { name: 'Disable' }).last().click();
    await expect(page.getByRole('alert').last()).toHaveText(
        `${testEditAccount.name} has been disabled successfully.`,
    { timeout: 10000 }
  );
  await expect(page.locator('table tbody tr').nth(1).locator('td').nth(1)).toHaveText('Disabled');
  console.log('Account has been disabled successfully.');
    });

    test('User can delete personnel from project details list', async ({ page }) => {
    await expect(page.locator('table tbody tr').nth(1).locator('td').nth(0)).toHaveText(testEditAccount.name);
    await page.locator('table tbody tr').nth(1).locator('td').nth(0).click();
    await page.getByRole('button', { name: 'Delete' }).click();
    await page.getByRole('button', { name: 'Delete' }).last().click();
    await expect(page.getByRole('alert').last()).toHaveText(
        `${testEditAccount.name} has been deleted successfully.`,
    { timeout: 10000 }
  );
  console.log('Account has been deleted successfully.');
    });
})


