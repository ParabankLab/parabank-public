import { Locator, Page } from '@playwright/test';

export class HomePage {
  public readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly logoutLink: Locator;
  private readonly cleanDbButton: Locator;
  private readonly initializeDbButton: Locator;
  private readonly baseURL: string = 'https://parabank.parasoft.com/';

  constructor(page: Page) {
    this.page = page;
    // Using robust, user-facing locators
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('input[value="Log In"]');
    this.logoutLink = page.getByRole('link', { name: 'Log Out' });
    this.cleanDbButton = page.getByRole('button', { name: 'CLEAN' });
    this.initializeDbButton = page.getByRole('button', { name: 'INITIALIZE' });
  }

  async navigate() {
    await this.page.goto(this.baseURL + 'parabank/index.htm');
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
    await this.page.goto(this.baseURL + 'parabank/admin.htm');
    await this.cleanDbButton.click();
    await this.initializeDbButton.click();
    }

  getPage(): Page {
    return this.page;
  }

  async clickOnLogoutLink() {
    await this.logoutLink.click();
  }
}