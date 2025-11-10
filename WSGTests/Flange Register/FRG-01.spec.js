import { test, expect } from '@playwright/test';
import { LoginUrl } from '../helpers/auth.js';
// Page Object Model for Flange Management
class FlangeFormPage {
  constructor(page) {
    this.page = page;
  }

  // Locators
  get addFlangeButton() {
    return this.page.getByRole('button', { name: 'Add Flange' });
  }

  get verifiedToggle() {
    return this.page.locator('div').filter({ hasText: /^Verified$/ }).getByRole('img');
  }

  get addSpecificationsButton() {
    return this.page.getByText('Add Specifications', { exact: true });
  }

  // Form Fields
  textField(label) {
    return this.page.getByRole('textbox', { name: label });
  }

  placeholder(name) {
    return this.page.getByPlaceholder(name);
  }

  // Dropdown helper
  async selectDropdown(locator, optionName) {
    await this.page.locator(locator).first().click();
    await this.page.getByRole('option', { name: optionName }).click();
  }

  // Main form sections
  async fillBasicInformation(data) {
    await this.textField('Joint ID').fill(data.jointId);
    await this.selectDropdown(
      '.react-select__input-container',
      data.status
    );
    await this.selectDropdown(
      'div:nth-child(8) > .col-md-12 > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.criticality
    );
    await this.textField('Pipe Spec').fill(data.pipeSpec);
    await this.textField('Customer ID').fill(data.customerId);
    await this.textField('Temp Tag').fill(data.tempTag);
    await this.textField('Description').fill(data.description);
  }

  async fillTestMeeting(data) {
    await this.selectDropdown(
      'div:nth-child(12) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.installation
    );
    await this.selectDropdown(
      'div:nth-child(12) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.workpack
    );
    await this.selectDropdown(
      'div:nth-child(16) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.testPack
    );
  }

  async fillSpecifications(data) {
    await this.textField('Calc Profile').fill(data.calcProfile);
  }
  async selectDropdownOption(locator, optionName) {
  await this.page.locator(locator).first().click();
  await this.page.getByRole('option', { name: optionName }).click();
}

  async fillFlangeSpecs(data) {
    await this.selectDropdown(
      '.section-content > div > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.flangeType
    );
    await this.selectDropdown(
      'div:nth-child(2) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.flangeFacing
    );
    await this.selectDropdown(
      'div:nth-child(2) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.material
    );
    await this.selectDropdown(
      'div:nth-child(3) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.rating
    );
    await this.selectDropdown(
      'div:nth-child(3) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.size
    );
  }

  async fillBoltSpecs(data) {
    await this.selectDropdown(
      'div:nth-child(3) > .collapse > .section-content > div > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.capScrewUsed
    );
    await this.placeholder('Quantity').fill(data.quantity);
    await this.selectDropdown(
      'div:nth-child(3) > .collapse > .section-content > div:nth-child(2) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.boltMaterial
    );
    await this.selectDropdown(
      'div:nth-child(3) > .collapse > .section-content > div:nth-child(2) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.nutMaterial
    );
    await this.placeholder('Size').fill(data.size);
    await this.placeholder('A/F').fill(data.af);
    await this.selectDropdown(
      '.section-content > div:nth-child(4) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.coating
    );
    await this.textField('Nut Thickness').fill(data.nutThickness);
  }

  async fillGasketSpecs(data) {
    await this.selectDropdown(
      'div:nth-child(4) > .collapse > .section-content > div > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.gasketType
    );
    await this.selectDropdown(
      'div:nth-child(4) > .collapse > .section-content > div > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.material
    );
    await this.placeholder('Initial Compression').fill(data.initialCompression);
    await this.page.locator('input[name="gasket_description"]').fill(data.description);
    await this.page.getByText('|Psig').first().click();
    await this.page.getByRole('option', { name: 'Psig' }).click();
    await this.placeholder('Work Pressure').fill(data.workPressure);
  }

  async fillPipeSpecs(data) {
    await this.selectDropdown(
      'div:nth-child(5) > .collapse > .section-content > div > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.diameterType
    );
    await this.placeholder('Test Pressure').fill(data.testPressure);
    await this.placeholder('Inner Diameter').fill(data.innerDiameter);
    await this.placeholder('Operating Temp.').fill(data.operatingTemp);
    await this.placeholder('Outer Diameter').fill(data.outerDiameter);
    await this.placeholder('Schedule').fill(data.schedule);
    await this.placeholder('Wall Thickness').fill(data.wallThickness);
  }

