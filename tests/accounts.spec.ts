import { test, expect, Page } from '@playwright/test';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { HomePage } from '../pages/HomePage';
import fs from 'fs';
import path from 'path';

//Reading data from json file
const loginData = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/testData.json'), 'utf-8'));


let homePage: HomePage;
let accountsOverviewPage: AccountsOverviewPage;
test.beforeAll('Open url', async ({ browser }) => {
    homePage = new HomePage(await browser.newPage());
    accountsOverviewPage = new AccountsOverviewPage(homePage.getPage());
    await homePage.navigate();
});


test.describe('Accounts Overview', () => {

    test('TC-ACC-01 - should display correct account numbers in accounts overview', async () => {
        // Act
        await homePage.login(loginData.user[0].name, loginData.user[0].password);
        // Assert
        expect(await accountsOverviewPage.getAccountNumbers()).toEqual(11);
    });

});

