import { Locator } from '@playwright/test';

export class ItemComponent {
  constructor(private readonly root: Locator) {}

  get name() {
    return this.root.locator('.inventory_item_name');
  }

  get quantity() {
    return this.root.locator('.cart_quantity');
  }

  get description() {
    return this.root.locator('.inventory_item_desc');
  }

  get price() {
    return this.root.locator('.inventory_item_price');
  }

  get removeButton() {
    return this.root.getByRole('button', { name: 'Remove' });
  }

  get addToCartButton() {
    return this.root.getByRole('button', { name: 'Add to cart' });
  }

  get image() {
    return this.root.locator('img.inventory_item_img');
  }

  async getCartData(): Promise<CartItemData> {
    return {
      name: await this.name.textContent(),
      price: await this.price.textContent(),
      quantity: await this.quantity.textContent(),
    };
  }

  async getMainPageData(): Promise<CartItemData> {
    return {
      name: await this.name.textContent(),
      price: await this.price.textContent(),
      description: await this.description.textContent(),
    };
  }
}

export interface CartItemData {
  name: string | null;
  price: string | null;
  quantity?: string | null;
  description?: string | null;
}
