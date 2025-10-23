// const { test, expect } = require('@playwright/test');
// const path = require('path');

// // Constants
// const BASE_URL = 'https://d28hbaebvkopun.cloudfront.net';
// const PROJECT_NAME = 'Test 1';
// const DEFAULT_TIMEOUT = 30000;

// const TEST_DATA = {
//   documentName: 'Documents to Flange Registers',
//   documentNumber: `DOC-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
//   flangeId: 'JD-001 copy',
//   filePath: path.resolve(__dirname, '../../assets/Documents-sample.jpeg')
// };

// // Helper Class
// class DocumentTestHelper {
//   constructor(page) {
//     this.page = page;
//   }

//   async selectProject(projectName) {
//     await this.page.getByRole('button', { name: 'Select Project' }).click();
//     await this.page.getByRole('option', { name: projectName }).click({ timeout: 10000 });
//     await this.page.waitForLoadState('networkidle');
//   }

//   async navigateToDocuments() {
//     await this.page.getByRole('button', { name: 'Documents' }).click();
//     await this.page.waitForLoadState('networkidle');
//   }

//   async navigateToFlangeRegister() {
//     await this.page.getByRole('button', { name: 'Flange Register' }).click();
//     await this.page.waitForLoadState('networkidle');
//   }

//   async uploadFile(filePath) {
//     await this.page.locator('input[type="file"]').setInputFiles(filePath);
//     // Wait for file to be processed
//     await this.page.waitForTimeout(1000);
//   }

//   async fillDocumentName(name) {
//     const fileNameInput = this.page.getByRole('textbox', { name: 'File Name' });
//     await fileNameInput.click();
//     await fileNameInput.fill(name);
//   }
//   generateUniqueDocumentNumber() {
//     return `DOC-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
//   }

//   async fillDocumentNumber(number) {
//     await this.page.getByRole('textbox', { name: 'Number' }).fill(number);
//   }

//   async submitDocument() {
//   await this.page.getByRole('button', { name: 'Add', exact: true }).click();
//   await this.page.waitForLoadState('networkidle');
// }

//   async waitForSuccessMessage(expectedMessage, timeout = 10000) {
//     await expect(this.page.getByRole('alert').last()).toHaveText(
//       new RegExp(expectedMessage),
//       { timeout }
//     );
//   }
//   async openFlangeDetails(flangeId) {
//     await this.page.getByText(flangeId).first().click();
//     await this.page.waitForTimeout(500);
//   }

//   async openDocumentsTab() {
//     await this.page.getByText('Documents').nth(1).click();
//     await this.page.waitForTimeout(500);
//   }

//   async addNewDocumentToFlange() {
//     await this.page.getByRole('button', { name: 'Add New Document' }).click();
//     await this.page.waitForSelector('#document-form', { state: 'visible', timeout: 5000 });
//   }

// async selectDocumentFromList(documentNumber) {
//   // Wait for the table to load
//   await this.page.waitForSelector('#document-form tbody', { state: 'visible' });
  
//   // Find and click the checkbox for the document
//   const row = this.page.locator(`#document-form tbody tr:has-text("${documentNumber}")`);
//   await row.waitFor({ state: 'visible', timeout: 10000 });
  
//   // Click the checkbox
//   await row.locator('.checkbox').click();
// }

//   async deleteDocument(documentName) {
//     await this.page.getByText(documentName).first().click();
//     await this.page.getByRole('button', { name: 'Delete' }).click();
//   }

//   async confirmDeletion() {
//     await this.page.getByRole('button', { name: 'Delete' }).click();
//     await this.page.waitForLoadState('networkidle');
//   }

//   async verifyDocumentNotPresent(documentName, timeout = 10000) {
//     const documentCell = this.page.getByRole('cell', { name: documentName });
//     await expect(documentCell).toHaveCount(0, { timeout });
//   }

// }

// test.describe('Documents Management (Invalid)', () => {
//   let helper;

//   test.beforeEach(async ({ page }) => {
//     helper = new DocumentTestHelper(page);
//     await page.goto(`${BASE_URL}/auth/login`);
//     await helper.selectProject(PROJECT_NAME);
//   });

//   test('Create, link, and delete document workflow', async ({ page }) => {
//     test.setTimeout(DEFAULT_TIMEOUT);

//     // Step 1: Create a new document
//     await test.step('Create new document with file upload', async () => {
//       // Navigate to Documents section
//       await helper.navigateToDocuments();
      
//       // Open Add Document form
//       await page.getByRole('button', { name: 'Add Document' }).click();
      
//       // Upload file
//       await helper.uploadFile(TEST_DATA.filePath);
      
//       // Fill document details
//       await helper.fillDocumentName(TEST_DATA.documentName);
//       await helper.fillDocumentNumber(TEST_DATA.documentNumber);
      
//       // Submit the document
//       await helper.submitDocument();
      
//       // Verify success message
//       await helper.waitForSuccessMessage('Document created successfully.');
      
//       console.log('✓ Document created successfully');
//     });

