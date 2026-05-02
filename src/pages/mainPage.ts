import { ItemComponent } from '../components/itemComponent';
import { BasePage } from './basePage';

export class MainPage extends BasePage {
  get sort() {
    return this.page.locator('select.product_sort_container');
  }

  get cartItems() {
    return this.page.getByTestId('inventory-item');
  }

  async getItem(itemNumber: number) {
    return new ItemComponent(this.cartItems.nth(itemNumber - 1));
  }
}
