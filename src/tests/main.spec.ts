import { expect, test } from '../fixtures/pagesFixture';

test.describe('Main Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html');
  });

  test('Items are displayed', async ({ mainPage }) => {
    const itemsCount = await mainPage.cartItems.count();
    expect(itemsCount).toBe(6);
  });

  test('Price sorting', async ({ mainPage }) => {
    await mainPage.sort.selectOption('Price (low to high)');

    const prices = [];

    for (let i = 0; i < (await mainPage.cartItems.count()); i++) {
      const item = await mainPage.getItem(i + 1);
      const itemData = await item.getMainPageData();
      prices.push(Number(itemData.price?.replace('$', '')));
    }

    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sortedPrices);
  });
});
