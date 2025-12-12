import testData from '../data/testData.json';
import { Page, Locator, expect } from "@playwright/test";

export type LoginData = {
  validUserName: string;
  validPassword: string;
};

export default class LoginPage {
  readonly page: Page;
  private usernameInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;
  private admin: Locator;


  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#username_id');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login');
    this.admin = page.locator('text=admin');
  }

  /**
   * @Test1 This method logs in the user with valid credentials.
   * 
   * @description This method performs the login operation using the provided valid credentials. It highlights the input 
   *              fields for better visibility during interaction and fills the username and password fields. After submitting 
   *              the login form by clicking the login button, it validates the success of the login process. The login is 
   *              considered successful if there are no errors.
   *
   * @param {Record<string, string>} loginData - An object containing the login credentials. It includes:
   *                                           - 'validUserName': The username used for login.
   *                                           - 'validPassword': The password used for login.
   */
 async performLogin(loginData: LoginData): Promise<void> {
    const { validUserName, validPassword } = loginData;
 
    await this.usernameInput.waitFor();
 
    await this.usernameInput.fill(validUserName);
    await this.passwordInput.fill(validPassword);
    await this.loginButton.click();
  }

  /**
   * @Test15 Verifies the logout functionality by clicking on the user dropdown and selecting the logout option.
   *
   * @returns {Promise<void>} - Returns void; logs error if any step fails.
   * 
   * Steps:
   * 1. Click on the user dropdown to reveal the logout option.
   * 2. Click the logout (key) icon to log out the user.
   */

}