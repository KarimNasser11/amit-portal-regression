import { test, expect } from '../fixtures';

const BREAKPOINT = 880; // @media (min-width: 880px) in public/css/portal.css

test.describe('Responsive navigation @responsive', () => {
  test('one pixel below the breakpoint the links hide behind the Menu button @responsive', async ({ page, homePage, navBar }) => {
    test.skip((page.viewportSize()?.width ?? 0) < BREAKPOINT, 'a desktop project drives this check; the mobile projects run the next test');

    await page.setViewportSize({ width: BREAKPOINT - 1, height: 900 });
    await homePage.goto();

    await expect(navBar.menuButton).toBeVisible();
    await expect(navBar.servicesLink).toBeHidden();
  });

  test('exactly at the breakpoint the links are visible and the Menu button is gone @responsive', async ({ page, homePage, navBar }) => {
    test.skip((page.viewportSize()?.width ?? 0) < BREAKPOINT, 'only a desktop project can show the 880px layout');

    await page.setViewportSize({ width: BREAKPOINT, height: 900 });
    await homePage.goto();

    await expect(navBar.servicesLink).toBeVisible();
    await expect(navBar.menuButton).toBeHidden();
  });

  test('the mobile projects get the mobile layout with a working Menu button @responsive', async ({ page, homePage, navBar }) => {
    test.skip((page.viewportSize()?.width ?? 0) >= BREAKPOINT, 'the desktop projects run the two breakpoint tests instead');

    await homePage.goto();
    await expect(navBar.menuButton).toBeVisible();

    await navBar.menuButton.click();
    await expect(navBar.servicesLink).toBeVisible();
  });
});
