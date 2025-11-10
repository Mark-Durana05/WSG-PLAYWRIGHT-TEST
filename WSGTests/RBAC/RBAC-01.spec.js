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
  if (loginState.loginCount >= 3) {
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
async function navigateToAccounts(page) {
  await page.getByText('Accounts').click();
  await page.waitForLoadState('networkidle');
}

// Ensure we're on the list view, not detail view
async function ensureListView(page) {
  const backButton = page.getByRole('button', { name: 'Back to list' });
  const isVisible = await backButton.isVisible().catch(() => false);
  
  if (isVisible) {
    await backButton.click();
    await page.waitForLoadState('networkidle');
  }
}

// Select first user row
async function selectFirstUser(page) {
  await page.locator('table tbody tr').nth(1).locator('td').nth(0).click();
  await page.waitForTimeout(500);
}

roles.forEach(({ role, username, password, canEditUser, canAddData, canDeleteData, canDisableUser }) => {
  test.describe(`RBAC: ${role}`, () => {
    
    test.describe.configure({ mode: 'serial' });
    
    let sharedPage;
    
    test.beforeAll(async ({ browser }) => {
      sharedPage = await browser.newPage();
      await login(sharedPage, username, password);
      await navigateToAccounts(sharedPage);
    });
    
    test.afterAll(async () => {
      await sharedPage?.close();
    });

    test(`should ${canEditUser ? 'see' : 'not see'} Edit User button ${role}`, async () => {
      await ensureListView(sharedPage);
      await selectFirstUser(sharedPage);
      
      const editButton = sharedPage.getByRole('button', { name: 'Edit', exact: true });

      if (canEditUser) {
        await expect(editButton).toBeVisible();
      } else {
        await expect(editButton).not.toBeVisible();
      }
    });

    test(`should ${canAddData ? 'see' : 'not see'} Add Account button ${role}`, async () => {
      await ensureListView(sharedPage);
      
      const addButton = sharedPage.getByRole('button', { name: 'Add Account', exact: true });

      if (canAddData) {
        await expect(addButton).toBeVisible();
      } else {
        await expect(addButton).not.toBeVisible();
      }
    });

    test(`should ${canDeleteData ? 'see' : 'not see'} Delete User button ${role}`, async () => {
      await ensureListView(sharedPage);
      
      
      const deleteButton = sharedPage.getByRole('button', { name: 'Delete', exact: true });

      if (canDeleteData) {
        await expect(deleteButton).toBeVisible();
      } else {
        await expect(deleteButton).not.toBeVisible();
      }
    });

    test(`should ${canDisableUser ? 'see' : 'not see'} Disable User button ${role}`, async () => {
      await ensureListView(sharedPage);
      
      
      const disableButton = sharedPage.getByRole('button', { name: 'Disable', exact: true });

      if (canDisableUser) {
        await expect(disableButton).toBeVisible();
      } else {
        await expect(disableButton).not.toBeVisible();
      }
    });
  });
});