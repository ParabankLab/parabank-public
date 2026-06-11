import { Locator, Page, expect } from '@playwright/test';
import { Endpoints, ParabankUtils } from '../utils/ParabankUtils';

export class ActivityPage {
    public readonly page: Page;
    private readonly accountBalance: Locator;


    constructor(page: Page) {
        this.page = page;
        this.accountBalance = this.page.locator('tr:has-text("Balance:") td').last();
    }

    async navigate(accountNo: string) {
        await this.page.goto(ParabankUtils.buildUrl(Endpoints.ACTIVITY) + accountNo);
    }

    async getBalanceAmount() {
       // await expect(this.accountBalance).not.toBeEmpty();
        console.log("this.accountBalance: " + this.accountBalance);
        const text = await this.accountBalance.innerText();
        console.log("text: " + text);
        return text.replace('$', '').trim();
    }
}
