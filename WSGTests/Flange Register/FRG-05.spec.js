// import { test, expect } from '@playwright/test';



// test.describe.serial('Flange Management(Drawing)', () => {
//   test.beforeEach(async ({ page }) => {
//     await page.goto(`https://d28hbaebvkopun.cloudfront.net/auth/login`);
//      await page.getByRole('button', { name: 'Select Project' }).click();
//       await page.getByRole('option', { name: 'Test 1' }).click();
//       await page.getByRole('button', { name: 'Flange Register' }).click();
//   });


// test('Add Drawing', async ({ page }) => {
//   await page.locator('tr:nth-child(2) > td > .checkbox > span').click();
//   await page.getByText('Drawings').nth(1).click();
//   await page.getByRole('button', { name: 'Add Drawing' }).click();
//   await expect(page.getByRole('heading')).toContainText('Add Drawing');
//   await page.getByRole('row', { name: 'ISO 230' }).locator('div').first().click();
//   await page.getByRole('button', { name: 'Add', exact: true }).click();
//   await page.waitForTimeout(1000)
// //   await expect(page.getByRole('alert').last()).toHaveText(
// //       /Successfully created flange drawings./,
// //       { timeout: 10000 }
  
// //     );
// });

// test('Edit Drawing', async ({ page }) => {
//   await page.locator('tr:nth-child(2) > td > .checkbox > span').click();
//   await page.getByText('Drawings').nth(1).click();
//  await page.getByRole('row', { name: 'ISO 230' }).locator('div').first().click();
//   const page1Promise = page.waitForEvent('popup');
//   await page.getByRole('button', { name: 'Edit' }).click();
//   const page1 = await page1Promise;
//   await page1.goto('https://d3th0x0zoh33nx.cloudfront.net/019a04a0-26cb-7285-a002-46e31ec0c75b?t=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL2NvbGQtaGFtbGV0LWVpbTRtdnNhdDd2aS52YXBvci1mYXJtLWYxLmNvbS9hcGkvY2xpZW50L2F1dGgvbG9naW4iLCJpYXQiOjE3NjEwMTQyNzksIm5iZiI6MTc2MTAxNDI3OSwianRpIjoiZVNqNVhFUzFvQXhXU1ZPaSIsInN1YiI6IjlkODYxNTUwLWJjYzMtNDJiYy1iN2IxLTFiNzFhMTZjNzEwMyIsInBydiI6IjIzYmQ1Yzg5NDlmNjAwYWRiMzllNzAxYzQwMDg3MmRiN2E1OTc2ZjcifQ.7uhvCCckooxOTeQQlWYnLT8ZaKlTZuu1oOWq5_DzpG8&fr=flange');
//   await page1.locator('div').filter({ hasText: /^Rectangle$/ }).nth(1).click();
//   await page1.locator('canvas').nth(2).click();
//   await page1.locator('.canvas-scroll-container').click();
//   await page1.locator('canvas').nth(2).click({
//     position: {
//       x: 298,
//       y: 138
//     }
//   });
//   await page1.getByRole('button', { name: 'Save Arrow Down' }).click();
  
// });

// })