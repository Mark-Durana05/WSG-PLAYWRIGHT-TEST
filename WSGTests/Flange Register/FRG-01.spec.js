const { test, expect } = require('@playwright/test');
import {
fillFlangeSpecifications,
fillBoltSpecifications,
fillGasketSpecifications,
fillPipeSpecifications
} from '../helpers/FlangeHelpers.spec'

// Constants
const BASE_URL = 'https://d28hbaebvkopun.cloudfront.net';
const PROJECT_NAME = 'Test 1';
const MAX_RETRY_ATTEMPTS = 3;
const DEFAULT_TIMEOUT = 40000;

// Helper Functions
class FlangeTestHelper {
  constructor(page) {
    this.page = page;
  }

  async login() {
    await this.page.goto(`${BASE_URL}/auth/login`);
    await this.page.getByRole('button', { name: 'Select Project' }).click();
    await this.page.getByRole('option', { name: PROJECT_NAME }).click({ timeout: 60000 });
    await this.page.getByRole('button', { name: 'Flange Register' }).click();
  }

  async selectDropdownOption(locator, optionName) {
  await this.page.locator(locator).first().click();
  await this.page.getByRole('option', { name: optionName }).click();
}
 async fillMainDescription(value) {
    await this.page.locator('textarea[name="description"]').fill(value);
  }

  async fillGasketDescription(value) {
    await this.page.locator('input[name="gasket_description"]').fill(value);
  }

  async fillTextField(label, value) {
    await this.page.getByRole('textbox', { name: label }).fill(value);
  }

  async waitForSuccessMessage(expectedMessage, timeout = 10000) {
    await expect(this.page.getByRole('alert').last()).toHaveText(
      new RegExp(expectedMessage),
      { timeout }
    );
  }

  generateRandomJointID() {
    return `JD-${Math.floor(Math.random() * 1000)}`;
  }

  async rightClickFirstRow() {
    await this.page.locator('tr:nth-child(2) > td > .checkbox > span').click({
      button: 'right'
    });
  }
}

// Selectors (for better maintainability)
const Selectors = {
  priorityDropdown: '.col-md-12 > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
  statusDropdown: 'div:nth-child(11) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
  workpackDropdown: 'div:nth-child(11) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container',
  moduleDropdown: 'div:nth-child(12) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
  areaDropdown: 'div:nth-child(13) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
  subAreaDropdown: 'div:nth-child(14) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
  testTypeDropdown: 'div:nth-child(15) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
};

// Specification Helper Functions

