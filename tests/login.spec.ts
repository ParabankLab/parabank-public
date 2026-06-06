import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import fs from 'fs';
import path from 'path';

//Reading data from json file
const loginData = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/testData.json'), 'utf-8'));

test.describe('Authentication Flow', () => {
  test('TC-POS-01 - should successfully log in with valid credentials', async ({ page }) => {
   const loginPage = new LoginPage(page);

    // Act
    await loginPage.navigate();
    await loginPage.login(loginData[0].user, loginData[0].password);

    // Assert
    // Verify login success (e.g., account overview title or logout button visibility)
    await expect(page.locator('#leftPanel')).toContainText('Account Services');

    await page.waitForTimeout(5000);
  });
});

