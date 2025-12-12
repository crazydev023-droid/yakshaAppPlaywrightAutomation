import { Page, Locator, expect } from '@playwright/test';
import testData from '../data/testData.json';

export class OperationTheaterPage {
  readonly page: Page;
  readonly newOTBookingButton: Locator;
  readonly remarksTextArea: Locator;
  readonly remarksPlaceholder: Locator;
  readonly patientNameField: Locator;
  readonly procedureField: Locator;
  readonly bookingDateField: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newOTBookingButton = page.locator('button:has-text("New OT Booking")').or(page.locator('button:has-text("New Booking")')).or(page.locator('.new-booking-btn'));
    this.remarksTextArea = page.locator('#remarks').or(page.locator('textarea[name="remarks"]')).or(page.locator('textarea[placeholder*="remarks"]')).or(page.locator('textarea[placeholder*="Remarks"]'));
    this.remarksPlaceholder = page.locator('#remarks[placeholder]').or(page.locator('textarea[placeholder]'));
    this.patientNameField = page.locator('#patientName').or(page.locator('input[name="patientName"]')).or(page.locator('input[placeholder*="Patient Name"]'));
    this.procedureField = page.locator('#procedure').or(page.locator('input[name="procedure"]')).or(page.locator('select[name="procedure"]'));
    this.bookingDateField = page.locator('#bookingDate').or(page.locator('input[name="bookingDate"]')).or(page.locator('input[type="date"]'));
    this.saveButton = page.locator('button:has-text("Save")').or(page.locator('input[type="submit"]')).or(page.locator('button[type="submit"]'));
  }

  async navigateToOperationTheaterPage(): Promise<void> {
    await this.page.goto('https://healthapp.yaksha.com/#/OperationTheatre/Booking', { timeout: 30000 });
    await this.page.waitForLoadState('networkidle');
  }

  async verifyRemarksPlaceholder(): Promise<string | null> {
    await this.navigateToOperationTheaterPage();
    
    // Click new OT booking button
    await this.newOTBookingButton.click();
    
    // Check if remarks text area is enabled
    const isEnabled = await this.remarksTextArea.isEnabled({ timeout: 10000 });
    if (!isEnabled) {
      return null;
    }
    
    // Get placeholder text
    const placeholderText = await this.remarksTextArea.getAttribute('placeholder');
    console.log(`Remarks placeholder: ${placeholderText}`);
    return placeholderText;
  }

  async clickNewOTBooking(): Promise<void> {
    await this.newOTBookingButton.click();
  }

  async verifyRemarksTextAreaEnabled(): Promise<boolean> {
    const isEnabled = await this.remarksTextArea.isEnabled({ timeout: 10000 });
    return isEnabled;
  }

  async verifyPlaceholderName(): Promise<string | null> {
    const placeholderText = await this.remarksTextArea.getAttribute('placeholder');
    return placeholderText;
  }

  async fillOTBookingForm(patientName: string, procedure: string, date: string, remarks: string): Promise<void> {
    await this.patientNameField.fill(patientName);
    await this.procedureField.fill(procedure);
    await this.bookingDateField.fill(date);
    await this.remarksTextArea.fill(remarks);
  }

  async saveOTBooking(): Promise<void> {
    await this.saveButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}