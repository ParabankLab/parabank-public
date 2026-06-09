import { test, expect } from '@playwright/test';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { HomePage } from '../pages/HomePage';
import { ParabankUtils } from '../utils/ParabankUtils';
import { AdminPage } from '../pages/AdminPage';

let homePage: HomePage;
let accountsOverviewPage: AccountsOverviewPage;
let adminPage: AdminPage;

const loginData = new ParabankUtils().getTestData();

test.beforeAll('Open url', async ({ browser }) => {
    homePage = new HomePage(await browser.newPage());
    accountsOverviewPage = new AccountsOverviewPage(homePage.getPage());
    adminPage = new AdminPage(await browser.newPage());
    await adminPage.initDatabase();
    await homePage.navigate();
    await homePage.login(loginData.user[0].name, loginData.user[0].password);
    await accountsOverviewPage.clickOnAccountLink();
    await accountsOverviewPage.waitForAdminPageToLoad();
});


test.describe('Accounts Overview', () => {

    test('TC-ACCOUNTS-01 - should display correct number of accounts in accounts overview', async () => {
        // Assert
        await expect(homePage['page']).toHaveURL(/.*overview*.htm/);
        expect(await accountsOverviewPage.getAccountNumbers()).toHaveLength(loginData.accounts.length);
    });

    test('TC-ACCOUNTS-02 - should display correct account numbers in accounts overview', async () => {
        // Act
        const actualAccountNumbers = await accountsOverviewPage.getAccountNumbers();
        // Assert
        expect(await actualAccountNumbers.join(",")).toContain(loginData.accounts.toString());
    });

});

