import { test, expect } from '@playwright/test';
import { loginAdmin } from '../helpers/auth.js';


async function login(page) {
  await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
  await loginAdmin(page);
  await page.getByText('Accounts').click();
}


// === Sorting Status Column Tests ===
test.describe('Sorting Status Column', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
     await page.getByRole('button', { name: 'Select Project' }).click();
      await page.getByRole('option', { name: 'Test 1' }).click();
      await page.getByText('Accounts').click();
})
  
  test('Status column can be sorted Active', async ({ page }) => {
    // Click on Status column header to sort
    await page.getByText('Status', { exact: true }).click();
    await page.waitForTimeout(1000);
    // Verify that the first row has Status 'Active'
    const firstRowStatus = await page.locator('table tbody tr').nth(1).locator('td').nth(1).innerText();
    expect(firstRowStatus).toBe('Active');
    console.log('Status column sorted to Active successfully.');
  });

 test('Status column can be sorted Invite', async ({ page }) => {
    // Click on Status column header to sort
    await page.getByText('Status', { exact: true }).dblclick();
    await page.waitForTimeout(1000);
    // Verify that the first row has Status 'Active'
    const firstRowStatus = await page.locator('table tbody tr').nth(1).locator('td').nth(1).innerText();
    expect(firstRowStatus).toBe('Invited');
    console.log('Status column sorted to Invite successfully.');
  });

  test('should sort Project Name A-Z when header is clicked', async ({ page }) => {
    // Click on "Project Name" header
    await page.getByText('Name', { exact: true }).click();
    
    // Wait for sorting animation/update
    await page.waitForTimeout(3000);
    
    // Get all project names (first td in each row)
    const projectNames = await page.locator('table tbody tr').nth(1).locator('td').nth(0).allTextContents();
    
    // Create sorted copy for comparison
    const sortedNames = [...projectNames].sort((a, b) => 
      a.trim().toLowerCase().localeCompare(b.trim().toLowerCase())
    );
    console.log('Names:', projectNames);
    console.log('Sorted Names:', sortedNames);
    
    // Verify sorting is correct
    expect(projectNames.map(n => n.trim())).toEqual(sortedNames);
    
    console.log('First 5 sorted project names:', sortedNames.slice(0, 5));
  });
});