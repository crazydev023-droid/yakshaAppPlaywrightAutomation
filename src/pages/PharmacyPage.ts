import { Page, Locator } from "@playwright/test";

export default class PharmacyPage {
  readonly page: Page;
  private pharmacy: Locator;
  private order: Locator;
  private export: Locator;
  downloadPath: string | undefined;

  constructor(page: Page) {
    this.page = page;
    this.pharmacy = page.locator('a[href="#/Pharmacy"]');
    this.order = page.getByRole('link', { name: 'Order' });
    this.export = page.getByRole('button', { name: ' Export' });
  }

  /**
   * This method verifies the functionality of exporting the order section data. It first waits for a brief timeout
   * to ensure that the page elements are fully loaded. Then, it navigates through the pharmacy section and listens for
   * the order option once it's visible. After that, the method waits for the file download to begin by listening for
   * the 'download' event. Once the export button is clicked, it waits for the download to complete and saves the
   * file to the specified download directory. The file path of the downloaded file is stored in the 'downloadPath'
   * variable for further use or validation. This method helps in validating that the export functionality works as
   * expected and the file is successfully downloaded.
   */

  /**
   * @Test10 Verify to export the order section data
   * 
   * 1. Navigate to https://healthapp.yaksha.com/Home/Index#/Pharmacy/Dashboard
   * 2. Click on order section
   * 3. Click on "Export" button
   */
  async verifyExportOrderSectionData() {
    console.log('1. Navigate to Pharmacy module');
    await this.pharmacy.click({ force: true });
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);

    console.log('2. Click on Order tab');
    await this.order.click();
    await this.page.waitForTimeout(2000);

    console.log('3. Setup download listener');
    const downloadPromise = this.page.waitForEvent('download');

    console.log('4. Click on Export button');
    await this.export.click();

    console.log('5. Wait for download to complete');
    const download = await downloadPromise;
    this.downloadPath = await download.path();
    console.log(`✓ File downloaded to: ${this.downloadPath}`);

    // Optionally save to downloads folder
    await download.saveAs(`downloads/${download.suggestedFilename()}`);
    console.log(`✓ File saved to downloads folder`);
  }
}
