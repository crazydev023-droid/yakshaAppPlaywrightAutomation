import { Page, Locator } from "@playwright/test";
import patientData from '../data/PatientName.json'
export default class ADTPage {
  readonly page: Page;
  public ADT: {
    ADTLink: Locator;
    searchBar: Locator;
    patientName: Locator;
    hospitalSearchBar: Locator;
    patientCode: Locator;
    admittedPatient: Locator;
    searchbar: Locator;
    ellipsis: Locator;
    change_doctor: Locator;
    update_button: Locator;
    select_doctor_error: Locator;
    first_counter: Locator;
    admit: Locator;
    counter:Locator;
  };

  constructor(page: Page) {
    this.page = page;
    this.ADT = {
      ADTLink: page.getByRole('link', { name: 'ADT ' }),
      searchBar: page.getByRole('textbox', { name: 'search' }),
      hospitalSearchBar: page.locator(''),
      patientName: page.locator(''),
      patientCode: page.locator(''),
      admittedPatient: page.getByRole('link', { name: 'Admitted Patients' }),
      searchbar: page.locator(''),
      ellipsis: page.locator('.'),
      change_doctor: page.getByText('Change Doctor').first(),
      update_button: page.getByRole('button', { name: 'Update' }),
      select_doctor_error: page.locator(''),
      first_counter: page.locator(''),
      admit: page.getByText('Admit'),
      counter: page.locator('.counter').first(),

    };
  }

  /**
   * @Test15 Verify to navigate to each sub section which are present in the "Inventory" sub-module
   *
   * Steps per TEST_CASE_REQUIREMENTS.md:
   * 1. Navigate to ADT module
   * 2. Click on "Admitted Patients"
   * 3. Search for any patient name which data to be read from PatientName.json file
   * 4. Click on "..." button from table and select "Change Doctor"
   * 5. Change doctor modal will open and then click on update button without filling any value
   *
   * Expected Result:
   * - Verify a field level error message appears "Select doctor from the list."
   */
  async verifyInventorySubModuleNavigation() {
    console.log('1. Navigate to ADT module');
    await this.ADT.ADTLink.click({ force: true });
    await this.page.waitForLoadState('networkidle');
    await this.ADT.counter.click();
    
    console.log('2. Click on "Admitted Patients"');
    await this.ADT.admittedPatient.click();
    await this.page.waitForTimeout(2000);
    
    console.log('3. Search for patient name from PatientName.json');
    const patientName = patientData.PatientName.searchPatient; // "Deepika Rani"
    
    await this.ADT.searchBar.fill(patientName);
    await this.page.waitForTimeout(2000);
    
    const moreOptionsButton = this.page.locator('button[data-toggle="dropdown"]').first();
    await moreOptionsButton.click();
    await this.page.waitForTimeout(1000);
    
    await this.ADT.change_doctor.click();
    await this.page.waitForTimeout(2000);
    
    console.log('5. Change doctor modal opens - click update button without filling any value');
    await this.ADT.update_button.click();
    await this.page.waitForTimeout(1000);
    
    console.log('✓ Clicked update button without selecting doctor - should show error');
  }

  /**
   * Verify that the doctor selection error message is visible
   * @returns Promise<boolean> - Returns true if error message "Select doctor from the list." is visible
   */
  async verifyDoctorErrorIsVisible(): Promise<boolean> {
    const errorMessage = this.page.locator('text="Select doctor from the list."');
    return await errorMessage.isVisible();
  }
}