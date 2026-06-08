import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/RegisterPage';
import fs from 'fs';
import path from 'path';

//Reading data from json file
const loginData = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/testData.json'), 'utf-8'));


let homePage: HomePage;
/*
test.beforeAll('Open url', async ({ browser }) => {
  //Create a clean page context
  const page = await browser.newPage();
  homePage = new HomePage(page);
  await homePage.navigate();
});


test.describe('Clear database and create user', () => {

  test('TC-CREATE-01 - delete all data from site', async () => {
    //Act
    await homePage.cleanDatabase();
    // Assert
    await expect(homePage['page']).toHaveURL(/.*db.htm/);
    await expect(homePage['page'].locator('xpath=//*[@id="rightPanel"]/p/b')).toContainText('Database Initialized');
  });

  test('TC-CREATE-02 - click on Register link', async () => {
    //Act
    await homePage.clickOnRegisterLink();
    // Assert
    await expect(homePage['page']).toHaveURL(/.*register.htm/);
  });

  test('TC-CREATE-03 - fill registration form and click on REGISTER button', async () => {
    const registerPage = new RegisterPage(homePage.getPage());
    //Act
    await homePage.clickOnRegisterLink();
    await registerPage.waitForPageToLoad();
    await registerPage.fillData(loginData.regData[0].firstname, loginData.regData[0].lastname,
      loginData.regData[0].address, loginData.regData[0].city, loginData.regData[0].state, loginData.regData[0].zipCode,
      loginData.regData[0].phoneCode, loginData.regData[0].ssn,
      loginData.user[0].name, loginData.regData[0].password, loginData.regData[0].password);
    await registerPage.clickOnRegisterButton();
    //Assert
    await expect(registerPage.getWelcomeMessage(loginData.user[0].name)).toBeVisible();
    await homePage['page'].waitForTimeout(10000);
  });

  test('TC-CREATE-04 - Log Out Registered User', async () => {
    const registerPage = new RegisterPage(homePage.getPage());
    //Act
    homePage.clickOnLogoutLink();
    //Assert
    await expect(homePage['page']).toHaveURL(/.*index*.htm/);
    await expect(homePage['page'].getByRole('heading', { name: `Customer Login`, exact: true })).toBeVisible();
  });
}); 
*/