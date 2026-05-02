import { Locator, Page } from '@playwright/test';
import { SideMenuComponent } from './sideMenuComponent';
export class HeaderComponent {
  readonly root: Locator;

  constructor(private readonly page: Page) {
    this.root = page.locator('.header_container');
  }

  get sideMenuButton() {
    return this.root.locator('button#react-burger-menu-btn');
  }

  get shoppingCartButton() {
    return this.root.locator('a.shopping_cart_link');
  }

  get shoppingCartCounter() {
    return this.root.locator('a.shopping_cart_link span.shopping_cart_badge');
  }

  get title() {
    return this.root.locator('.app_logo');
  }

  async openSideMenu() {
    await this.sideMenuButton.click();
    return new SideMenuComponent(this.root.locator('div.bm-menu-wrap'));
  }
}
