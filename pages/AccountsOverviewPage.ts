import { Locator, Page } from '@playwright/test';

export class AccountsOverviewPage {
    public readonly page: Page;
    private readonly accountsTable: Locator;

    constructor(page: Page) {
        this.page = page;
        this.accountsTable = page.locator('#accountTable');
    }

    async getAccountNumbers() {
        await this.page.waitForSelector('#accountTable tbody tr a', { state: 'visible' });
        const rows = await this.page.locator('#accountTable tbody tr a').all();
        console.log("Number of account rows found: " + rows);
        return rows.length;
    }
}