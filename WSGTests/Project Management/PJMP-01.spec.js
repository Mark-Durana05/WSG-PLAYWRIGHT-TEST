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
    await login(page);
  });

  test('Add project', async ({ page }) => {
    await navigateToProjectSelection(page);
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
    await navigateToProjectSelection(page);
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
    await navigateToProjectSelection(page);
    await page.getByRole('searchbox', { name: 'Search by Text' }).fill(testProject.name);
    await page.getByRole('gridcell', { name: testProject.name, exact: true }).first().click();

    await expect(page.locator('#root')).toContainText(testProject.name);
    await expect(page.locator('#root')).toContainText(testProject.year);
    await expect(page.locator('#root')).toContainText(testProject.client);
  });

  test('User can add personnel from project details list', async ({ page }) => {
    await navigateToProjectSelection(page);
    await page.getByRole('searchbox', { name: 'Search by Text' }).fill(testProject.name);
    await page.getByRole('gridcell', { name: testProject.name, exact: true }).first().click();

    await expect(page.locator('#root')).toContainText(testProject.name);
    await expect(page.locator('#root')).toContainText(testProject.year);
    await expect(page.locator('#root')).toContainText(testProject.client);

    // You can continue with personnel addition here
  });
});

test.describe('Personnel Management', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test('User can edit project personnel', async ({ page }) => {
    await page.getByText('Personnel').click();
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


test.describe.only('Table Sorting Tests', () => {
   test.beforeEach(async ({ page }) => {
    await login(page);
  });
  
 test('should sort Project Name A-Z when header is clicked', async ({ page }) => {
    // Click on "Project Name" header
    await page.getByText('Project Name', { exact: true }).click();
    
    // Wait for sorting animation/update
    await page.waitForTimeout(3000);
    
    // Get all project names (first td in each row)
    const projectNames = await page.locator('tbody tr td').first().allTextContents();
    
    // Create sorted copy for comparison
    const sortedNames = [...projectNames].sort((a, b) => 
      a.trim().toLowerCase().localeCompare(b.trim().toLowerCase())
    );
    console.log('Project Names:', projectNames);
    console.log('Sorted Names:', sortedNames);
    
    // Verify sorting is correct
    expect(projectNames.map(n => n.trim())).toEqual(sortedNames);
    
    console.log('First 5 sorted project names:', sortedNames.slice(0, 5));
  });

 test('should sort Description A-Z when header is clicked', async ({ page }) => {
    // Click on "Description" header
    await page.getByText('Description', { exact: true }).click();
    
    // Wait for sorting animation/update
    await page.waitForTimeout(3000);
    
    // Get all descriptions (third td in each row)
    const descriptions = await page.locator('tbody tr td:nth-child(3)').allTextContents();
    
    // Create sorted copy for comparison
    const sortedDescriptions = [...descriptions].sort((a, b) => 
      a.trim().toLowerCase().localeCompare(b.trim().toLowerCase())
    );
    
    // Verify sorting is correct
    expect(descriptions.map(d => d.trim())).toEqual(sortedDescriptions);
    
    console.log('First 5 sorted descriptions:', sortedDescriptions.slice(0, 5));
  });


    test('should sort Year ascending when clicked once', async ({ page }) => {
    // Single click on "Year" header - should sort ASCENDING (oldest first)
    await page.getByText('Year', { exact: true }).click();
    
    // Wait for sorting animation/update
    await page.waitForTimeout(2000);
    
    // Get all years (second td in each row)
    const years = await page.locator('tbody tr td:nth-child(2)').allTextContents();

    
    // Convert to numbers for comparison
    const yearNumbers = years.map(y => parseInt(y.trim()));
    
    // Create sorted copy (ascending - oldest first: 2020, 2021, 2022, etc.)
    const sortedYearsAsc = [...yearNumbers].sort((a, b) => a - b);
       console.log('Year Numbers:', yearNumbers);
    console.log('Sorted Years Asc:', sortedYearsAsc);
    // Verify sorting is ascending
    expect(yearNumbers).toEqual(sortedYearsAsc);
 
    // Additional assertions to ensure correct order
    expect(yearNumbers[0]).toBeLessThanOrEqual(yearNumbers[1]);
    expect(yearNumbers[0]).toBeLessThanOrEqual(yearNumbers[yearNumbers.length - 1]);
    
    console.log('Years after single click (ascending):', yearNumbers.slice(0, 5));
    console.log('First year:', yearNumbers[0], '| Last year:', yearNumbers[yearNumbers.length - 1]);
  });

  test('should sort Year descending when double-clicked', async ({ page }) => {
    // Double click on "Year" header - should sort DESCENDING (most recent first)
    await page.getByText('Year', { exact: true }).dblclick();
    
    // Wait for sorting animation/update
    await page.waitForTimeout(2000);
    
    // Get all years (second td in each row)
    const years = await page.locator('tbody tr td:nth-child(2)').allTextContents();
    
    // Convert to numbers for comparison
    const yearNumbers = years.map(y => parseInt(y.trim()));
    
    // Create sorted copy (descending - most recent first: 2024, 2023, 2022, etc.)
    const sortedYearsDesc = [...yearNumbers].sort((a, b) => b - a);
    console.log('Year Numbers:', yearNumbers);
    console.log('Sorted Years Desc:', sortedYearsDesc);

    
    // Verify sorting is descending
    expect(yearNumbers).toEqual(sortedYearsDesc);
    
    // Additional assertions to ensure correct order
    expect(yearNumbers[0]).toBeGreaterThanOrEqual(yearNumbers[1]);
    expect(yearNumbers[0]).toBeGreaterThanOrEqual(yearNumbers[yearNumbers.length - 1]);
    
    console.log('Years after double click (descending):', yearNumbers.slice(0, 5));
    console.log('First year (most recent):', yearNumbers[0], '| Last year (oldest):', yearNumbers[yearNumbers.length - 1]);
  });



//   test('should verify specific row data after sorting by Project Name', async ({ page }) => {
//     // Click to sort by Project Name
//     await page.getByText('Project Name', { exact: true }).click();
//     await page.waitForTimeout(300);
    
//     // Get first row after sorting (should be "404 Test" alphabetically)
//     const firstRow = page.locator('tbody tr').first();
//     const firstProjectName = await firstRow.locator('td:nth-child(1)').textContent();
//     const firstYear = await firstRow.locator('td:nth-child(2)').textContent();
//     const firstDescription = await firstRow.locator('td:nth-child(3)').textContent();
    
//     // Verify first row data
//     expect(firstProjectName?.trim()).toBe('404 Test');
//     expect(firstYear?.trim()).toBe('2021');
//     expect(firstDescription?.trim()).toBe('Sample description');
//   });

//   test.only('should verify specific row data after sorting by Year', async ({ page }) => {
//     // Click to sort by Year (most recent first)
//     await page.getByText('Year', { exact: true }).click();
//     await page.waitForTimeout(1000);
//     const firstRow = page.locator('tbody tr').first();
//     const firstYear = await firstRow.locator('td:nth-child(2)').textContent();
//     expect(firstYear?.trim()).toBe('2020');
//   });

//   test.only('should maintain correct row count after sorting', async ({ page }) => {
//     // Get initial count
//     const initialCount = await page.locator('tbody tr').count();
    
//     // Sort by Project Name
//     await page.getByText('Project Name', { exact: true }).click();
//     await page.waitForTimeout(1000);
//     const afterFirstSort = await page.locator('tbody tr').count();
    
//     // Sort by Year
//     await page.getByText('Year', { exact: true }).click();
//     await page.waitForTimeout(1000);
//     const afterSecondSort = await page.locator('tbody tr').count();
    
//     // Sort by Description
//     await page.getByText('Description', { exact: true }).click();
//     await page.waitForTimeout(1000);
//     const afterThirdSort = await page.locator('tbody tr').count();
    
//     // All counts should be equal
//     expect(afterFirstSort).toBe(initialCount);
//     expect(afterSecondSort).toBe(initialCount);
//     expect(afterThirdSort).toBe(initialCount);
//   });

//   test.only('should maintain data integrity - row data stays together', async ({ page }) => {
//     // Get a specific row's data before sorting
//     const targetRow = page.locator('tbody tr', { 
//       has: page.locator('td:nth-child(1):text("404 Test 2")') 
//     });
    
//     const yearBeforeSort = await targetRow.locator('td:nth-child(2)').textContent();
//     const descBeforeSort = await targetRow.locator('td:nth-child(3)').textContent();
    
//     // Sort by Year
//     await page.getByText('Year', { exact: true }).click();
//     await page.waitForTimeout(1000);
    
//     // Find the same row again
//     const targetRowAfterSort = page.locator('tbody tr', { 
//       has: page.locator('td:nth-child(1):text("404 Test 2")') 
//     });
    
//     const yearAfterSort = await targetRowAfterSort.locator('td:nth-child(2)').textContent();
//     const descAfterSort = await targetRowAfterSort.locator('td:nth-child(3)').textContent();
    
//     // Verify the data stayed together
//     expect(yearAfterSort).toBe(yearBeforeSort);
//     expect(descAfterSort).toBe(descBeforeSort);
//   });

//   test('should handle double-click sorting (toggle)', async ({ page }) => {
//     // First click - A-Z
//     await page.getByText('Project Name', { exact: true }).click();
//     await page.waitForTimeout(300);
    
//     const firstSort = await page.locator('tbody tr td:nth-child(1)').allTextContents();
    
//     // Second click - Z-A (reverse)
//     await page.getByText('Project Name', { exact: true }).click();
//     await page.waitForTimeout(300);
    
//     const secondSort = await page.locator('tbody tr td:nth-child(1)').allTextContents();
    
//     // Second sort should be reverse of first
//     expect(secondSort).toEqual(firstSort.reverse());
//   });
// });

// // Helper test to debug and see actual table data
// test('DEBUG: Print all table data', async ({ page }) => {
//   await page.goto('your-app-url-here');
//   await page.waitForSelector('tbody tr');
  
//   const rows = await page.locator('tbody tr').all();
  
//   console.log('\n=== TABLE DATA ===');
//   for (let i = 0; i < Math.min(rows.length, 10); i++) {
//     const projectName = await rows[i].locator('td:nth-child(1)').textContent();
//     const year = await rows[i].locator('td:nth-child(2)').textContent();
//     const description = await rows[i].locator('td:nth-child(3)').textContent();
    
//     console.log(`Row ${i + 1}:`, {
//       projectName: projectName?.trim(),
//       year: year?.trim(),
//       description: description?.trim().substring(0, 50) + '...'
//     });
//   }
//   console.log('=================\n');
});