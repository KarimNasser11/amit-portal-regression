import { test, expect } from '../fixtures';

test.describe('Visual regression @visual', () => {
  test('the home page looks the same as its baseline @visual', async ({ page, homePage }) => {
    await homePage.goto();

    await expect(page).toHaveScreenshot('home-full.png', {
      fullPage: true,
      mask: [page.getByTestId('today-date')],
    });
  });

  test('the site header looks the same as its baseline @visual', async ({ page, homePage, navBar }) => {
    await homePage.goto();

    await expect(navBar.root).toHaveScreenshot('site-header.png');
  });
});
