import type { Locator, Page } from '@playwright/test';

export class ServicesPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly serviceLinks: Locator;
  readonly categories: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { level: 1 });
    this.serviceLinks = page.getByRole('main').getByRole('link');
    this.categories = page.getByRole('heading', { level: 2 });
  }

  async goto(): Promise<void> {
    await this.page.goto('/services');
  }

  async openService(slug: string): Promise<void> {
    await this.page.goto(`/services/${slug}`);
  }
}