//     // Step 2: Link document to flange register
//     await test.step('Link document to flange register', async () => {
//       // Navigate to Flange Register
//       await helper.navigateToFlangeRegister();
      
//       // Open specific flange
//       await helper.openFlangeDetails(TEST_DATA.flangeId);
      
//       // Open Documents tab within flange
//       await helper.openDocumentsTab();
      
//       // Add new document to flange
//       await helper.addNewDocumentToFlange();
      
//       // Verify document is available in the list
//       await expect(page.locator('#document-form')).toContainText(
//         TEST_DATA.documentName,
//         { timeout: 5000 }
//       );
      
//       // Select the document
//       await helper.selectDocumentFromList(TEST_DATA.documentNumber);
      
//       // Submit to link document to flange
//       await helper.submitDocument();
      
//       // Verify success message
//       await helper.waitForSuccessMessage('Successfully created flange documents.');
      
//       // Verify document appears in flange documents list
//       await expect(page.getByText(TEST_DATA.documentNumber)).toBeVisible({
//         timeout: 5000
//       });
      
//       console.log('✓ Document linked to flange successfully');
//     });

//     // Step 3: Delete document from main documents list
//     await test.step('Delete document from documents list', async () => {
//       // Navigate back to Documents section
//       await helper.navigateToDocuments();
      
//       // Select and initiate delete
//       await helper.deleteDocument(TEST_DATA.documentName);
      
//       // Verify deletion confirmation modal
//       await expect(page.locator('#swal2-title')).toContainText(
//         `Delete ${TEST_DATA.documentName} in the Documents List?`,
//         { timeout: 5000 }
//       );
      
//       // Confirm deletion
//       await helper.confirmDeletion();
      
//       // Verify success message
//       await helper.waitForSuccessMessage(
//         `${TEST_DATA.documentName} has been deleted successfully.`);
      
//       console.log('✓ Document deleted successfully');
//     });

//     // Step 4: Verify document is removed from flange register
//     await test.step('Verify document removal from flange register', async () => {
//       // Navigate back to Flange Register
//       await helper.navigateToFlangeRegister();
      
//       // Open the same flange
//       await helper.openFlangeDetails(TEST_DATA.flangeId);
      
//       // Open Documents tab
//       await helper.openDocumentsTab();
      
//       // Verify document is no longer in flange documents list
//       await helper.verifyDocumentNotPresent(TEST_DATA.documentName);
      
//       console.log('✓ Document removed from flange documents list');
      
//       // Open add document modal
//       await helper.addNewDocumentToFlange();
      
//       // Verify document is not available in the selection list
//       await helper.verifyDocumentNotPresent(TEST_DATA.documentName);
      
//       console.log('✓ Document not available in add document list');
      
     
//     });

//     console.log('✓ Full document workflow test completed successfully');
//   });

//   test.afterEach(async ({ page }) => {
//     await page.close();
//   });
// });

// // Additional test for individual operations (useful for debugging)
// test.describe('Documents Management - Individual Operations', () => {
//   let helper;

//   test.beforeEach(async ({ page }) => {
//     helper = new DocumentTestHelper(page);
//     await page.goto(`${BASE_URL}/auth/login`);
//     await helper.selectProject(PROJECT_NAME);
//   });

//   test('Upload document only', async ({ page }) => {
//     const uniqueNum = helper.generateUniqueDocumentNumber();
//     await helper.navigateToDocuments();
//     await page.getByRole('button', { name: 'Add Document' }).click();
    
//     await helper.uploadFile(TEST_DATA.filePath);
//     await helper.fillDocumentName('Test Document Upload');
//     await helper.fillDocumentNumber(uniqueNum);
//     await helper.submitDocument();
    
//     await helper.waitForSuccessMessage('Document created successfully.');
//   });

//   test('Link existing document to flange', async ({ page }) => {
//     await helper.navigateToFlangeRegister();
//     await helper.openFlangeDetails(TEST_DATA.flangeId);
//     await helper.openDocumentsTab();
    
//     await helper.addNewDocumentToFlange();
    
//     // Select first available document
//     const firstDocument = page.locator('#document-form tbody tr').first();
//     if (await firstDocument.count() > 0) {
//       await firstDocument.getByRole('img').click();
//       await helper.submitDocument();
//       await helper.waitForSuccessMessage('Successfully created flange documents.', '3');
//     }
//   });

//   test('Verify document deletion cascade', async ({ page }) => {
//     // This test verifies that deleting from main list removes from flange
//     await helper.navigateToFlangeRegister();
//     await helper.openFlangeDetails(TEST_DATA.flangeId);
//     await helper.openDocumentsTab();
    
//     // Get count of current documents
//     const initialCount = await page.locator('#document-form tbody tr').count();
//     console.log(`Initial document count: ${initialCount}`);
    
//     // Document should not exist after deletion
//     await helper.verifyDocumentNotPresent(TEST_DATA.documentName);
//   });

//   test.afterEach(async ({ page }) => {
//     await page.close();
//   });
// });