import { Locator, Page } from '@playwright/test';

export class HomePage {
  public readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Using robust, user-facing locators
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('input[value="Log In"]');
  }

  async navigate() {
    await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async clickOnRegisterLink() {
    await this.page.getByRole('link', { name: 'Register' }).click();
  }

  async clickOnForgotLoginInfoLink() {
    await this.page.getByRole('link', { name: 'Forgot Login Info' }).click();
  }

  async cleanDatabase() {
    await this.page.goto('https://parabank.parasoft.com/parabank/admin.htm');
    await this.page.getByRole('button', { name: 'Clean' }).click();
  }

  getPage(): Page {
    return this.page;
  }
}