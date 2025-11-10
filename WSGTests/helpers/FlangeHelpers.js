export async function fillFlangeSpecifications(page) {
  await page.locator('.section-content > div > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').first().click();
  await page.getByRole('option', { name: 'Welded' }).click();

  await page.locator('div:nth-child(2) > div > .mb-3 > .react-select-floating > .react-select__control').first().click();
  await page.getByRole('option', { name: 'Standard RTJ' }).click();

  await page.locator('div:nth-child(2) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container').first().click();
  await page.getByRole('option', { name: 'ASTM A105 Carbon Steel' }).click();

  await page.locator('div:nth-child(3) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').first().click();
  await page.getByRole('option', { name: 'Class 150' }).click();

  await page.locator('div:nth-child(3) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').click();
  await page.getByRole('option', { name: '/2 inch (DN15)' }).click();
}

export async function fillBoltSpecifications(page) {
  await page.locator('div:nth-child(3) > .collapse > .section-content > div > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').first().click();
  await page.getByRole('option', { name: 'Yes' }).click();

  await page.getByPlaceholder('Quantity').fill('01');

  await page.locator('div:nth-child(3) > .collapse > .section-content > div:nth-child(2) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').first().click();
  await page.getByRole('option', { name: 'ASTM A320-LZ' }).click();

  await page.locator('div:nth-child(3) > .collapse > .section-content > div:nth-child(2) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').click();
  await page.getByRole('option', { name: 'ASTM A123' }).click();

  await page.getByPlaceholder('Size').fill('20');
  await page.getByPlaceholder('A/F').fill('2');

  await page.locator('.section-content > div:nth-child(4) > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').first().click();
  await page.getByRole('option', { name: 'Zinc Coating' }).click();

  await page.getByRole('textbox', { name: 'Nut Thickness' }).fill('29');
}

export async function fillGasketSpecifications(page) {
  await page.locator('div:nth-child(4) > .collapse > .section-content > div > div > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').first().click();
  await page.getByRole('option', { name: 'Ring Type Joint' }).click();

  await page.locator('div:nth-child(4) > .collapse > .section-content > div > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').click();
  await page.getByRole('option', { name: 'Stainless Steel' }).click();

  await page.getByPlaceholder('Initial Compression').fill('445');
  await page.locator('input[name="gasket_description"]').fill('dESC');
  await page.getByPlaceholder('Work Pressure').fill('009');
}

export async function fillPipeSpecifications(page) {
  await page.locator('div:nth-child(5) > .collapse > .section-content > div > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').first().click();
  await page.getByRole('option', { name: 'Inner Diameter' }).click();

  await page.getByPlaceholder('Test Pressure').fill('07');
  await page.getByPlaceholder('Inner Diameter').fill('04');
  await page.getByPlaceholder('Operating Temp.').fill('23');
  await page.getByPlaceholder('Outer Diameter').fill('0045');
  await page.getByPlaceholder('Schedule').fill('309');

  await page.locator('.section-content > div:nth-child(4) > div:nth-child(2) > .mb-3 > .react-select-floating > .react-select__control > .react-select__value-container > .react-select__input-container').click();
  await page.getByRole('option', { name: '54' }).click();

  await page.waitForTimeout(1000);
}
