import { Page } from '@playwright/test';
import { HeaderComponent } from '../components/headerComponent';
import { FooterComponent } from '../components/footerComponent';

export class BasePage {
  readonly header: HeaderComponent;
  readonly footer: FooterComponent;

  constructor(protected readonly page: Page) {
    this.header = new HeaderComponent(page);
    this.footer = new FooterComponent(page);
  }
}
