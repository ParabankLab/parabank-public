import { test, expect } from '../fixtures/baseTest';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { ParabankUtils } from '../utils/ParabankUtils';
import { TransferPage } from '../pages/TransferPage';
import { ActivityPage } from '../pages/ActivityPage';
import { AdminPage } from '../pages/AdminPage';
import { request } from '@playwright/test';

let accountsOverviewPage: AccountsOverviewPage;
let transferPage: TransferPage;
let activityPage: ActivityPage;
let adminPage: AdminPage;


test.beforeAll('Open url', async ({ browser }) => {
    accountsOverviewPage = new AccountsOverviewPage(await browser.newPage());
    transferPage = new TransferPage(accountsOverviewPage.getPage());
    activityPage = new ActivityPage(accountsOverviewPage.getPage());
    adminPage = new AdminPage(accountsOverviewPage.getPage());
    await adminPage.navigate();
    await adminPage.initDatabase();
    await transferPage.navigate();
});


test.describe('Transfer Funds between Accounts', () => {
    
    test('TC-TRANSFER-01 - make a successful transfer', async ({ testData }) => {
        //Act
        await transferPage.fillTransferAmount(testData.transferAccountData[0].transferAmount.toString());
        await transferPage.selectFromAccountId(testData.transferAccountData[0].fromAccountId.toString());
        await transferPage.selectToAccountId(testData.transferAccountData[0].toAccountId.toString());
        await transferPage.clickOnTransferButton();
        // Assert
        await expect(transferPage.getTransferConfirmationMessage()).toContainText(ParabankUtils.SHOW_TRANSFER_COMPLETE);
    });

    test('TC-TRANSFER-02 - check on account activity page if the transfer is made', async ({ testData }) => {
        await activityPage.navigate(testData.transferAccountData[0].toAccountId.toString());
        const actualBalance = await activityPage.getBalanceAmount();
        // Assert
        expect(actualBalance).toContain(testData.transferAccountData[0].toAfterTrBalance.toString());
    });



});

