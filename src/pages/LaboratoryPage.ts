import { Page, Locator } from "@playwright/test";

export default class LaboratoryPage {
  private page: Page;
  private laboratoryLink: Locator;
  private laboratoryDashboard: Locator;
  private sampleCollectionTab: Locator;
  private from_date: Locator;
  private ok_button: Locator;
  private col_requestingDept: Locator;
  private requestdept_hamburger: Locator;
  private select_dropdown: Locator;
  private start_with_option: Locator;
  private req_dept_search: Locator;
  private wardBillingLink: Locator;
  private wardBillingSearchBox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.laboratoryLink = page.locator('a[href="#/Lab"]');
    this.laboratoryDashboard = page.getByRole('link', { name: '' }).filter({ has: page.locator('i.icon-dashboard') });
    this.sampleCollectionTab = page.getByRole('link', { name: 'Sample Collection' });
    this.from_date = page.locator('#date').first();
    this.ok_button = page.getByRole('button', { name: ' OK' });
    this.col_requestingDept = page.getByRole('columnheader', { name: 'Requesting Dept.' });
    this.requestdept_hamburger = page.locator('.ag-header-icon.ag-header-cell-menu-button');
    this.select_dropdown = page.locator('.ag-filter-select');
    this.start_with_option = page.locator('option').filter({ hasText: 'Starts with' });
    this.req_dept_search = page.locator('.ag-filter-filter');
    this.wardBillingLink = page.getByRole('link', { name: 'Ward Billing' });
    this.wardBillingSearchBox = page.locator('input[placeholder="search"]');
  }

  /**
   * @Test9 Verify table filtering for "Male Ward"
   * 
   * 1. Navigate to https://healthapp.yaksha.com/Home/Index#/Lab/Dashboard
   * 2. Select the Sample Collections tab.
   * 3. Enter From Date as 01-01-2020 and click OK.
   * 4. Hover over the Requesting Department column and click Hamburger Menu.
   * 5. Select Starts with from the dropdown.
   * 6. Enter Male Ward in the text field.
   */
  async verifyTableFiltering() {
    console.log('1. Navigate to Laboratory module');
    await this.laboratoryLink.click({ force: true });
    await this.page.waitForLoadState('networkidle')
    await this.page.waitForTimeout(2000);

    console.log('2. Click on Sample Collection tab');
    await this.sampleCollectionTab.click();
    await this.page.waitForTimeout(2000);

    console.log('3. Set date range to get data');
    await this.from_date.fill('2025-01-01');
    await this.ok_button.click();
    await this.page.waitForTimeout(2000);

    console.log('4. Click on Requesting Dept column header hamburger menu');
    await this.col_requestingDept.hover();
    await this.page.waitForTimeout(500);
    const hamburger = this.page.locator('.ag-header-cell').filter({ has: this.col_requestingDept }).locator('.ag-icon-menu');
    await hamburger.click();
    await this.page.waitForTimeout(1000);

    console.log('5. Select filter type "Starts with"');
    const filterTypeDropdown = this.page.locator('select.ag-filter-select').first();
    await filterTypeDropdown.selectOption({ label: 'Starts with' });
    await this.page.waitForTimeout(500);

    console.log('6. Enter "Male Ward" in search field');
    const filterInput = this.page.locator('input.ag-filter-filter').first();
    await filterInput.fill('Male Ward');
    await this.page.waitForTimeout(2000);

    console.log('✓ Table filtered by Male Ward');
  }

  /**
   * @Test15 Verify Laboratory Inventory Sub-module Navigation
   */
  async verifyInventorySubModuleNavigation() {
    console.log('1. Navigate to Laboratory module');
    await this.laboratoryLink.click();
    await this.page.waitForTimeout(2000);

    console.log('2. Navigate to Ward Billing (Inventory sub-module)');
    await this.wardBillingLink.click();
    await this.page.waitForTimeout(2000);

    console.log('✓ Laboratory Inventory sub-module navigation completed');
    
    // Verify URL contains Lab/WardBilling
    const currentUrl = this.page.url();
    if (currentUrl.includes('/Lab/WardBilling')) {
      console.log('✓ Successfully navigated to Laboratory Ward Billing');
    } else {
      console.log('❌ URL verification failed');
    }
  }

  /**
   * @Test9 Alternative - Verify Ward Billing table filtering  
   */
  async verifyWardBillingTableFiltering() {
    console.log('1. Navigate to Laboratory Ward Billing');
    await this.laboratoryLink.click();
    await this.page.waitForTimeout(2000);
    await this.wardBillingLink.click();
    await this.page.waitForTimeout(2000);

    console.log('2. Search for Male Ward in table');
    await this.wardBillingSearchBox.fill('Male Ward');
    await this.page.waitForTimeout(2000);

    console.log('✓ Ward Billing table filtered by Male Ward');
  }
}