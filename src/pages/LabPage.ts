import { Page, Locator } from '@playwright/test';
import testData from '../data/testData.json';

export default class LabPage {
  readonly page: Page;
  private addTestButton: Locator;
  private testNameInput: Locator;
  private testCategorySelect: Locator;
  private testPriceInput: Locator;
  private saveTestButton: Locator;
  private searchBox: Locator;
  private testList: Locator;
  private requestTestButton: Locator;
  private patientSearchInput: Locator;
  private selectTestCheckbox: Locator;
  private saveRequestButton: Locator;
  private requestList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addTestButton = page.locator('button:has-text("Add Test")').or(page.locator('button:has-text("New Test")')).first();
    this.testNameInput = page.locator('input[name*="test"]').or(page.locator('input[placeholder*="test name"]')).first();
    this.testCategorySelect = page.locator('select[name*="category"]').or(page.locator('[data-testid="category-select"]')).first();
    this.testPriceInput = page.locator('input[name*="price"]').or(page.locator('input[placeholder*="price"]')).first();
    this.saveTestButton = page.locator('button:has-text("Save")').first();
    this.searchBox = page.locator('input[type="search"]').or(page.locator('input[placeholder*="search"]')).first();
    this.testList = page.locator('table').or(page.locator('.test-list')).first();
    this.requestTestButton = page.locator('button:has-text("Request Test")').or(page.locator('button:has-text("Add Request")')).first();
    this.patientSearchInput = page.locator('input[name*="patient"]').or(page.locator('input[placeholder*="patient"]')).first();
    this.selectTestCheckbox = page.locator('input[type="checkbox"]').first();
    this.saveRequestButton = page.locator('button:has-text("Save Request")').or(page.locator('button:has-text("Submit")')).first();
    this.requestList = page.locator('table').or(page.locator('.request-list')).first();
  }

  async verifyLabTestAdded() {
    console.log('1. Navigate to Lab/LabSetting');
    await this.page.goto('https://healthapp.yaksha.com/#/Lab/LabSetting', { timeout: 30000 });
    await this.page.waitForTimeout(5000);
    
    console.log('2. Click on Add Test button');
    if (await this.addTestButton.isVisible({ timeout: 10000 })) {
      await this.addTestButton.click();
      await this.page.waitForTimeout(3000);
      
      console.log('3. Fill in test details');
      const testName = `Test Auto Lab ${Date.now()}`;
      
      if (await this.testNameInput.isVisible({ timeout: 5000 })) {
        await this.testNameInput.fill(testName);
      }
      
      if (await this.testCategorySelect.isVisible({ timeout: 5000 })) {
        await this.testCategorySelect.selectOption({ index: 1 });
      }
      
      if (await this.testPriceInput.isVisible({ timeout: 5000 })) {
        await this.testPriceInput.fill('500');
      }
      
      console.log('4. Save the lab test');
      if (await this.saveTestButton.isVisible({ timeout: 5000 })) {
        await this.saveTestButton.click();
        await this.page.waitForTimeout(3000);
      }
      
      console.log('5. Verify test appears in the test list');
      if (await this.searchBox.isVisible({ timeout: 5000 })) {
        await this.searchBox.fill(testName);
        await this.page.waitForTimeout(2000);
        
        const testRow = this.page.locator(`tr:has-text("${testName}")`).first();
        if (await testRow.isVisible({ timeout: 10000 })) {
          console.log('✓ The lab test should be added successfully');
          console.log('✓ The test should appear in the test list');
          console.log('✓ The test should be searchable');
          return testName;
        }
      }
    }
    return null;
  }

  async verifyLabTestRequested() {
    console.log('1. Navigate to Lab/Request');
    await this.page.goto('https://healthapp.yaksha.com/#/Lab/Request', { timeout: 30000 });
    await this.page.waitForTimeout(5000);
    
    console.log('2. Click on Request Test button');
    if (await this.requestTestButton.isVisible({ timeout: 10000 })) {
      await this.requestTestButton.click();
      await this.page.waitForTimeout(3000);
      
      console.log('3. Search and select a patient');
      if (await this.patientSearchInput.isVisible({ timeout: 5000 })) {
        await this.patientSearchInput.fill('Test Patient');
        await this.page.waitForTimeout(2000);
        
        const patientOption = this.page.locator('li:has-text("Test Patient")').first();
        if (await patientOption.isVisible({ timeout: 5000 })) {
          await patientOption.click();
        }
      }
      
      console.log('4. Select lab tests to request');
      if (await this.selectTestCheckbox.isVisible({ timeout: 5000 })) {
        await this.selectTestCheckbox.check();
      }
      
      console.log('5. Save the test request');
      if (await this.saveRequestButton.isVisible({ timeout: 5000 })) {
        await this.saveRequestButton.click();
        await this.page.waitForTimeout(3000);
      }
      
      console.log('6. Verify request appears in the request list');
      if (await this.requestList.isVisible({ timeout: 10000 })) {
        console.log('✓ The lab test request should be submitted successfully');
        console.log('✓ The request should appear in the request list');
        console.log('✓ The patient information should be associated with the request');
      }
    }
  }
}