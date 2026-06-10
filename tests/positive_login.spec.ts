import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ParabankUtils } from '../utils/ParabankUtils';


test.use({ storageState: { cookies: [], origins: [] } });

let homePage: HomePage;
const loginData = ParabankUtils.getTestData();

test.beforeAll('Open url', async ({ browser }) => {
  homePage = new HomePage(await browser.newPage());
  await homePage.navigate();
});

test.describe('Positive Authentication Flow', () => {

  test('TC-POS-01 - should successfully navigate to forgot login info page', async () => {
    //Act
    await homePage.clickOnForgotLoginInfoLink();
    // Assert
    await expect(homePage.page).toHaveURL(/.*lookup.htm/);

  });

  test('TC-POS-02 - should successfully navigate to register page', async () => {
    //Act
    await homePage.clickOnRegisterLink();
    // Assert
    await expect(homePage.page).toHaveURL(/.*register.htm/);

  });

  test('TC-POS-03 - should successfully log in with valid credentials', async () => {
    // Act
    await homePage.login(loginData.user[0].name, loginData.user[0].password);
    console.log("Login attempted with username: " + loginData.user[0].name + " and password: " + loginData.user[0].password);
    // Assert
    await expect(homePage.page.locator('#leftPanel')).toContainText('Account Services');
  });
});

test.describe('Negative Authentication Flow', () => {

  test('TC-NEG-00 - Log Out Registered User', async () => {
    //Act
    homePage.clickOnLogoutLink();
    //Assert
    await expect(homePage['page']).toHaveURL(/.*index*.htm/);
    await expect(homePage['page'].getByRole('heading', { name: `Customer Login`, exact: true })).toBeVisible();
  });

  test('TC-NEG-01 - should display error message for invalid login credentials', async () => {

    // Act
    await homePage.login(loginData.user[1].name, loginData.user[1].password);
    console.log("Login attempted with username: " + loginData.user[1].name + " and password: " + loginData.user[0].password);
    // Assert
    await expect(homePage.page.locator('#rightPanel')).toContainText('The username and password could not be verified.');
  });
});



