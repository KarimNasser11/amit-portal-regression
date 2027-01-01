import { test, expect } from '../fixtures';
import { buildCitizen } from '../data/citizen.factory';

test.describe('Booking form', () => {
  test('a citizen books an appointment and sees the confirmation @smoke', async ({ bookPage, page }) => {
    const citizen = buildCitizen();

    await test.step('open the form with a service preselected', async () => {
      await bookPage.goto('passport-renewal');
      await expect(bookPage.heading).toContainText(/book/i);
    });

    await test.step('fill the form with generated data', async () => {
      await bookPage.fill(citizen);
      await page.getByLabel('National ID number').fill('29001011234567');
      await page.getByLabel('Morning (09:00 to 12:00)').check();
      // The portal's confirm checkbox has no <label for> and no aria-label (finding A11Y-01),
      // so it is the only checkbox on the page and is addressed by its role.
      await page.getByRole('checkbox').check();
    });

    await test.step('submit and read the confirmation', async () => {
      await bookPage.submit.click();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Appointment request received');
      await expect(page.getByTestId('booking-reference')).toHaveText(/^[A-Z0-9-]+$/);
      await expect(page.getByText('Service: Renew a passport')).toBeVisible();
    });
  });

  test('a missing national ID shows an alert and keeps the citizen on the form', async ({ bookPage, page }) => {
    await bookPage.goto('passport-renewal');
    await bookPage.fill(buildCitizen());

    await test.step('submit without a national ID', async () => {
      // The portal's confirm checkbox has no <label for> and no aria-label (finding A11Y-01),
      // so it is the only checkbox on the page and is addressed by its role.
      await page.getByRole('checkbox').check();
      await bookPage.submit.click();
    });

    await test.step('an alert names the missing field', async () => {
      await expect(page.getByRole('alert')).toContainText('Enter your national ID number');
    });
  });
});
