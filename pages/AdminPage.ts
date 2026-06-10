import { Locator, Page } from '@playwright/test';
import { ParabankUtils } from '../utils/ParabankUtils';

export class AdminPage {
    public readonly page: Page;
    private readonly initializeDbButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.initializeDbButton = page.getByRole('button', { name: 'INIT' });
    }

    async navigate() {
        await this.page.goto(ParabankUtils.BASE_URL + 'parabank/admin.htm');
    }

    async initDatabase() {
        await this.page.goto(ParabankUtils.BASE_URL + 'parabank/admin.htm');
        await this.initializeDbButton.click();
    }
}