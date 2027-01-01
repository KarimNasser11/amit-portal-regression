import { test, expect } from '../fixtures';

test.describe('Home page', () => {
  test('the home page shows its heading and the four navigation links @smoke', async ({ page, homePage, navBar }) => {
    await test.step('open the home page', async () => {
      await homePage.goto();
    });

    await test.step('the heading names the service', async () => {
      await expect(homePage.heading).toHaveText('Government services, in one place');
    });

    await test.step('the desktop navigation shows every section', async () => {
      test.skip((page.viewportSize()?.width ?? 0) < 880, 'the links sit behind the Menu button below the 880px breakpoint');
      await expect(navBar.homeLink).toBeVisible();
      await expect(navBar.servicesLink).toBeVisible();
      await expect(navBar.centresLink).toBeVisible();
      await expect(navBar.bookLink).toBeVisible();
    });
  });

  test('a keyboard user can skip straight to the main content @smoke', async ({ page, homePage }) => {
    await homePage.goto();

    await page.keyboard.press('Tab');

    await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
  });
});
