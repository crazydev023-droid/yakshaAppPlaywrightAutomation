import { Page, Locator } from "@playwright/test";

export default class ProcurementPage {
  readonly page: Page;
  private procurement: Locator;
  private quotations: Locator;
  private requestForQuotation: Locator;
  private subject: Locator;
  private description: Locator;
  private selectVendor: Locator;
  private dropdownOption: Locator;
  private itemName: Locator;
  private itemValue: Locator;
  private dropdownArrowButton: Locator;
  private quantity: Locator;
  private requestButton: Locator;
  private quotationGeneratedPopup: Locator;
  quotationMessageText: string | null = null;

  constructor(page: Page) {
    this.page = page;
    this.procurement = page.getByRole('link', { name: 'Procurement ' });
    this.quotations = page.getByRole('link', { name: 'Quotation' });
    this.requestForQuotation = page.getByRole('button', { name: 'Request For Quotation' });
    this.subject = page.getByRole('textbox', { name: 'Subject' });
    this.description = page.getByRole('textbox', { name: 'Description' });
    this.selectVendor = page.getByText('---Select Vendor---');
    this.dropdownOption = page.getByText('Ashar & Company');
    this.itemName = page.getByRole('textbox', { name: 'Item Name' });
    this.itemValue = page.locator('.ng-value');
    this.dropdownArrowButton = page.locator('.ng-arrow-wrapper');
    this.quantity = page.locator('input[type="number"]');
    this.requestButton = page.getByRole('button', { name: 'Request' });
    this.quotationGeneratedPopup = page.locator('.alert-text, p.main-message, div[role="alert"]');
  }

  /**
   * @Test8 Verify Request for Quotation Generation
   *
   * This method verifies the process of generating a Request for Quotation (RFQ) in the Procurement
   * section. It starts by navigating to the Procurement section and selecting the Quotation option, followed by the
   * "Request for Quotation". The method then fills in the subject and description fields, and
   * ensures the dropdown is visible and clicked. Next, it waits for the item details (name and quantity). After that, it clicks the
   * generate request. The method waits for the "Request for Quotation is Generated and Saved"
   * retrieves its text content. The text content of the popup is then stored in the quotationMessageText
   * variable for later validation or assertion. The method includes necessary waits to ensure that elements are
   * before interaction, helping ensure that the process completes smoothly.
   */
  async verifyRequestForQuotationGeneration() {
    console.log('1. Navigate to Procurement module');
    await this.procurement.click({ force: true });
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);

    console.log('2. Click on Quotation tab');
    await this.quotations.click();
    await this.page.waitForTimeout(2000);

    console.log('3. Click on Request For Quotation button');
    await this.requestForQuotation.click();
    await this.page.waitForTimeout(2000);

    console.log('4. Fill Subject field');
    await this.subject.fill('Test Request for Quotation');

    console.log('5. Fill Description field');
    await this.description.fill('Test description for quotation request');

    console.log('6. Select Vendor from dropdown');
    await this.selectVendor.click();
    await this.page.waitForTimeout(1000);
    await this.dropdownOption.click();
    await this.page.waitForTimeout(1000);

    console.log('7. Fill Item Name');
    await this.itemName.fill('Soap');
    await this.page.waitForTimeout(1000);
    await this.page.getByText('Soap', { exact: true }).click();

    console.log('8. Fill Quantity');
    await this.quantity.fill('2');

    console.log('9. Click Request button to generate quotation');
    await this.requestButton.click();

    this.quotationMessageText = await this.page.locator('p.main-message').textContent();
  }
}