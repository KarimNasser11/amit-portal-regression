import type { Locator, Page } from '@playwright/test';

export class CentresPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly list: Locator;
  readonly alert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { level: 1 });
    this.list = page.getByRole('list', { name: 'Service centres' });
    this.alert = page.getByRole('alert');
  }

  async goto(): Promise<void> {
    await this.page.goto('/centres');
  }
}
