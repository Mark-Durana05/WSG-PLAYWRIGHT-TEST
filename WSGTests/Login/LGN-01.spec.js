import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js'; // Correct relative path

// Helper function to generate a unique email address for Mailnesia
function generateUniqueMailnesiaEmail(baseName = 'wsg-invite-test') {
    // Uses a timestamp to ensure the email is unique for every test run
    const timestamp = Date.now();
    return `${baseName}-${timestamp}@mailnesia.com`;
}

// LGN-04: Verify if the user can log in using email and auto-generated password (01)
// This test runs as part of the 'chromium-authenticated' project, relying on the
// auth.setup.js script to log in the Admin user and save the session state.
test('LGN-04: Invite User and Verify Login with Auto-Generated Password', async ({ page, context }) => {
    // --- PART 1: ACCOUNT INVITATION (Performed by the already logged-in Admin) ---

    const uniqueEmail = generateUniqueMailnesiaEmail();
    const uniqueEmailPrefix = uniqueEmail.split('@')[0];
    const adminUrl = `${ENV_URLS[ENV]}/wsg/project`; 

    // 1. Navigate to the Admin Dashboard (page is already authenticated via 'storageState')
    await page.goto(adminUrl); 
    
    // Check for successful navigation/authentication state
    await expect(page).toHaveURL(/.*\/wsg\/project/);
    await page.waitForLoadState('networkidle');
    await page.waitForLoadState('domcontentloaded');

    // Navigate to Accounts page
    await page.getByRole('listitem').filter({ hasText: 'Accounts' }).click();

    // 2. Click 'Add Account'
    await page.getByRole('button', { name: 'Add Account' }).click();

    // 3. Fill out the invitation form
    await page.getByRole('textbox', { name: 'Name' }).fill('WSG Invited Tester');
    await page.getByRole('textbox', { name: 'Email' }).fill(uniqueEmail);
    
    // Role selection
    await page.locator('.react-select__input-container').click();
    await page.getByRole('option', { name: 'Admin' }).click();
    
    // 4. Send Invitation and verify success
    await page.getByRole('button', { name: 'Invite' }).click();
    await expect(page.getByText('Account has been added')).toBeVisible();


    // ** NEW STEP: Log out the Admin user to ensure a clean state **
    await page.getByRole('listitem').filter({ hasText: /^$/ }).getByRole('button').click();
    await page.getByRole('button', { name: 'Sign Out' }).click();
    // Optional: Verify navigation back to the login page
    await expect(page).toHaveURL(/.*\/auth\/login/); 


    // --- PART 2: FETCH PASSWORD FROM MAILNESIA ---

    // 5. Open a new tab/page to access the Mailnesia inbox directly
    const mailnesiaPage = await context.newPage();
    const inboxUrl = `https://mailnesia.com/mailbox/${uniqueEmailPrefix}`;
    await mailnesiaPage.goto(inboxUrl);
    
    console.log(`Checking email inbox for: ${uniqueEmail}`);

    await mailnesiaPage.getByRole('button', { name: 'OK' }).click();

    // 6. Wait for the Invitation Email to appear (Give it 15 seconds)
    const emailLocator = mailnesiaPage.getByRole('link', { name: 'Wsg Api <no-reply@' });
    await emailLocator.waitFor({ state: 'visible', timeout: 15000 });
    
    // 7. Click the email to open the body content
    await emailLocator.click();
    
    // Wait for the content to load 
    await mailnesiaPage.waitForLoadState('networkidle');

    // 8. Extract the auto-generated password using regular expression (more robust)
    const emailBodyContent = await mailnesiaPage.locator('body').innerText(); 
    
    // Regex explanation: /Password:\s*\|?\s*(\S+)/i 
    const passwordRegex = /Password:\s*\|?\s*(\S+)/i;
    const match = emailBodyContent.match(passwordRegex);
    let autoPassword = '';

    if (match && match[1]) {
        autoPassword = match[1];
    }
    
    if (autoPassword.length === 0) {
        throw new Error('Could not find the auto-generated password using the expected pattern "Password: |" or a close variant. Check the email body content for the exact password format.');
    }
    
    console.log(`Extracted Password: ${autoPassword}`);

    // 9. Close the Mailnesia tab
    await mailnesiaPage.close();


    // --- PART 3: LOGIN WITH NEW CREDENTIALS ---

    // 10. Navigate to a new, fresh page context for the invited user's login attempt
    const newUserPage = await context.newPage(); 
    await newUserPage.goto(`${ENV_URLS[ENV]}/auth/login`);

    // 11. Fill in the new user's email and the extracted password
    await newUserPage.getByPlaceholder('Email').fill(uniqueEmail);
    await newUserPage.getByPlaceholder('Password').fill(autoPassword);

    // 12. Click login button
    await newUserPage.getByRole('button', { name: 'Log In' }).click();

    // 13. Verify successful login 
    await expect(newUserPage).toHaveURL(/.*\/wsg\/project/); 
    
    // 14. Close the new user page
    await newUserPage.close();
});
