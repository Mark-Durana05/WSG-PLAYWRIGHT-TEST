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
  
  const flangeButton = page.getByRole('button', { name: 'Flange Register' });
  const isVisible = await flangeButton.isVisible({ timeout: 5000 }).catch(() => false);
  
  if (isVisible) {
    await flangeButton.click();
    await page.waitForLoadState('networkidle');
  } else {
    console.log('Flange Register button not visible for this role - skipping navigation');
  }
}



// Select first user row
async function selectFirstUser(page) {
  await page.locator('tr:nth-child(2) > td > .checkbox > span').click();
  await page.waitForTimeout(300); // Wait for UI to update
  
  const actionButton = page.getByRole('button', { name: 'Actions' });
  const isVisible = await actionButton.isVisible({ timeout: 2000 }).catch(() => false);
  
  if (isVisible) {
    await actionButton.click();
    await page.waitForTimeout(300); // Wait for menu to open
  } else {
    console.log('Actions button not visible for this role');
  }
}

roles.forEach(({ role, username, password, canEditUser, canAddData, flangeSideBar, canDeleteData, canCopyData  }) => {
  test.describe(`RBAC: ${role} | Flange Register` , () => {
    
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
    test(`should ${flangeSideBar ? 'see' : 'not see'} Flange Register button ${role}`, async () => {
     
      
      const flangeregisterButton = sharedPage.getByRole('button', { name: 'Flange Register' })

      if (flangeSideBar) {
        await expect(flangeregisterButton).toBeVisible();
      } else {
        await expect(flangeregisterButton).not.toBeVisible();
      }
    });

    test(`should ${canEditUser ? 'see' : 'not see'} Edit button ${role}`, async () => {
 
  if (!flangeSideBar ) {
    console.log(`Role ${role} does not have access to Flange Register - skipping test`);
    test.skip();
    return;
  }
    await selectFirstUser(sharedPage);

  
  const actionsButton = sharedPage.getByRole('button', { name: 'Actions' });
  const editButton = sharedPage.getByRole('menuitem', { name: 'Edit', exact: true });
  
  if (canEditUser) {
    await expect(actionsButton).toBeVisible();
    await expect(editButton).toBeVisible();
  } else {
    // If Actions button isn't visible, edit won't be either
    const actionsVisible = await actionsButton.isVisible({ timeout: 2000 }).catch(() => false);
    
    if (actionsVisible) {
      await expect(editButton).not.toBeVisible();
    } else {
      // Actions button itself isn't visible, so edit definitely isn't accessible
      await expect(actionsButton).not.toBeVisible();
    }
  }
});
    

    test(`should ${canAddData ? 'see' : 'not see'} Add  button ${role}`, async () => {
       if (!flangeSideBar ) {
    console.log(`Role ${role} does not have access to Flange Register - skipping test`);
    test.skip();
    return;
  }
 

      const addButton = sharedPage.getByRole('menuitem', { name: 'Add', exact: true });
       const actionsButton = sharedPage.getByRole('button', { name: 'Actions' });
       if (canAddData) {
    await expect(actionsButton).toBeVisible();
    await expect(addButton).toBeVisible();
  } else {
    // If Actions button isn't visible, edit won't be either
    const actionsVisible = await actionsButton.isVisible({ timeout: 2000 }).catch(() => false);
    
    if (actionsVisible) {
      await expect(addButton).not.toBeVisible();
    } else {
      // Actions button itself isn't visible, so edit definitely isn't accessible
      await expect(actionsButton).not.toBeVisible();
    }
  }
    });

     test(`should ${canCopyData ? 'see' : 'not see'} Copy button ${role}`, async () => {
 if (!flangeSideBar ) {
    console.log(`Role ${role} does not have access to Flange Register - skipping test`);
    test.skip();
    return;
  }
      const copyButton = sharedPage.getByRole('menuitem', { name: 'Copy', exact: true });
      const actionsButton = sharedPage.getByRole('button', { name: 'Actions' });
        if (canCopyData) {
    await expect(actionsButton).toBeVisible();
    await expect(copyButton).toBeVisible();
  } else {
    // If Actions button isn't visible, edit won't be either
    const actionsVisible = await actionsButton.isVisible({ timeout: 2000 }).catch(() => false);
    
    if (actionsVisible) {
      await expect(copyButton).not.toBeVisible();
    } else {
      // Actions button itself isn't visible, so edit definitely isn't accessible
      await expect(actionsButton).not.toBeVisible();
    }
  }
    });

    test(`should ${canDeleteData ? 'see' : 'not see'} Delete User button ${role}`, async () => {
      if (!flangeSideBar ) {
    console.log(`Role ${role} does not have access to Flange Register - skipping test`);
    test.skip();
    return;
  }
 
      
      
      const deleteButton = sharedPage.getByRole('menuitem', { name: 'Delete' })
      const actionsButton = sharedPage.getByRole('button', { name: 'Actions' });
       if (canDeleteData) {
    await expect(actionsButton).toBeVisible();
    await expect(deleteButton).toBeVisible();
  } else {
    // If Actions button isn't visible, edit won't be either
    const actionsVisible = await actionsButton.isVisible({ timeout: 2000 }).catch(() => false);
    
    if (actionsVisible) {
      await expect(deleteButton).not.toBeVisible();
    } else {
      // Actions button itself isn't visible, so edit definitely isn't accessible
      await expect(actionsButton).not.toBeVisible();
    }
  }
    });

  });
});


// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://d28hbaebvkopun.cloudfront.net/auth/login');
//   await page.getByRole('textbox', { name: 'Email' }).click();
//   await page.getByRole('textbox', { name: 'Email' }).fill('admin@jlabs.team');
//   await page.getByRole('textbox', { name: 'Email' }).press('Tab');
//   await page.getByRole('textbox', { name: 'Password' }).fill('12345');
//   await page.getByRole('button', { name: 'Log In' }).click();
//   await page.getByRole('textbox', { name: 'Password' }).click();
//   await page.getByRole('textbox', { name: 'Password' }).fill('123456');
//   await page.getByRole('button', { name: 'Log In' }).click();
//   await page.getByRole('button', { name: 'Select Project' }).click();
//   await page.locator('#react-select-2-option-0').click();
//   await page.getByRole('button', { name: 'Flange Register' }).click();
//   await page.locator('tr:nth-child(2) > td > .checkbox > span').click();
//   await page.getByRole('button', { name: 'Actions' }).click();
//   await page.locator('tr:nth-child(2) > td > .checkbox > span').click({
//     button: 'right'
//   });
// });