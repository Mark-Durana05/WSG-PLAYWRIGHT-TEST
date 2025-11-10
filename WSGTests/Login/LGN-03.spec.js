import { test, expect } from '@playwright/test';
import { ENV_URLS, ENV } from '../helpers/constants.js'; 

// Helper function to generate a unique email address for Mailnesia
function generateUniqueMailnesiaEmail(baseName = 'wsg-invite-test') {
    // Uses a timestamp to ensure the email is unique for every test run
    const timestamp = Date.now();
    return `${baseName}-${timestamp}@mailnesia.com`;
}

// LGN-04: Verify if the user can log in using email and auto-generated password (01)
test('Verify user can log in with auto-generated password', async ({ page, context }) => {
    // --- PART 1: ACCOUNT INVITATION (Admin must be authenticated) ---

    const uniqueEmail = generateUniqueMailnesiaEmail();
    const uniqueEmailPrefix = uniqueEmail.split('@')[0];
    const adminUrl = `${ENV_URLS[ENV]}/wsg/project`; 

    // 1. Navigate to the Admin Dashboard (Assumes existing admin session via 'chromium-authenticated' project)
    await page.goto(adminUrl); 
    
    // Check if we are successfully authenticated before proceeding
    await expect(page).toHaveURL(/.*\/wsg\/project/);

    // 2. Click 'Add Account'
    await page.getByRole('button', { name: 'Add Account' }).click();

    // 3. Fill out the invitation form
    await page.getByRole('textbox', { name: 'Name' }).fill('WSG Invited Tester');
    await page.getByRole('textbox', { name: 'Email' }).fill(uniqueEmail);
    // Assuming 'Select Role' is a placeholder or visible text label for the dropdown
    await page.locator('text=Select Role').click(); 
    await page.getByRole('option', { name: 'Admin' }).click();
    
    // 4. Send Invitation
    await page.getByRole('button', { name: 'Invite' }).click();
    await expect(page.getByText('Account has been added')).toBeVisible();


    // --- PART 2: FETCH PASSWORD FROM MAILNESIA ---

    // 5. Open a new tab/page to access the Mailnesia inbox directly
    const mailnesiaPage = await context.newPage();
    const inboxUrl = `https://mailnesia.com/mailbox/${uniqueEmailPrefix}`;
    await mailnesiaPage.goto(inboxUrl);
    
    console.log(`Checking email inbox for: ${uniqueEmail}`);

    // 6. Wait for the Invitation Email to appear (Give it 15 seconds)
    // Using the link role locator from your example snippet
    const emailLocator = mailnesiaPage.getByRole('link', { name: 'Wsg Api <no-reply@' });
    await emailLocator.waitFor({ state: 'visible', timeout: 15000 });
    
    // 7. Click the email to open the body content
    await emailLocator.click();
    
    // Wait for the content to load (adjust timeout if necessary)
    await mailnesiaPage.waitForLoadState('networkidle');

    // 8. Extract the auto-generated password using a precise pattern
    // The password follows "Password: |" 
    
    const emailBodyContent = await mailnesiaPage.locator('body').innerText(); 
    const passwordAnchor = 'Password: |'; // The exact string preceding the password
    
    // Find the index of the anchor string
    const anchorIndex = emailBodyContent.indexOf(passwordAnchor);
    
    let autoPassword = '';

    if (anchorIndex !== -1) {
        // Start searching immediately after the anchor string
        const startOfPassword = anchorIndex + passwordAnchor.length;
        // Slice the rest of the content from that point
        const remainingContent = emailBodyContent.substring(startOfPassword).trim();
        
        // The password is the first word (i.e., stops at the next whitespace or pipe |)
        // Split by whitespace and pipe to get the token
        autoPassword = remainingContent.split(/[\s|]/)[0];
    }
    
    if (autoPassword.length === 0) {
        // Fail the test if the password pattern isn't found
        throw new Error('Could not find the auto-generated password using the expected pattern "Password: |".');
    }
    
    console.log(`Extracted Password: ${autoPassword}`);

    // 9. Close the Mailnesia tab
    await mailnesiaPage.close();


    // --- PART 3: LOGIN WITH NEW CREDENTIALS ---

    // 10. Navigate to the login page (uses the existing admin page context)
    await page.goto(`${ENV_URLS[ENV]}/auth/login`);

    // 11. Fill in the new user's email and the extracted password
    await page.getByPlaceholder('Email').fill(uniqueEmail);
    await page.getByPlaceholder('Password').fill(autoPassword);

    // 12. Click login button
    await page.getByRole('button', { name: 'Log In' }).click();

    // 13. Verify successful login 
    await expect(page).toHaveURL(/.*\/wsg\/project/); 
    // You may also want to assert for a unique element visible only to the new user type:
    // await expect(page.getByText('WSG Invited Tester')).toBeVisible(); 
});

