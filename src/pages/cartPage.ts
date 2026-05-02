import { ItemComponent } from '../components/itemComponent';
import { BasePage } from './basePage';

export class CartPage extends BasePage {
  get checkoutButton() {
    return this.page.locator('button#checkout');
  }

  get continueShoppingButton() {
    return this.page.locator('button#continue-shopping');
  }

  get cartItems() {
    return this.page.getByTestId('inventory-item');
  }

  async getItem(itemNumber: number) {
    return new ItemComponent(this.cartItems.nth(itemNumber - 1));
  }
}
