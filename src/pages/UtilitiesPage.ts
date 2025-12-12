import { Page, Locator } from "@playwright/test";

export default class UtilitiesPage {
  readonly page: Page;
  public utilities: {
    utilitiesLink: Locator;
    schemeRefund: Locator;
    counter: Locator;
    newSchemeRefundEntry: Locator;
    save: Locator;
    warningPopup: Locator;
  };

  constructor(page: Page) {
    this.page = page;
    this.utilities = {
      utilitiesLink: page.locator('a[href="#/Utilities"]'),
      schemeRefund: page.getByRole('link', { name: 'Scheme Refund' }),
      counter: page.locator('div').filter({ hasText: /^New-1 Click to Activate$/ }).nth(2),
      newSchemeRefundEntry: page.getByText('New Scheme Refund Entry'),
      save: page.getByRole('button', { name: ' Save' }),
      warningPopup: page.locator('.danphe-msgbox.msgbox-warning').first(),
    };
  }

  /**
   * This method verifies that the appropriate warning popup is displayed
   * when attempting to add a "Scheme Refund Entry" without filling in
   * the mandatory fields. It navigates to the Utilities module, selects
   * the "Scheme Refund" section, clicks on a counter item, and proceeds
   * to the "New Scheme Refund Entry" form. Without entering any data,
   * it clicks the save button to trigger and validate the warning popup.
   */

  /**
   * @Test11 Verify Warning Popup for Mandatory Fields in Scheme Refund
   * 
   * 1. Navigate to Utilities module and select "Scheme Refund" tab.
   * 2. If required, please select any counter value and then select "Scheme Refund" tab.
   * 3. Click on "New scheme Refund Entry" button.
   * 4. Now click on save without entering value in any field.
   */
  async verifyWarningPopupForMandatoryFields() {
    console.log('1. Navigate to Utilities module');
    await this.utilities.utilitiesLink.click({ force: true });
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);

    console.log('2. Click on Scheme Refund');
    await this.utilities.schemeRefund.click();
    await this.page.waitForTimeout(2000);

    console.log('3. Select counter (New-1)');
    await this.utilities.counter.click();
    await this.page.waitForTimeout(2000);

    console.log('4. Click on New Scheme Refund Entry');
    await this.utilities.newSchemeRefundEntry.click();
    await this.page.waitForTimeout(2000);

    console.log('5. Click Save button without filling mandatory fields');
    await this.utilities.save.click();
    
    console.log('6. Verify warning popup appears');
    // Popup appears briefly at bottom right - use stored locator
    await this.page.waitForTimeout(200);
    
    // Wait for warning popup to appear using stored locator
    await this.utilities.warningPopup.waitFor({ state: 'visible', timeout: 5000 });
    
    const messageText = await this.utilities.warningPopup.textContent();
    console.log(`✓ Warning popup displayed: ${messageText}`);
  }
}