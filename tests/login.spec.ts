import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import fs from 'fs';
import path from 'path';

//Reading data from json file
const loginData = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/testData.json'), 'utf-8'));

let loginPage: any;

test.beforeAll('Open url', async ({ browser }) => {
  //const page = await browser.newPage();
  loginPage = new LoginPage(await browser.newPage());
  await loginPage.navigate();
});


test.describe('Positive Authentication Flow', () => {

  test('TC-POS-02 - should successfully navigate to register page', async () => {
    //Act
    await loginPage.clickOnRegisterLink();
    console.log("TC-POS-02 - should successfully navigate to register page: " + loginPage.page.url());
    // Assert
    await expect(loginPage.page).toHaveURL(/.*register.htm/);

  });

  test('TC-POS-03 - should successfully navigate to forgot login info page', async () => {
    //Act
    await loginPage.clickOnForgotLoginInfoLink();
    console.log("TC-POS-03 - should successfully navigate to forgot login info page: " + loginPage.page.url());
    // Assert
    await expect(loginPage.page).toHaveURL(/.*lookup.htm/);

  });

  test('TC-POS-01 - should successfully log in with valid credentials', async () => {
    // Act
    await loginPage.login(loginData[0].user, loginData[0].password);
    console.log("TC-POS-01 - should successfully log in with valid credentials: " + loginPage.page.url());
    // Assert
    await expect(loginPage.page.locator('#leftPanel')).toContainText('Account Services');
  });
});



