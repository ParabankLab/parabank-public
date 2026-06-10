import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ParabankUtils } from '../utils/ParabankUtils';
import path from 'path';

const loginData = ParabankUtils.getTestData();
const authFile = path.join(__dirname, '../playwright/.auth/user.json');

test('authenticate', async ({ page }) => {
    let homePage: HomePage = new HomePage(page);
    await homePage.navigate();
    console.log('Navigated to home page ' + homePage.getPage().url());
    await homePage.login(loginData.user[0].name, loginData.user[0].password);
    console.log('Logged in with user ' + loginData.user[0].name);
    await page.waitForURL(/.*index*.htm/);
    console.log('Login successful, current URL: ' + page.url());
    await page.context().storageState({ path: authFile });
});