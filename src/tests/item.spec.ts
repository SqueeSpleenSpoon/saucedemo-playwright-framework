import { expect, test } from '../fixtures/pagesFixture';

test.describe('Item Page', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/inventory.html');
    });

    test('Add/Remove to cart', async ({ itemPage, mainPage }) => {
        (await mainPage.getItem(1)).name.click();
        await itemPage.addToCartButton.click();

        expect(await itemPage.removeButton.isEnabled());
        expect(await itemPage.header.shoppingCartCounter.textContent() === '1');

        await itemPage.removeButton.click();

        await expect(itemPage.removeButton).not.toBeVisible();
        await expect(itemPage.header.shoppingCartCounter).not.toBeVisible();
    });

    test('Displaying item info', async ({ itemPage, mainPage}) => {
        (await mainPage.getItem(3)).name.click();

        const expected = {
            price: '$15.99',
            name: 'Sauce Labs Bolt T-Shirt',
            description: 'Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.'
        }

        await expect(itemPage.price).toHaveText(expected.price);
        await expect(itemPage.name).toHaveText(expected.name);
        await expect(itemPage.description).toHaveText(expected.description);
    });
});