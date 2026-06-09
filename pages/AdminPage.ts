import { Locator, Page } from '@playwright/test';
import { ParabankUtils } from '../utils/ParabankUtils';

export class AdminPage {
    public readonly page: Page;
    private readonly initializeDbButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.initializeDbButton = page.getByRole('button', { name: 'INIT' });
    }

    private readonly baseURL: string = new ParabankUtils().BASE_URL;

    async navigate() {
        await this.page.goto(new ParabankUtils().BASE_URL + 'parabank/admin.htm');
    }

    async initDatabase() {
        await this.page.goto(new ParabankUtils().BASE_URL + 'parabank/admin.htm');
        await this.initializeDbButton.click();
    }
}