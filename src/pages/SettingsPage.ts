import { Page, Locator, expect } from "@playwright/test";
import testData from '../data/testData.json';

export default class SettingsPage {
  readonly page: Page;
  private settingsLink: Locator;
  private more: Locator;
  private priceCategory: Locator;
  private billingManageLink: Locator;
  private schemesLink: Locator;
  public disable: Locator;
  public activate: Locator;
  private successMessage: Locator;
  private deactivatedMessage: Locator;
  private activatedMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.settingsLink = page.getByRole('link', { name: 'Settings ' });
    this.more = page.getByText('More...');
    this.billingManageLink = page.getByRole('link', { name: 'Billing' });
    this.schemesLink = page.getByRole('link', { name: 'Schemes' });
    this.disable = page.getByText('Disable');
    this.activate = page.getByText('Activate').first();
    this.priceCategory = page.getByRole('link', { name: 'PriceCategory' });
    this.successMessage = page.locator('.alert-success, .toast-success, .success-message');
    this.deactivatedMessage = page.getByText('Deactivated.');
    this.activatedMessage = page.getByText('Activated.');
  }

  /**
   * @Test12 This method automates the process of disable price category in Settings section
   * 
   * @description This function performs the following actions:
   * 1. Navigate to "Settings" module.
   * 2. Click on more... and select "Price Category" tab.
   * 3. Click on "Disable" button to disable any Code in the table.
   * 4. Verify a success message appears with the message "Deactivated.".
   */
  async verifyDisablePriceCategory() {
    console.log('1. Navigate to Settings module');
    await this.settingsLink.click({ force: true });
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(1000);

    console.log('2. Click on more... and select Price Category tab');
    await this.more.click();
    await this.page.waitForTimeout(1000);
    
    await this.priceCategory.click();
    await this.page.waitForTimeout(2000);

    console.log('3. Click Disable button to disable any Code in the table');
    if (await this.disable.isVisible()) {
      await this.disable.click();
      await this.page.waitForTimeout(2000);
      console.log('✓ Price category code deactivated');
      
      await expect(this.deactivatedMessage).toBeVisible();
      console.log('✓ Success message "Deactivated." appeared');
    } else {
      console.log('⚠ No active price category codes to deactivate');
    }
  }

  /**
   * @Test12 Verify enabling the Price Category option.
   * 
   * @returns {Promise<void>} - Returns void; waits for page load after interaction.
   * 
   * Steps:
   * 1. Navigate to Settings > Price Category
   * 2. Click on the "Activate" button to enable a deactivated code.
   * 3. Wait for the page to complete loading.
   * 4. Verify success message "Activated" appears.
   */
  async verifyEnablePriceCategory() {
    console.log('3. Click Activate button to enable a deactivated code');
    if (await this.activate.isVisible()) {
      await this.activate.click();
      await this.page.waitForTimeout(2000);
      console.log('✓ Price category code activated');
      
      await expect(this.activatedMessage).toBeVisible();
      console.log('✓ Success message "Activated." appeared');
    } else {
      console.log('⚠ No inactive price category codes to activate');
    }
  }
}