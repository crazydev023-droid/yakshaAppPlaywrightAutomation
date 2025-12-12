import { Page, Locator, expect } from '@playwright/test';

export default class AccountingPage {
  readonly page: Page;
  public accounting: {
    accountingLink: Locator;
    settings: Locator;
    searchBar: Locator;
    activate: Locator;
    deactivate: Locator;
  };

  constructor(page: Page) {
    this.page = page;
    this.accounting = {
      accountingLink: page.locator('a[href="#/Accounting"]'),
      settings: page.locator('a[href="#/Accounting/Settings"]').last(),
      searchBar: page.locator('input[type="text"]').first(),
      activate: page.locator('a:has-text("Activate")').first(),
      deactivate: page.locator('a:has-text("Deactivate")').first(),
    };
  }

  /**
   * @Test4 Verifies the activation process of the ledger by navigating to the accounting
   * and activating it through a confirmation dialog.
   */
  async verifyActivationLedger() {
    console.log('1. Navigate to Accounting module');
    await this.accounting.accountingLink.waitFor({ state: 'visible' });
    await this.accounting.accountingLink.click();
    await this.page.waitForLoadState('networkidle');

    console.log('2. Click on Settings');
    await this.accounting.settings.waitFor();
    await this.accounting.settings.click();
    await this.page.waitForLoadState('networkidle');

    console.log('3. Wait for search bar and fill BANK A/C #');
    await this.accounting.searchBar.waitFor({ state: 'visible' });
    await this.accounting.searchBar.fill('BANK A/C #');
    await this.page.keyboard.press('Enter');
    
    console.log('4. Wait for Activate button and click');
    await this.accounting.activate.waitFor({ state: 'visible' });
    
    // Handle confirmation dialog
    this.page.on('dialog', async dialog => {
      console.log(`Confirmation dialog: ${dialog.message()}`);
      expect(dialog.message()).toContain('Are you Sure want to Activate BANK A/C # ?');
      await dialog.accept();
    });
    
    await this.accounting.activate.click();

    console.log('5. Verify success message');
    const successMessage = this.page.locator('text="BANK A/C # is now activated."');
    await expect(successMessage).toBeVisible({ timeout: 10000 });
    console.log('✓ BANK A/C # ledger activation completed successfully');
  }

  /**
   * @Test5 Verifies the deactivation process of a ledger entry
   * in the Accounting module settings.
   */
  async verifyDeactivationLedger() {
    console.log('1. Navigate to Accounting module');
    await this.accounting.accountingLink.waitFor({ state: 'visible' });
    await this.accounting.accountingLink.click();
    await this.page.waitForLoadState('networkidle');

    console.log('2. Click on Settings');
    await this.accounting.settings.waitFor();
    await this.accounting.settings.click();
    await this.page.waitForLoadState('networkidle');

    console.log('3. Wait for search bar and fill BANK A/C #');
    await this.accounting.searchBar.waitFor({ state: 'visible' });
    await this.accounting.searchBar.fill('BANK A/C #');
    await this.page.keyboard.press('Enter');
    
    console.log('4. Wait for Deactivate button and click');
    await this.accounting.deactivate.waitFor({ state: 'visible' });
    
    // Handle confirmation dialog
    this.page.on('dialog', async dialog => {
      console.log(`Confirmation dialog: ${dialog.message()}`);
      expect(dialog.message()).toContain('Are you Sure want to Deactivate BANK A/C # ?');
      await dialog.accept();
    });
    
    await this.accounting.deactivate.click();

    console.log('5. Verify success message');
    const successMessage = this.page.locator('text="BANK A/C # is now Deactivated."');
    await expect(successMessage).toBeVisible({ timeout: 10000 });
    console.log('✓ BANK A/C # ledger deactivation completed successfully');
  }
}