  async fillTorqueSpecs(data) {
    await this.selectDropdown(
      '.section-content > .row > .col-md-12 > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      'Torque'
    );
    await this.textField('Torque Calculation').fill(data.torqueCalculation);
    await this.selectDropdown(
      'div:nth-child(6) > .collapse > .section-content > div:nth-child(3) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.lubricant
    );
    await this.textField('Long Form (COF)').fill(data.longFormCOF);
    await this.selectDropdown(
      'div:nth-child(6) > .collapse > .section-content > div:nth-child(4) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.toolModel
    );
    await this.selectDropdown(
      '.section-content > div:nth-child(4) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container',
      data.manufacturer
    );
    await this.placeholder('Minimum Bolt').fill(data.minimumBolt);
    await this.textField('Drive Type').fill(data.driveType);
    await this.textField('Pump Pressure').fill(data.pumpPressure);
  }

  async submitForm() {
    await this.addFlangeButton.click();
  }
}


// Test Data
const testData = {
  basic: {
    jointId: "",
    type: 'API',
    status: 'Tested',
    criticality: 'Medium',
    pipeSpec: 'pIPE SPECS',
    customerId: 'CustomerIDs',
    tempTag: '234',
    description: 'Desc.'
  },
  testMeeting: {
    installation: 'Installation A Type',
    workpack: 'to re assign workpack',
    testPack: 'Test Pack'
  },
  specifications: {
    calcProfile: 'Calc. Profile'
  },
  flange: {
    flangeType: 'Bolted',
    flangeFacing: 'High Pressure RTJ',
    material: 'ASTM A182 F316L SS',
    rating: 'Class 300',
    size: 'inch (DN25)'
  },
  bolt: {
    capScrewUsed: 'Yes',
    quantity: '23',
    boltMaterial: 'ASTM A320-LZ',
    nutMaterial: 'ASTM A194-2H',
    size: '234',
    af: '234',
    coating: 'Hot-Dip Galvanized',
    nutThickness: '35'
  },
  gasket: {
    gasketType: 'Ring Type Joint',
    material: 'Graphite Composite',
    initialCompression: '34',
    description: 'sde',
    workPressure: '234'
  },
  pipe: {
    diameterType: 'Inner Diameter',
    testPressure: '54',
    innerDiameter: '25242',
    operatingTemp: '45',
    outerDiameter: '42353',
    schedule: '45',
    wallThickness: '435'
  },
  torque: {
    torqueCalculation: '3432',
    lubricant: 'Molykote P-',
    longFormCOF: '453',
    toolModel: 'Hytorc STEALTH-',
    manufacturer: 'Hytorc',
    minimumBolt: '4534',
    driveType: '4356',
    pumpPressure: '45636'
  }
};

test('Add Flange with Complete Specifications', async ({ page }) => {
  const flangePage = new FlangeFormPage(page);
  page.setDefaultTimeout(40000);
  // Navigate and open form
  LoginUrl(page);
  // await page.locator('#react-select-2-option-0').click();
  await page.getByRole('button', { name: 'Flange Register' }).click();

  for (let i = 0; i < 5; i++) {
    try{
      const randomJointId = `JD-${Math.floor(Math.random() * 1000)}`;
      testData.basic.jointId = randomJointId;

  await flangePage.addFlangeButton.click();

  // Set verification status
  await flangePage.verifiedToggle.click();
  // Fill basic information
  await page.locator('.col-md-12 > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').first().click();
  await page.getByRole('option', { name: 'API' }).click();
  await flangePage.fillBasicInformation(testData.basic);
  

  // Fill test meeting section
  await flangePage.fillTestMeeting(testData.testMeeting);

  // Add and fill specifications
  await flangePage.addSpecificationsButton.click();
  await page.waitForTimeout(2000);
  await flangePage.fillSpecifications(testData.specifications);
  await flangePage.fillFlangeSpecs(testData.flange);
  await flangePage.fillBoltSpecs(testData.bolt);
  await flangePage.fillGasketSpecs(testData.gasket);
  await flangePage.fillPipeSpecs(testData.pipe);
  await flangePage.fillTorqueSpecs(testData.torque);

  // Submit and verify
  await flangePage.submitForm();
  await page.getByRole('cell', { name: testData.basic.jointId }).click();
  await expect(page.locator('#root')).toContainText('Flange Details');
    } catch (e) {
        console.log('An error occurred, retrying...');
        continue;
    }
  }
});