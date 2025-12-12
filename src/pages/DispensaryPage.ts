import { Page, Locator } from '@playwright/test';
import testData from '../data/testData.json';

export default class DispensaryPage {
  readonly page: Page;
  public dispensary: {
    dispensaryLink: Locator;
    activateCounter: Locator;
    counterSelection: Locator;
    counterName: Locator;
    activatedCounterInfo: Locator;
    deactivateCounterButton: Locator;
    titleName: Locator;
    name: Locator;
    prescription: Locator;
    reports: Locator;
    fromDate: Locator;
    showReportButton: Locator;
    userCollectionReport: Locator;
    counterDropdown: Locator;
    counterNameFromTable: Locator;
    rightPointIcon: Locator;
    tooltipText: Locator;
  };

  constructor(page: Page) {
    this.page = page;
    this.dispensary = {
      dispensaryLink: page.locator('a[href="#/Dispensary"]').first(),
      activateCounter: page.locator('button:has-text("Activate Counter")'),
      counterSelection: page.locator('a').filter({ hasText: 'Main Dispensarydispensary' }),
      counterName: page.locator('.counter-name'),
      activatedCounterInfo: page.locator('.activated-counter-info'),
      deactivateCounterButton: page.locator('button:has-text("Deactivate")'),
      titleName: page.locator('.title-name'),
      name: page.locator('input[name="name"]'),
      prescription: page.locator('a[href*="Prescription"]'),
      reports: page.locator('a[href*="Reports"]'),
      fromDate: page.locator('input[name="fromDate"]'),
      showReportButton: page.locator('button:has-text("Show Report")'),
      userCollectionReport: page.locator('.user-collection-report'),
      counterDropdown: page.locator('select[name="counter"]'),
      counterNameFromTable: page.locator('td.counter-name'),
      rightPointIcon: page.locator('.fa.fa-sign-out'),
      tooltipText: page.getByRole('heading', { name: 'You are currently in Main' }),
    };
  }

  async verifyAndReturnDispensaryTooltipText(): Promise<string> {
    // Navigate to Dispensary and select Main Dispensary
    await this.dispensary.dispensaryLink.click({ force: true });
    await this.page.waitForLoadState('networkidle')
    await this.page.waitForTimeout(2000);
    await this.dispensary.counterSelection.click();
    await this.page.waitForTimeout(3000);

    // Hover over icon to show tooltip
    await this.dispensary.rightPointIcon.hover({ force: true });
    await this.page.waitForTimeout(2000);

    // Get tooltip text
    const tooltipText = await this.dispensary.tooltipText.textContent();
    return (tooltipText || '').trim();

  }

}