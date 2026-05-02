import { Page } from '@playwright/test';
import { ENV } from '../../config/env';

export class LoginPage {
  constructor(protected readonly page: Page) {}

  get password() {
    return this.page.getByPlaceholder('Password');
  }

  get username() {
    return this.page.getByPlaceholder('Username');
  }

  get loginButton() {
    return this.page.locator('#login-button');
  }

  get error() {
    return this.page.getByTestId('error');
  }

  get errorCloseButton() {
    return this.page.locator('button.error-button');
  }

  /**
   * LogIn to the application with followed credential
   *
   * @param {string} username that will be used for login
   * @param {string} password that will be used for login
   */
  async logIn(username: string = ENV.standardLogin, password: string = ENV.password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