test.describe.serial('Flange Management', () => {
  let helper;
  let generatedJointID;

  test.beforeEach(async ({ page }) => {
    helper = new FlangeTestHelper(page);
    await helper.login();
  });

  test('Add Flange with specification', async ({ page }) => {
    test.setTimeout(DEFAULT_TIMEOUT);

    // Open Add Flange form
    await page.getByRole('button', { name: 'Add Flange' }).click();
    await expect(page.locator('form')).toContainText('Add Flange');

    // Set verification status
    await page.locator('div').filter({ hasText: /^Verified$/ }).getByRole('img').click();

    // Retry logic for duplicate Joint IDs
    for (let attempt = 0; attempt < MAX_RETRY_ATTEMPTS; attempt++) {
      try {
        generatedJointID = helper.generateRandomJointID();
        console.log(`Attempt ${attempt + 1}: Using Joint ID: ${generatedJointID}`);

        // Fill Basic Information
        await helper.fillTextField('Joint ID', generatedJointID);
        await helper.selectDropdownOption(
          '.react-select__input-container',
          'Disassembled'
        );
        await helper.fillTextField('Customer ID', '001');
        await helper.fillTextField('Temp Tag', '23');
        
        // Set Priority
        await helper.selectDropdownOption(Selectors.priorityDropdown, 'Low');

        // Fill Pipe and Description
        await helper.fillTextField('Pipe Spec', 'Pipe specs');
        await helper.fillMainDescription('Desc.');

        // Set Status and Workpack
        await page.locator(Selectors.statusDropdown).first().click();
        await page.getByRole('option', { name: 'Manual', exact: true }).click();
        await page.locator(Selectors.workpackDropdown).click();
        await page.getByRole('option', { name: 'Playwright Workpack' }).click();

        // Set Location Information
        await page.locator(Selectors.moduleDropdown).click();
        await page.getByRole('option', { name: 'Adds Module' }).click();
        
        await page.locator(Selectors.areaDropdown).click();
        await page.getByRole('option', { name: 'Adds Area' }).click();
        
        await page.locator(Selectors.subAreaDropdown).click();
        await page.getByRole('option', { name: 'Sunsarea' }).click();

        // Set Test Type
        await page.locator(Selectors.testTypeDropdown).first().click();
        await page.getByRole('option', { name: 'Hydrostatic Test' }).click();

        // Fill Work Instructions
        await page.getByRole('textbox', { name: 'Work Order' }).fill('Work Order --1');
        await page.getByRole('textbox', { name: 'Comments' }).fill('Comments sample');
        await page.getByRole('textbox', { name: 'Work Instructions' }).fill('Work ins.');

        // Add Specifications
        await page.getByText('Add Specifications').click();
        await expect(page.locator('#root')).toContainText('Specifications');
        await helper.fillTextField('Calc Profile', 'Calc prof.');
        await page.waitForTimeout(1000);

        // Fill Flange Specifications
        await fillFlangeSpecifications(page);
        await fillBoltSpecifications(page);
        await fillGasketSpecifications(page);
        await fillPipeSpecifications(page);

        // Submit form
        await page.getByRole('button', { name: 'Add Flange' }).click();
        await helper.waitForSuccessMessage('Flange added successfully.');

        console.log(`✓ Joint ID ${generatedJointID} added successfully`);
        await page.waitForTimeout(1000);
        break;

      } catch (error) {
        console.log(`✗ Attempt ${attempt + 1} failed. Retrying...`);
        if (attempt === MAX_RETRY_ATTEMPTS - 1) {
          throw error;
        }
      }
    }
  });

  test('Edit Flange with specification', async ({ page }) => {
    test.setTimeout(DEFAULT_TIMEOUT);

    // Open Edit dialog
    await helper.rightClickFirstRow();
    await page.locator('div').filter({ hasText: /^Edit$/ }).click();

    // Update Basic Information
    await helper.fillTextField('Joint ID', 'JD-001(Edited)');
    await helper.fillTextField('Customer ID', '002');
    
    // Update Priority
    await helper.selectDropdownOption(Selectors.priorityDropdown, 'Medium');

    // Update Descriptions
    await helper.fillTextField('Pipe Spec', 'Pipe specs(Edited)');
    await page.locator('textarea[name="description"]').fill('Desc.(Edited)');

    // Update Status
    await page.locator(Selectors.statusDropdown).first().click();
    await page.getByRole('option', { name: 'Semi-Manual' }).click();

    // Update Location Information
    await page.locator(Selectors.workpackDropdown).click();
    await page.getByRole('option', { name: 'Playwright Workpack' }).click();

    await page.locator(Selectors.moduleDropdown).click();
    await page.getByRole('option', { name: 'Adds Module' }).click();

    await page.locator(Selectors.areaDropdown).click();
    await page.getByRole('option', { name: 'Adds Area' }).click();

    await page.locator(Selectors.subAreaDropdown).click();
    await page.getByRole('option', { name: 'Sunsarea' }).click();

    // Update Test Type
    await page.locator('div:nth-child(15) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__indicators > .react-select__indicator').first().click();
    await page.getByRole('option', { name: 'Pneumatic Test' }).click();

    // Update Work Information
    await helper.fillTextField('Work Order', 'Work Order --1(Edited)');
    await helper.fillTextField('Comments', 'Comments sample(Edited');

    // Update Specifications
    await helper.fillTextField('Calc Profile', 'Calc prof.(Edited)');
    
    await page.locator('div:nth-child(3) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').first().click();
    await page.getByRole('option', { name: 'Class 300' }).click();

    await page.locator('div:nth-child(3) > .collapse > .section-content > div:nth-child(2) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__indicators > .react-select__indicator').click();
    await page.getByRole('option', { name: 'ASTM A194-2H' }).click();

    await page.getByPlaceholder('Initial Compression').fill('443');
    await page.locator('input[name="gasket_description"]').fill('dESC(edited)');
    await page.getByPlaceholder('Test Pressure').fill('710.00');

    // Verify and Save
    await expect(page.locator('form')).toContainText('Edit Flange');
    await page.getByRole('button', { name: 'Save Changes' }).click();
    await helper.waitForSuccessMessage('Flange edited successfully.');
  });

  test('Delete Flange with specification', async ({ page }) => {
    // Open Delete dialog
    await helper.rightClickFirstRow();
    await page.locator('div').filter({ hasText: /^Delete$/ }).click();

    // Verify confirmation dialog
    await expect(page.locator('h2.swal2-title')).toHaveText('Delete flange JD-001(Edited)?');
    await expect(page.locator('#swal2-html-container')).toContainText(
      'Once deleted, all information in the flanges will be removed. If you wish to recover, you can view it in the Recycle Bin'
    );

    // Confirm deletion
    await page.getByRole('button', { name: 'Delete' }).click();
    await expect(page.getByRole('alert').last()).toHaveText('Flange(s) deleted successfully.');
  });
});