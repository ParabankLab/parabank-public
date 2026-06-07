import { test, expect, Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import fs from 'fs';
import path from 'path';

//Reading data from json file
const loginData = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/testData.json'), 'utf-8'));

let homePage: any;

test.beforeAll('Open url', async ({ browser }) => {
  //const page = await browser.newPage();
  homePage = new HomePage(await browser.newPage());
  await homePage.navigate();
});


test.describe('Positive Authentication Flow', () => {

  test('TC-CREATE-01 - delete all data from site', async () => {
    //Act
    await homePage.clickOnRegisterLink();
    console.log("TC-CREATE-01 - should successfully navigate to register page: " + homePage.page.url());
    // Assert
    await expect(homePage.page).toHaveURL(/.*register.htm/);

  });

  test('TC-POS-03 - should successfully navigate to forgot login info page', async () => {
    //Act
    await homePage.clickOnForgotLoginInfoLink();
    console.log("TC-POS-03 - should successfully navigate to forgot login info page: " + homePage.page.url());
    // Assert
    await expect(homePage.page).toHaveURL(/.*lookup.htm/);

  });

  test('TC-POS-01 - should successfully log in with valid credentials', async () => {
    // Act
    await homePage.login(loginData[0].user, loginData[0].password);
    console.log("TC-POS-01 - should successfully log in with valid credentials: " + homePage.page.url());
    // Assert
    await expect(homePage.page.locator('#leftPanel')).toContainText('Account Services');
  });
});



