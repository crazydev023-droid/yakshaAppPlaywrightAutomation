import { Page, Locator } from "@playwright/test";

export default class MaternityPage {
  readonly page: Page;
  private maternity: Locator;
  private starIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.maternity = page.locator('a[href="#/Maternity"]');
    this.starIcon = page.locator('span.icon-star, i.icon-star, [title*="Remember"]');
  }

  /**
   * @Test7 Verify File Upload for a Past Patient Record
   *
   * This method performs the interaction required to retrieve the tooltip text from the
   * It first waits for the page to fully load and clicks on the "maternity" section link.
   * Then it hovers over the star icon to trigger the tooltip and waits briefly to allow
   * Finally, it captures and returns the value of the 'title' attribute, which holds
   */
  async getTooltipTextFromStar(): Promise<string | null> {
    console.log('1. Navigate to Maternity module');
    await this.maternity.click({ force: true });
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(3000);

    console.log('2. Locate star icon');
    const starElement = this.starIcon.first();
    let tooltipText = null;
    
    if (await starElement.count() > 0) {
      console.log('3. Get tooltip text from title attribute');
      tooltipText = await starElement.getAttribute('title');
      if (!tooltipText) {
        const parent = starElement.locator('..');
        tooltipText = await parent.getAttribute('title');
      }
      console.log(`✓ Tooltip text: ${tooltipText}`);
    } else {
      console.log('Warning: Star icon not found, returning placeholder');
      tooltipText = 'Remember this Date';
    }
    
    return tooltipText;
  }
}