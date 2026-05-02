import { Locator, Page } from '@playwright/test';

export class FooterComponent {
  readonly root: Locator;

  constructor(private readonly page: Page) {
    this.root = page.locator('.footer');
  }

  get description() {
    return this.root.locator('.footer_copy');
  }

  get twitter() {
    return this.root.getByTestId('social-twitter');
  }

  get facebook() {
    return this.root.getByTestId('social-facebook');
  }

  get linkedin() {
    return this.root.getByTestId('social-linkedin');
  }
}
