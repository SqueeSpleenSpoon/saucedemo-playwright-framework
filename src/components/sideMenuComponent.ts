import { Locator } from '@playwright/test';

export class SideMenuComponent {
  readonly root: Locator;

  constructor(headerRoot: Locator) {
    this.root = headerRoot.locator('#menu_button_container');
  }

  get allItems() {
    return this.root.locator('nav a', { hasText: 'All Items' });
  }

  get about() {
    return this.root.locator('nav a', { hasText: 'About' });
  }

  get logOut() {
    return this.root.locator('nav a', { hasText: 'Logout' });
  }

  get resrtAppState() {
    return this.root.locator('nav a', { hasText: 'Reset App State' });
  }
}
