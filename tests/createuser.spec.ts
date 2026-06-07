import { test, expect, Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import fs from 'fs';
import path from 'path';

//Reading data from json file
const loginData = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/testData.json'), 'utf-8'));

let loginPage: any;

test.beforeAll('Open url', async ({ browser }) => {
  //const page = await browser.newPage();
  loginPage = new HomePage(await browser.newPage());
  await loginPage.navigate();
});


test.describe('Clear database and create user', () => {

  test('TC-POS-02 - should successfully navigate to register page', async () => {
    //Act
    await loginPage.clickOnRegisterLink();
    console.log("TC-POS-02 - should successfully navigate to register page: " + loginPage.page.url());
    // Assert
    await expect(loginPage.page).toHaveURL(/.*register.htm/);

  });

 
});



