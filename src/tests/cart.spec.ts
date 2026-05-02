import { expect, test } from '../fixtures/pagesFixture';

test.describe('Cart Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html');
  });

  test('Display added item and remove it from cart', async ({ page, cartPage, mainPage }) => {
    await (await mainPage.getItem(1)).addToCartButton.click();
    await mainPage.header.shoppingCartButton.click();

    const cartItem = await cartPage.getItem(1);
    await expect(cartItem.name).toHaveText('Sauce Labs Backpack');
    await expect(cartItem.price).toHaveText('$29.99');
    await expect(cartItem.quantity).toHaveText('1');

    await cartItem.removeButton.click();
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.header.shoppingCartCounter).not.toBeVisible();
  });

  test('Continue shopping from cart page', async ({ mainPage, cartPage }) => {
    const mainPageItem = await mainPage.getItem(1);
    await mainPageItem.addToCartButton.click();
    await cartPage.header.shoppingCartButton.click();
    await cartPage.continueShoppingButton.click();

    await expect(mainPageItem.removeButton).toBeVisible();
  });

  test('Go to checkout from cart page', async ({ mainPage, cartPage, page }) => {
    const mainPageItem = await mainPage.getItem(1);
    await mainPageItem.addToCartButton.click();

    await cartPage.header.shoppingCartButton.click();
    await cartPage.checkoutButton.click();

    await expect(page).toHaveURL(/.*\/checkout-step-one\.html/);
  });
});