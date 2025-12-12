import { Page, Locator } from "@playwright/test";

export default class SubstorePage {
  readonly page: Page;
  private substoreLink: Locator;
  private wardSupply: Locator;
  private accounts: Locator;
  private pharmacy: Locator;
  private inventory: Locator;
  private inventoryRequisition: Locator;
  private consumption: Locator;
  private reports: Locator;
  private patientConsumption: Locator;
  private return: Locator;
  private stock: Locator;

  constructor(page: Page) {
    this.page = page;
    this.substoreLink = page.getByRole('link', { name: 'SubStore ' });
    this.wardSupply = page.locator('a').filter({ hasText: 'AccountsSubstore' });
    this.accounts = page.locator('a').filter({ hasText: 'AccountsSubstore' });
    this.pharmacy = page.getByRole('link', { name: 'Pharmacy', exact: true });
    this.inventory = page.getByRole('link', { name: 'Inventory', exact: true });
    this.inventoryRequisition = page.getByRole('link', { name: 'Inventory Requisition' });
    this.consumption = page.getByRole('link', { name: 'Consumption', exact: true });
    this.reports = page.getByRole('link', { name: 'Reports', exact: true });
    this.patientConsumption = page.getByRole('link', { name: 'Patient Consumption' });
    this.return = page.getByRole('link', { name: 'Return', exact: true });
    this.stock = page.getByRole('link', { name: 'Stock', exact: true });
  }

  // Getter methods to access private properties
  public getPharmacy() {
    return this.page.getByRole('link', { name: 'Pharmacy', exact: true });
  }

  public getInventory() {
    return this.page.getByRole('link', { name: 'Inventory', exact: true });
  }

  public getAccounts() {
  }

  /**
   * @Test6 Verify all sub-modules are displayed correctly after clicking on the "SubStore " Module.
   * 
   * @param {Record<string, string>} data - Not used in this method but typically used to pass additional parameters if n
   * @returns {Promise<void>} - Returns void; logs error if any step fails.
   * This method verifies the visibility and interaction with the sub-modules in the Ward Supply section.
   * It starts by waiting for a brief timeout (2 seconds) to ensure the page elements are fully loaded.
   * Then, it clicks on the 'Ward Supply' module to display its sub-modules.
   * Once the sub-modules are visible, it waits for the 'Accounts' sub-module to appear on the page, ensuring it
   * is ready for interaction. Finally, it clicks on the 'Accounts' sub-module to verify that it can be selected
   * and interacted with, ensuring the functionality of the Ward Supply section.
   */
  async verifySubModulesDisplay() {
    console.log('1. Navigate to SubStore module');
    await this.substoreLink.click({ force: true });
    await this.page.waitForTimeout(2000);

    console.log('2. Click on Accounts substore');
    await this.accounts.click();
    await this.page.waitForTimeout(2000);

    console.log('3. Verify Pharmacy sub-module');
    await this.pharmacy.waitFor({ state: 'visible' });
    console.log('✓ Pharmacy sub-module is visible');

    console.log('4. Verify Inventory sub-module');
    await this.inventory.waitFor({ state: 'visible' });
    console.log('✓ Inventory sub-module is visible');
  }

  async verifyNavigationToSubStoreModule() {
    await this.substoreLink.click({ force: true });
    await this.page.waitForTimeout(2000);
    await this.accounts.click();
    await this.page.waitForTimeout(2000);
    await this.inventory.click();
    await this.page.waitForTimeout(1000);
  }

  async verifyNavigationToInventoryRequisition() {
    await this.inventoryRequisition.click();
    await this.page.waitForTimeout(1000);
  }

  async verifyNavigationToConsumptions() {
    await this.consumption.click();
    await this.page.waitForTimeout(1000);
  }

  async verifyNavigationToReports() {
    await this.reports.click();
    await this.page.waitForTimeout(1000);
  }

  async verifyNavigationToPatientConsumptions() {
    await this.patientConsumption.click();
    await this.page.waitForTimeout(1000);
  }

  async verifyNavigationToReturn() {
    await this.return.click();
    await this.page.waitForTimeout(1000);
  }

  async verifyNavigationToStock() {
    await this.stock.click();
    await this.page.waitForTimeout(1000);
  }

  async captureScreenshotOfInventoryRequisitionSection(): Promise<Buffer> {
    await this.verifyNavigationToSubStoreModule();
    console.log('1. Navigate to Inventory Requisition section');
    await this.inventoryRequisition.click();
    await this.page.waitForTimeout(3000);

    console.log('2. Capture screenshot');
    const screenshot = await this.page.screenshot({
      path: 'screenshots/inventory-requisition-section-chromium-win32.png',
      fullPage: false
    });
    console.log('✓ Screenshot captured successfully');
    return screenshot;
  }
}