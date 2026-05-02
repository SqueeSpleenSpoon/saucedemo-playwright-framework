import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { MainPage } from '../pages/mainPage';
import { CartPage } from '../pages/cartPage';
import { ItemPage } from '../pages/itemPage';

type PageFixtures = {
  loginPage: LoginPage;
  mainPage: MainPage;
  cartPage: CartPage;
  itemPage: ItemPage;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  mainPage: async ({ page }, use) => {
    await use(new MainPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  itemPage: async ({ page }, use) => {
    await use(new ItemPage(page));
  },
});

export { expect } from '@playwright/test';
