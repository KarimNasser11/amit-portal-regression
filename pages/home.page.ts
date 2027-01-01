import type { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly heading: Locator;
  readonly servicesLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { level: 1 });
    this.servicesLink = page.getByRole('main').getByRole('link', { name: /services/i }).first();
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }
}
