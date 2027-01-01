import { test, expect } from '../fixtures';

const CENTRES_URL = '**/api/centres';

test.describe('Service centres network states @network', () => {
  test('an empty response shows the empty message @network', async ({ page, centresPage }) => {
    await page.route(CENTRES_URL, (route) =>
      route.request().method() === 'GET' ? route.fulfill({ json: [] }) : route.continue(),
    );

    await centresPage.goto();

    await expect(page.locator('#centres-empty')).toBeVisible();
  });

  test('a server error shows the alert with its message @network', async ({ page, centresPage }) => {
    await page.route(CENTRES_URL, (route) =>
      route.request().method() === 'GET' ? route.fulfill({ status: 500, json: { error: 'SERVER_ERROR' } }) : route.continue(),
    );

    await centresPage.goto();

    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page.getByRole('alert')).toContainText(/could not|try again|problem/i);
  });

  test('a network failure shows the same error state @network', async ({ page, centresPage }) => {
    await page.route(CENTRES_URL, (route) => (route.request().method() === 'GET' ? route.abort('failed') : route.continue()));

    await centresPage.goto();

    await expect(page.getByRole('alert')).toBeVisible();
  });

  test('a slow response shows the loading state before the list @network', async ({ page, centresPage }) => {
    await page.route(CENTRES_URL, async (route) => {
      if (route.request().method() !== 'GET') return route.continue();
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return route.continue();
    });

    await centresPage.goto();

    await expect(page.locator('#centres-loading')).toBeVisible();
    await expect(centresPage.list).toBeVisible();
  });

  test('the real API fills the list with centres @network', async ({ centresPage }) => {
    await centresPage.goto();

    await expect(centresPage.list.getByRole('listitem').first()).toContainText(/Service Centre/);
  });
});
