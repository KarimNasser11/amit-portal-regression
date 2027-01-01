import { test, expect } from '../fixtures';

test.describe('Services', () => {
  test('the services page lists every service and opens one @smoke', async ({ servicesPage, page }) => {
    await test.step('open the services page', async () => {
      await servicesPage.goto();
    });

    await test.step('the heading and at least six services are listed', async () => {
      await expect(servicesPage.heading).toHaveText('Services');
      expect(await servicesPage.serviceLinks.count()).toBeGreaterThanOrEqual(6);
    });

    await test.step('a service detail page opens with its own heading', async () => {
      await servicesPage.openService('passport-renewal');
      await expect(page.getByRole('heading', { level: 1 })).toContainText(/passport/i);
    });
  });

  test('an unknown page shows the not-found page @smoke', async ({ page }) => {
    const response = await page.goto('/no-such-page');

    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/not found/i);
  });
});
