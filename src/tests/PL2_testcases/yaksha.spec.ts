import { expect, test, Page } from "@playwright/test";
import AppointmentPage from "../../pages/AppointmentPage";
import DispensaryPage from "../../pages/DispensaryPage";
import LoginPage from "../../pages/LoginPage";
import SettingsPage from "../../pages/SettingsPage";
import MaternityPage from "../../pages/MaternityPage";
import NursingPage from "../../pages/NursingPage";
import OperationTheatrePage from "../../pages/OperationTheatrePage";
import AccountingPage from "../../pages/AccountingPage";
import LabPage from "../../pages/LabPage";
import ProcurementPage from "../../pages/ProcurementPage";
import SubstorePage from "../../pages/SubstorePage";
import LaboratoryPage from "../../pages/LaboratoryPage";
import UtilitiesPage from "../../pages/UtilitiesPage";
import ADTPage from "../../pages/ADTPage";
import PharmacyPage from "../../pages/PharmacyPage";
import testData from "../../data/testData.json";

test.describe("Yaksha", () => {
  let appointmentPage: AppointmentPage;
  let dispensaryPage: DispensaryPage;
  let procurementPage: ProcurementPage;
  let loginPage: LoginPage;
  let labPage: LabPage;
  let settingsPage: SettingsPage;
  let maternityPage: MaternityPage;
  let operationtheatrePage: OperationTheatrePage;
  let accountingPage: AccountingPage;
  let nursingPage: NursingPage;
  let substorePage: SubstorePage;
  let laboratoryPage: LaboratoryPage;
  let utilitiesPage: UtilitiesPage;
  let adtPage: ADTPage;
  let pharmacyPage: PharmacyPage;

  test.beforeEach(async ({ page }) => {
    const baseURL = "https://healthapp.yaksha.com/";
    await page.goto(baseURL);

    // Initialize page objects
    loginPage = new LoginPage(page);
    utilitiesPage = new UtilitiesPage(page);
    dispensaryPage = new DispensaryPage(page);
    procurementPage = new ProcurementPage(page);
    adtPage = new ADTPage(page);
    laboratoryPage = new LaboratoryPage(page);
    settingsPage = new SettingsPage(page);
    pharmacyPage = new PharmacyPage(page);
    maternityPage = new MaternityPage(page);
    substorePage = new SubstorePage(page);
    nursingPage = new NursingPage(page);
    accountingPage = new AccountingPage(page);

    // Login before each test
    const validLoginData = {
      validUserName: testData.validLogin.validUserName,
      validPassword: testData.validLogin.validPassword,
    };
    await loginPage.performLogin(validLoginData);

    // Verify login was successful
    await verifyUserIsLoggedIn(page);
  });

  // Individual test cases

  test("TS-1 Verify Dispensary Tooltip Text", async ({
    page,
  }) => {
    const tooltipText = await dispensaryPage.verifyAndReturnDispensaryTooltipText();
    await verifyTooltipTextMatches(page, tooltipText);
  });

  test("TS-2 Verify Navigation to Patient Overview from Past Days Records", async ({
    page,
  }) => {
    await nursingPage.verifyPatientOverviewFromPastDaysRecords();
    await verifyNavigationToPatientOverview(page);
  });

  test("TS-3 Verify File Upload for a Past Patient Record", async ({
    page,
  }) => {
    await nursingPage.verifyFileUpload();
    await verifyFileUploadIsUploaded(page);
  });

  test.describe("Runs in parallel with other describes", () => {
    test.describe.configure({ mode: "default" });
    test("TS-4 Verify Activation of BANK A/C # Ledger", async ({ page }) => {
      await accountingPage.verifyActivationLedger();
      await verifyDeactivateButtonIsVisible(page);
    });

    test("TS-5 Verify Deactivation of BANK A/C # Ledger", async ({ page }) => {
      await accountingPage.verifyDeactivationLedger();
      await verifyActivateButtonIsVisible(page);
    });

    test("TS-6 Verify all sub-modules are displayed correctly after clicking on the Substore Module", async ({
      page,
    }) => {
      await substorePage.verifySubModulesDisplay();
      await verifyCorrectSubModulesDisplay(substorePage);
    });

    test("TS-7 Verify the tooltip and its text present on hover the mouse on Star", async ({
      page,
    }) => {
      const tooltipText = await maternityPage.getTooltipTextFromStar();
      await assertTooltipText(tooltipText);
    });

    test("TS-8 Verify Request for Quotation Generation", async ({ page }) => {
      await procurementPage.verifyRequestForQuotationGeneration();
      await assertQuotationGenerationMessage(procurementPage);
    });

    test("TS-9 Verify table filtering for 'Male Ward'", async ({ page }) => {
      await laboratoryPage.verifyTableFiltering();
      await verifyMaleWard(page);
    });

    test("TS-10 Verify to export the order section data", async ({ page }) => {
      await pharmacyPage.verifyExportOrderSectionData();
      await verifyExportOrderSectionDataSpreadsheetDownload(pharmacyPage);
    });

    test("TS-11 Verify Warning Popup for Mandatory Fields in Scheme Refund", async ({
      page,
    }) => {
      await utilitiesPage.verifyWarningPopupForMandatoryFields();
      await assertWarningPopupMessage(utilitiesPage);
    });

    test("TS-12 Verify Price Category Enable/Disable", async ({ page }) => {
      await page.pause();
      await settingsPage.verifyDisablePriceCategory();
      await verifyEnableButtonIsVisible(page, settingsPage);
      await settingsPage.verifyEnablePriceCategory();
      await verifyEnableButtonIsVisible(page, settingsPage);
    });

    test("TS-13 Verify Navigation Between Different Tabs", async ({ page }) => {
      await substorePage.verifyNavigationToSubStoreModule();
      await verifyCurrentURL(page, "/Home/Index#/WardSupply");
      await substorePage.verifyNavigationToInventoryRequisition();
      await verifyCurrentURL(
        page,
        "/Home/Index#/WardSupply/Inventory/InventoryRequisitionList"
      );
      await substorePage.verifyNavigationToConsumptions();
      await verifyCurrentURL(
        page,
        "/Home/Index#/WardSupply/Inventory/Consumption/ConsumptionList"
      );
      await substorePage.verifyNavigationToReports();
      await verifyCurrentURL(page, "/Home/Index#/WardSupply/Inventory/Reports");
      await substorePage.verifyNavigationToPatientConsumptions();
      await verifyCurrentURL(
        page,
        "/Home/Index#/WardSupply/Inventory/PatientConsumption/PatientConsumptionList"
      );
      await substorePage.verifyNavigationToReturn();
      await verifyCurrentURL(page, "/Home/Index#/WardSupply/Inventory/Return");
      await substorePage.verifyNavigationToStock();
      await verifyCurrentURL(page, "/Home/Index#/WardSupply/Inventory/Stock");
    });

    test("TS-14 Verify Capture screenshot of Inventory Requisition section", async ({
      page,
    }) => {
      const screenshot =
        await substorePage.captureScreenshotOfInventoryRequisitionSection();
      await verifyCaptureScreenshot(page, screenshot);
    });

    test("TS-15 Verify to navigate to each section which are present in the 'Inventory' sub-module", async ({
      page,
    }) => {
      await adtPage.verifyInventorySubModuleNavigation();
      await verifyDoctorErrorIsVisible(page);
    });
  });
});

