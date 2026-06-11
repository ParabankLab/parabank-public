import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { Endpoints, ParabankUtils } from '../utils/ParabankUtils';
import { test, expect } from '../fixtures/baseTest';
import { TransferPage } from '../pages/TransferPage';
import { ActivityPage } from '../pages/ActivityPage';

let accountsOverviewPage: AccountsOverviewPage;
let transferPage: TransferPage;
let activityPage: ActivityPage;


test.beforeAll('Open url', async ({ browser }) => {
    accountsOverviewPage = new AccountsOverviewPage(await browser.newPage());
    transferPage = new TransferPage(accountsOverviewPage.getPage());
    activityPage = new ActivityPage(accountsOverviewPage.getPage());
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

        // 2. Await the actual balance value into a raw string variable
        const actualBalance = await activityPage.getBalanceAmount();

        console.log("balance should be: " + testData.transferAccountData[0].toAfterTrBalance.toString());
        console.log("balance actually is: " + actualBalance); // This will print perfectly now!

        // 3. Assert - Use a standard text/string comparison matcher
        expect(actualBalance).toContain(testData.transferAccountData[0].toAfterTrBalance.toString());
    });



});

