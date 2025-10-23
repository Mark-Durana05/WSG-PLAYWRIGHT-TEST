import { test, expect } from '@playwright/test';

const credentials = {
  email: 'admin@jlabs.team',
  password: '123456',
};

async function login(page) {
  await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
  await page.getByRole('textbox', { name: 'Email' }).fill(credentials.email);
  await page.getByRole('textbox', { name: 'Password' }).fill(credentials.password);
  await page.getByRole('button', { name: 'Log In' }).click();
}

test.describe('Table Sorting Tests', () => {

    test.beforeEach(async ({ page }) => {
    await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
    await page.getByText('Projects').click();
  await page.getByRole('button', { name: 'Select Project' }).click();
  await page.getByRole('option', { name: 'Test 1' }).click();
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

});