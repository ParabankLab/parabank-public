import { Locator, Page } from '@playwright/test';

export class HomePage {
  public readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly logoutLink: Locator;
  private readonly cleanDbButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Using robust, user-facing locators
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('input[value="Log In"]');
    this.logoutLink = page.getByRole('link', { name: 'Log Out' });
    this.cleanDbButton = page.getByRole('button', { name: 'Clean' });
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
    await this.cleanDbButton.click();
  }

  getPage(): Page {
    return this.page;
  }

  async clickOnLogoutLink() {
    await this.logoutLink.click();
  }

  async waitForPageToLoad() {
    await this.page.waitForURL(/.*index*.htm/);
    await this.page.getByRole('heading', { name: `Customer Login}`, exact: true }).waitFor({ state: 'visible', timeout: 5000 });
  }
}