import { test as setup, expect } from '@playwright/test';
import path from 'path';
import { LoginPage } from '../pages/loginPage';
import { ENV } from '../../config/env';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
    await page.goto('/');
    
    const loginPage = new LoginPage(page);
    await loginPage.logIn();

    //There is no loads, so URL is enough to wait for
    await page.waitForURL(ENV.baseUrl + '/inventory.html');

    await page.context().storageState({ path: authFile });
});