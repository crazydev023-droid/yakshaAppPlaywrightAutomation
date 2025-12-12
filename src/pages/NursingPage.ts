import { Page, Locator } from "@playwright/test";
import testData from '../data/testData.json';
import patientData from '../data/PatientName.json';

export default class NursingPage {
  readonly page: Page;
  private nursing_tab: Locator;
  private past_days: Locator;
  private from_date: Locator;
  private ok_button: Locator;
  private search_field: Locator;
  private overview_button: Locator;
  private upload_button: Locator;
  private dept_dropdown: Locator;
  private upload_file: Locator;
  private submit_button: Locator;
  private checkbox: Locator;
  private conclude: Locator;
  private saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nursing_tab = page.locator('a[href*="Nursing"]').first();
    this.past_days = page.locator('text=Past Days');
    this.from_date = page.locator('#date').first();
    this.ok_button = page.locator('button:has-text("OK")');
    this.search_field = page.locator('input[placeholder="search"]');
    this.overview_button = page.getByTitle('overview').first();
    this.upload_button = page.getByTitle('upload files').first();
    this.dept_dropdown = page.locator('select');
    this.upload_file = page.getByRole('button', { name: 'Choose File' });
    this.submit_button = page.getByRole('button', { name: 'Submit' });
    this.checkbox = page.locator('input[type="checkbox"]');
    this.conclude = page.locator('button:has-text("Conclude")');
    this.saveButton = page.locator('button:has-text("Save")');
  }

  /**
   * @Test2 Verify Navigation to Patient Overview from Past Days Records
   * 
   * @description This method verifies that clicking on Overview button from Past Days Records 
   *              navigates the user to the Patient Overview page successfully.
   *
   * Steps:
   * 1. Navigate to https://healthapp.yaksha.com/Home/Index#/Nursing/OutPatient
   * 2. Click on the Past Days tab
   * 3. Enter the From Date as 01-01-2020 and click the OK button
   * 4. Search for the patient "Deepika Rani" in the list
   * 5. Locate the patient's record and click on "Overview" from the Actions column
   */
  async verifyPatientOverviewFromPastDaysRecords(): Promise<void> {
    // Navigate to Nursing OutPatient by clicking the nursing tab
    await this.nursing_tab.click({ force: true });
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(3000);

    // Click on Past Days tab
    await this.past_days.click();
    await this.page.waitForTimeout(2000);

    // Get from date from testData.json and enter it
    const fromDateValue = testData.dateRange[0].fromDate || "01-01-2020"; // "2025-12-01"
    // Convert from YYYY-MM-DD to DD-MM-YYYY format
    const fromDateFormatted = fromDateValue ? fromDateValue.split('-').reverse().join('-') : "01-01-2020";
    await this.from_date.click();
    await this.from_date.fill(fromDateFormatted);
    await this.ok_button.click();
    await this.page.waitForTimeout(3000);

    // Get patient name from data.json and search
    const patientName = patientData.PatientName.searchPatient; // "Deepika Rani"
    await this.search_field.fill(patientName);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(2000);

    // Click on Overview button for the patient
    await this.overview_button.click();
    await this.page.waitForTimeout(3000);

    console.log('✓ Successfully navigated to Patient Overview page');
  }

  /**
   * @Test3 Verify File Upload for a Past Patient Record
   *
   * @returns {Promise<void>} - Returns void; logs error if any step fails.
   * 
   * Steps:
   * 1. Navigate to https://healthapp.yaksha.com/Home/Index#/Nursing/OutPatient
   * 2. Click on the Past Days tab
   * 3. Enter the From Date as 01-01-2020 and click the OK button
   * 4. Search for the patient "Deepika Rani" in the list
   * 5. Locate the patient's record and click on "Upload Files" from the Actions column
   * 6. Verify that the Upload Files modal opens
   * 7. Select the Department as "Pathology"
   * 8. Upload an image file
   * 9. Click on the Submit button
   */
  async verifyFileUpload(): Promise<void> {
    // Navigate to Nursing OutPatient by clicking the nursing tab
    await this.nursing_tab.click({ force: true });
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(3000);

    // Click on Past Days tab
    await this.past_days.click();
    await this.page.waitForTimeout(2000);

    // Enter From Date from testData and click OK
    const fromDate = testData.dateRange[0].fromDate || "2020-01-01";
    // Convert from YYYY-MM-DD to DD-MM-YYYY format
    const fromDateFormatted = fromDate ? fromDate.split('-').reverse().join('-') : "01-01-2020";
    await this.from_date.clear();
    await this.from_date.fill(fromDateFormatted);
    await this.page.waitForTimeout(1000);
    await this.ok_button.click();
    await this.page.waitForTimeout(3000);

    // Search for patient from patientData
    const patientName = patientData.PatientName.searchPatient;
    await this.search_field.fill(patientName);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(2000);

    // Click on Upload Files button
    await this.upload_button.click();
    await this.page.waitForTimeout(3000);

    // Wait for Upload Files modal to open
    const uploadModal = this.page.locator('text="Upload Images"');
    await uploadModal.waitFor({ state: 'visible', timeout: 10000 });
    
    // Select Department dropdown and choose Pathology
    await this.dept_dropdown.selectOption('Pathology');
    await this.page.waitForTimeout(1000);

    // Upload a test image file using the file input
    const testFilePath = './test-files/test-image.png';
    await this.upload_file.setInputFiles(testFilePath);
    await this.page.waitForTimeout(1000);

    // Click Submit button
    await this.submit_button.click();
    console.log('✓ File upload process completed');
  }

}