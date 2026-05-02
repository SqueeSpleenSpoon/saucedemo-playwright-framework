import { ENV } from '../../config/env';
import { expect, test } from '../fixtures/pagesFixture';

test.describe('LogIn Page', () => {
  test('Positive LogIn', async ({ page, loginPage, mainPage }) => {
    await page.goto('/');

    await loginPage.logIn();

    await expect(mainPage.header.title).toBeVisible();
  });

  test('Locked LogIn', async ({ page, loginPage }) => {
    await page.goto('/');

    await loginPage.logIn(ENV.lockedLogin);

    await expect(loginPage.error).toContainText('Sorry, this user has been locked out');
  });
});
