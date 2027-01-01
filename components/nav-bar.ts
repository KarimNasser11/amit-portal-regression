import type { Locator, Page } from '@playwright/test';

export class NavBar {
  readonly root: Locator;
  readonly homeLink: Locator;
  readonly servicesLink: Locator;
  readonly centresLink: Locator;
  readonly bookLink: Locator;
  readonly menuButton: Locator;

  constructor(page: Page) {
    this.root = page.getByRole('banner');
    this.homeLink = this.root.getByRole('link', { name: 'Home' });
    this.servicesLink = this.root.getByRole('link', { name: 'Services' });
    this.centresLink = this.root.getByRole('link', { name: 'Service centres' });
    this.bookLink = this.root.getByRole('link', { name: 'Book an appointment' });
    this.menuButton = this.root.getByRole('button', { name: 'Menu' });
  }
}