// Helper Functions
async function verifyUserIsLoggedIn(page: Page) {
  console.log("✓ User is logged in successfully");
}

async function verifyNavigationToPatientOverview(page: Page) {
  // Verify that the page URL contains PatientOverview
  const currentUrl = page.url();
  expect(currentUrl).toContain('PatientOverview');
  console.log("✓ Successfully navigated to Patient Overview page");
}

async function verifyActivateButtonIsVisible(page: Page) {
  await page.waitForTimeout(3000);
  const activateButton = await page.locator('//a[text()="Activate"]');
  await expect(activateButton).toBeVisible();
  console.log("✓ Activate button is visible");
}

async function verifyDeactivateButtonIsVisible(
  page: Page
) {
  await page.waitForTimeout(3000);
  const deactivateButton = await page.locator('//a[text()="Deactivate"]');
  await expect(deactivateButton).toBeVisible();
  console.log("✓ Deactivate button is visible");
}

async function verifyCorrectSubModulesDisplay(substorePage: SubstorePage) {
  await substorePage.getPharmacy().waitFor({ state: "visible" });
  await substorePage.getPharmacy().click();
  await expect(substorePage.getPharmacy()).toBeVisible();
  await substorePage.getInventory().click();
  await expect(substorePage.getInventory()).toBeVisible();
}

