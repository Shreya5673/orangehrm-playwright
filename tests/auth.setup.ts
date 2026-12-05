



import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/Loginpages';
import fs from 'node:fs';

const authFile = '.auth/user.json';

setup('authenticate', async ({ page }) => {
  const username = process.env.ORANGEHRM_USERNAME;
  const password = process.env.ORANGEHRM_PASSWORD;

  if (!username || !password) {
    throw new Error('OrangeHRM credentials are missing');
  }

  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(username, password);

  await expect(page).toHaveURL(/dashboard/);

  fs.mkdirSync('.auth', { recursive: true });

  await page.context().storageState({ path: authFile });
});



