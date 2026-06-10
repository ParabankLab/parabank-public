import { Locator, Page } from '@playwright/test';

export class AccountsOverviewPage {
    public readonly page: Page;
    private readonly accountsTable: Locator;
    private readonly accountLinks: Locator;

    constructor(page: Page) {
        this.page = page;
        this.accountsTable = page.locator('#accountTable');
        this.accountLinks = page.getByRole('link', { name: 'Accounts Overview' });
    }

    async getAccountNumbers():Promise<string[]> {
        await this.page.waitForSelector('#accountTable tbody tr a', { state: 'visible' });
        const rows = await this.page.locator('#accountTable tbody tr a').allTextContents();
        console.log("Number of account rows found: " + rows.length);
        return rows;
    }

    async clickOnAccountLink() {
        await this.accountLinks.click();
        await this.waitForAccountsPageToLoad();
    }  
    
    async waitForAccountsPageToLoad() {
        await this.page.waitForURL(/.*overview*.htm/);
        await this.accountsTable.waitFor({ state: 'visible', timeout: 5000 });
    }
   
}