import { test, expect } from '@playwright/test';
import roles from '../helpers/roleData.json';

// Shared state to track login attempts and implement rate limiting
const loginState = {
  lastLoginTime: 0,
  loginCount: 0,
  resetTime: 0
};

// More conservative rate limiting
async function handleRateLimit() {
  const now = Date.now();
  
  // Reset counter after 35 seconds (add 5s buffer)
  if (now - loginState.resetTime > 35000) {
    loginState.loginCount = 0;
    loginState.resetTime = now;
  }
  
  // If we've hit 3 logins, wait for the cooldown
  if (loginState.loginCount >= 4) {
    const waitTime = 35000 - (now - loginState.resetTime);
    if (waitTime > 0) {
      console.log(`Rate limit reached. Waiting ${Math.ceil(waitTime / 1000)}s...`);
      await new Promise(resolve => setTimeout(resolve, waitTime + 1000));
      loginState.loginCount = 0;
      loginState.resetTime = Date.now();
    }
  }
  
  // Add 3s delay between logins (more conservative)
  const timeSinceLastLogin = now - loginState.lastLoginTime;
  if (timeSinceLastLogin < 3000) {
    await new Promise(resolve => setTimeout(resolve, 3000 - timeSinceLastLogin));
  }
}

// Reusable login function
async function login(page, username, password, retries = 1) {
  await handleRateLimit();
  
  await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
  await page.waitForLoadState('networkidle');
  
  await page.getByRole('textbox', { name: 'Email' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Log In' }).click();
  
  // Check for rate limit error
  const rateLimitAlert = page.locator('text=You\'ve reached the limit');
  const isRateLimited = await rateLimitAlert.isVisible().catch(() => false);
  
  if (isRateLimited) {
    console.log('Rate limit detected. Waiting 35 seconds...');
    await page.waitForTimeout(35000);
    
    if (retries > 0) {
      console.log('Retrying login...');
      return await login(page, username, password, retries - 1);
    } else {
      throw new Error('Login failed: Rate limit exceeded');
    }
  }
  
  
  
  loginState.loginCount++;
  loginState.lastLoginTime = Date.now();
}

// Navigate to Accounts page
async function navigateToFlangeRegister(page) {
  await page.getByRole('button', { name: 'Select Project' }).click();
  await page.getByRole('option', { name: 'Test 1' }).first().click({ timeout: 60000 });
  
  const flangeButton = page.getByRole('button', { name: 'Drawing' });
  const isVisible = await flangeButton.isVisible({ timeout: 5000 }).catch(() => false);
  
  if (isVisible) {
    await flangeButton.click();
    await page.waitForLoadState('networkidle');
  } else {
    console.log('Drawing button not visible for this role - skipping navigation');
  }
}



// Select first user row
async function selectFirstUser(page) {
    await page.locator('tr:nth-child(2) > td > .checkbox > span').click({
    button: 'right'
  });
  await page.waitForTimeout(300); // Wait for UI to update
}

roles.forEach(({ role, username, password, canEditUser, canAddData, drawingSideBar, canDeleteData, canCopyData, canUpdateData  }) => {
  test.describe(`RBAC: ${role} | Drawing` , () => {
    
    test.describe.configure({ mode: 'serial' });
    
    let sharedPage;
    
    test.beforeAll(async ({ browser }) => {
      sharedPage = await browser.newPage();
      await login(sharedPage, username, password);
      await navigateToFlangeRegister(sharedPage);
    });
    
    test.afterAll(async () => {
      await sharedPage?.close();
    });
    test.only(`should ${drawingSideBar ? 'see' : 'not see'} Drawing button ${role}`, async () => {
     
      
      const drawingButton = sharedPage.getByRole('button', { name: 'Drawings', exact: true });  

      if (drawingSideBar) {
        await expect(drawingButton).toBeVisible();
      } else {
        await expect(drawingButton).not.toBeVisible();
      }
    });

    test(`should ${canEditUser ? 'see' : 'not see'} Edit button ${role}`, async () => {
 
  if (!drawingSideBar ) {
    console.log(`Role ${role} does not have access to Flange Register - skipping test`);
    test.skip();
    return;
  }
    await selectFirstUser(sharedPage);

  
  const editButton = sharedPage.getByText('Edit', { exact: true })
  
    if (canEditUser) {
        await expect(editButton).toBeVisible();
      } else {
        await expect(editButton).not.toBeVisible();
      }
    });

    

    test(`should ${canAddData ? 'see' : 'not see'} Add  button ${role}`, async () => {
       if (!drawingSideBar ) {
    console.log(`Role ${role} does not have access to Flange Register - skipping test`);
    test.skip();
    return;
  }
 

      const addButton = sharedPage.getByText('Add', {exact: true} );
       
       if (canAddData) {
    await expect(addButton).toBeVisible();
  } else {
      await expect(addButton).not.toBeVisible();
  }
    });

     test(`should ${canUpdateData ? 'see' : 'not see'} Update button ${role}`, async () => {
 if (!drawingSideBar ) {
    console.log(`Role ${role} does not have access to Flange Register - skipping test`);
    test.skip();
    return;
  }
      const UpdateButton = sharedPage.getByText('Update', {exact: true} );
      
        if (canUpdateData) {
    
    await expect(UpdateButton).toBeVisible();
  } else {
      await expect(UpdateButton).not.toBeVisible();
   
  }
    });

    test(`should ${canDeleteData ? 'see' : 'not see'} Delete User button ${role}`, async () => {
      if (!drawingSideBar ) {
    console.log(`Role ${role} does not have access to Flange Register - skipping test`);
    test.skip();
    return;
  }
 
      
      
      const deleteButton = sharedPage.getByText('Delete', {exact: true} );
      
       if (canDeleteData) {
    
    await expect(deleteButton).toBeVisible();
  } else {
   
      await expect(deleteButton).not.toBeVisible();
   
  }
    });
  });
});


// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
//   await page.getByRole('textbox', { name: 'Email' }).click();
//   await page.getByRole('textbox', { name: 'Email' }).fill('admin@jlabs.tea,');
//   await page.getByRole('textbox', { name: 'Email' }).press('Tab');
//   await page.getByRole('textbox', { name: 'Password' }).press('Tab');
//   await page.getByRole('textbox', { name: 'Email' }).click();
//   await page.getByRole('textbox', { name: 'Email' }).fill('admin@jlabs.team');
//   await page.getByRole('textbox', { name: 'Email' }).press('Tab');
//   await page.getByRole('textbox', { name: 'Password' }).fill('123456');
//   await page.getByRole('button', { name: 'Log In' }).click();
//   await page.getByRole('button', { name: 'Select Project' }).click();
//   await page.locator('#react-select-2-option-0').click();
//   await page.getByRole('button', { name: 'Drawings' }).click();
//   await page.getByText('test to delete drawing.png').click();
//   await page.getByRole('cell', { name: 'test to delete drawing.png' }).locator('span').click({
//     button: 'right'
//   });
//   await page.getByText('Add', { exact: true }).click();
//   await page.getByRole('button', { name: 'Close' }).click();
//   await page.getByRole('cell', { name: 'test to delete drawing.png' }).locator('span').click({
//     button: 'right'
//   });
//   const page1Promise = page.waitForEvent('popup');
//   await page.locator('div').filter({ hasText: /^Edit$/ }).click();
//   const page1 = await page1Promise;
//   await page1.goto('https://d3th0x0zoh33nx.cloudfront.net/019a478c-4dbf-727d-baa3-e88ef4b66344?t=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL2NvbGQtaGFtbGV0LWVpbTRtdnNhdDd2aS52YXBvci1mYXJtLWYxLmNvbS9hcGkvY2xpZW50L2F1dGgvbG9naW4iLCJpYXQiOjE3NjI0MjQxNTgsIm5iZiI6MTc2MjQyNDE1OCwianRpIjoiOHlQclBLYVMyRkxVNTZZUyIsInN1YiI6IjlkODYxNTUwLWJjYzMtNDJiYy1iN2IxLTFiNzFhMTZjNzEwMyIsInBydiI6IjIzYmQ1Yzg5NDlmNjAwYWRiMzllNzAxYzQwMDg3MmRiN2E1OTc2ZjcifQ.T1EsQZlnK7bAtALjSvWCV33OK7fj8dY6Pw-vB_rZml8');
//   await page.getByRole('cell', { name: 'test to delete drawing.png' }).locator('span').click({
//     button: 'right'
//   });
//   await page.locator('div').filter({ hasText: /^Update$/ }).click();
//   await page.getByRole('button', { name: 'Close' }).click();
//   await page.getByRole('cell', { name: 'test to delete drawing.png' }).locator('span').click({
//     button: 'right'
//   });
//   await page.locator('div').filter({ hasText: /^Delete$/ }).click();
//   await page.getByRole('button', { name: 'Close this dialog' }).click();
// });