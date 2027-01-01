import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { ServicesPage } from '../pages/services.page';
import { BookPage } from '../pages/book.page';
import { CentresPage } from '../pages/centres.page';
import { NavBar } from '../components/nav-bar';

type Fixtures = {
  homePage: HomePage;
  servicesPage: ServicesPage;
  bookPage: BookPage;
  centresPage: CentresPage;
  navBar: NavBar;
};

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  servicesPage: async ({ page }, use) => use(new ServicesPage(page)),
  bookPage: async ({ page }, use) => use(new BookPage(page)),
  centresPage: async ({ page }, use) => use(new CentresPage(page)),
  navBar: async ({ page }, use) => use(new NavBar(page)),
});

export { expect };
