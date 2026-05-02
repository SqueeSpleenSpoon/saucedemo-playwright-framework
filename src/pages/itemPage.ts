import { BasePage } from './basePage';

export class ItemPage extends BasePage {
  get addToCartButton() {
    return this.page.getByTestId('add-to-cart');
  }

  get removeButton() {
    return this.page.getByTestId('remove');
  }

  get backToProductsButton() {
    return this.page.getByTestId('back-to-products');
  }

  get price() {
    return this.page.locator('div.inventory_details_price');
  }

  get description() {
    return this.page.getByTestId('inventory-item-desc');
  }

  get name() {
    return this.page.getByTestId('inventory-item-name');
  }
}