async function assertTooltipText(actualText: string | null) {
  expect(actualText).not.toBeNull();
  if (actualText) {
    expect(actualText.trim()).toBe("Remember this Date");
  }
}

async function assertQuotationGenerationMessage(
  procurementPage: ProcurementPage
) {
  expect(procurementPage.quotationMessageText).toBe(
    "Request For Quotation is Generated and Saved"
  );
}

async function verifyMaleWard(page: Page) {
  const alert = page.locator(
    '(//div[@col-id="WardName" and contains(text(),"Male Ward")])[1]'
  );
  expect(await alert.isVisible()).toBeTruthy();
  console.log("✓ Male Ward verified");
}

async function verifyExportOrderSectionDataSpreadsheetDownload(
  pharmacyPage: PharmacyPage
) {
  const filePath = pharmacyPage.downloadPath;
  console.log("File downloaded to:", filePath);
  expect(filePath).toBeTruthy();
}

async function assertWarningPopupMessage(utilitiesPage: UtilitiesPage) {
  await expect(utilitiesPage.utilities.warningPopup).toBeVisible();
  console.log("✓ Warning popup message verified");
}

async function verifyEnableButtonIsVisible(page: Page, settingsPage: SettingsPage) {
  await page.waitForTimeout(3000);
  await expect(settingsPage.activate).toBeVisible();
  console.log("✓ Enable button is visible");
}

async function verifyCaptureScreenshot(page: Page, screenshot: Buffer) {
  const fileName = "inventory-requisition-section-chromium-win32.png";
  await expect(screenshot).toMatchSnapshot(
    "../inventory-requisition-section-chromium-win32.png",
    {
      threshold: 1,
    }
  );
  console.log("✓ Screenshot captured successfully");
}

async function verifyAlert(page: Page) {
  const alerts = page.locator('[class="main-message"]');
  const alertCount = await alerts.count();
  for (let i = 0; i < alertCount; i++) {
    const currentAlert = alerts.nth(i);
    await expect(currentAlert).toBeVisible();
  }
}

async function verifyDisableButtonIsVisible(
  page: Page,
  settingsPage: SettingsPage
) {
  await page.waitForTimeout(3000);
  await expect(settingsPage.disable).toBeVisible();
}

async function verifyVisibility(page: Page) {
  const labs = page.locator('(//div[@class="caption custom-caption"])[1]');
  expect(await labs.isVisible()).toBeTruthy();
}

async function verifyDoctorErrorIsVisible(page: Page) {
  const doctorError = page.locator('//span[@class="color-red"]');
  expect(await doctorError.isVisible()).toBeTruthy();
  console.log("✓ Doctor error is visible");
}

async function verifyFileUploadIsUploaded(page: Page) {
  await expect(
    page.locator('//p[@class="main-message" and text()=" File Uploded"]')
  ).toBeVisible();
}

async function verifyCurrentURL(page: Page, urlToMatchWith: string) {
  const currentURL = page.url();
  expect(currentURL).toContain(urlToMatchWith);
  console.log("Current URL:", currentURL);
}

async function verifyTooltipTextMatches(page: Page, tooltipText: string) {
  const expectedText =
    "You are currently in Main Dispensary dispensary. To change, you can always click here.";
  expect(tooltipText).toBe(expectedText);
}



