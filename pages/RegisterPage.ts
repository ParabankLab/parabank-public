import { Locator, Page } from '@playwright/test';

export class RegisterPage {
    private readonly page: Page;
    private readonly firstnameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly addressInput: Locator;
    private readonly cityInput: Locator;
    private readonly stateInput: Locator;
    private readonly zipCodeInput: Locator;
    private readonly phoneCodeInput: Locator;
    private readonly ssnCodeInput: Locator;
    private readonly username: Locator;
    private readonly password: Locator;
    private readonly repeatedPassword: Locator;
    private readonly registerButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstnameInput = page.locator('[id="customer.firstName"]');
        this.lastNameInput = page.locator('[id="customer.lastName"]');
        this.addressInput = page.locator('[id="customer.address.street"]');
        this.cityInput = page.locator('[id="customer.address.city"]');
        this.stateInput = page.locator('[id="customer.address.state"]');
        this.zipCodeInput = page.locator('[id="customer.address.zipCode"]');
        this.phoneCodeInput = page.locator('[id="customer.phoneNumber"]');
        this.ssnCodeInput = page.locator('[id="customer.ssn"]');
        this.username = page.locator('[id="customer.username"]');
        this.password = page.locator('[id="customer.password"]');
        this.repeatedPassword = page.locator('[id="repeatedPassword"]');
        this.registerButton = page.getByRole('button', { name: 'REGISTER' });
    }



    async fillData(firstname: string, lastName: string, address: string, city: string, state: string,
        zipCode: string, phoneCode: string, ssn: string, username: string, password: string, repeatedPassword: string) {
        await this.firstnameInput.fill(firstname);
        await this.lastNameInput.fill(lastName);
        await this.addressInput.fill(address);
        await this.cityInput.fill(city);
        await this.stateInput.fill(state);
        await this.zipCodeInput.fill(zipCode);
        await this.phoneCodeInput.fill(phoneCode);
        await this.ssnCodeInput.fill(ssn);
        await this.username.fill(username);
        await this.password.fill(password);
        await this.repeatedPassword.fill(repeatedPassword);
    }

    async waitForPageToLoad() {
        await this.page.waitForURL(/.*register.htm/);
        // Ensure the first field is fully painted and ready for interaction
        await this.firstnameInput.waitFor({ state: 'visible', timeout: 5000 });
        console.log("RegisterPage fully loaded at URL: " + this.page.url());
    }

    async clickOnRegisterButton() {
        await this.registerButton.click();
    }

    getWelcomeMessage(username: string) {
        return this.page.getByRole('heading', { name: `Welcome ${username}`, exact: true });
    }

}