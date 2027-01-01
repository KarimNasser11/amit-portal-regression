import type { Locator, Page } from '@playwright/test';
import type { Citizen } from '../data/citizen.factory';

export class BookPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly fullName: Locator;
  readonly email: Locator;
  readonly phone: Locator;
  readonly service: Locator;
  readonly submit: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { level: 1 });
    this.fullName = page.getByLabel('Full name');
    this.email = page.getByLabel('Email');
    this.phone = page.getByLabel('Phone');
    this.service = page.getByLabel('Service');
    this.submit = page.getByRole('button', { name: 'Send request' });
  }

  async goto(service?: string): Promise<void> {
    await this.page.goto(service ? `/book?service=${service}` : '/book');
  }

  async fill(citizen: Citizen): Promise<void> {
    await this.fullName.fill(citizen.fullName);
    await this.email.fill(citizen.email);
    await this.phone.fill(citizen.phone);
  }
}
