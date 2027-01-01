import { test, expect } from '../fixtures';
import AxeBuilder from '@axe-core/playwright';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

async function scan(page: import('@playwright/test').Page, testInfo: import('@playwright/test').TestInfo, name: string) {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  await testInfo.attach(`${name}-axe-violations.json`, {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });
  return results.violations;
}

test.describe('Accessibility @a11y', () => {
  // A11Y-02: the three icon-only "go" links on the home page have no accessible name (link-name, serious).
  // The test is marked test.fail so the suite stays green while the defect is visible, and it flips
  // to "unexpectedly passed" the day the portal names those links.
  test('the home page has no WCAG A or AA violations @a11y', async ({ page, homePage }, testInfo) => {
    test.fail(true, 'A11Y-02: link-name (serious) x3 on the home page');
    testInfo.annotations.push({ type: 'finding', description: 'A11Y-02' });
    await homePage.goto();
    const violations = await scan(page, testInfo, 'home');

    expect(violations.map((v) => `${v.id} (${v.impact}) x${v.nodes.length}`)).toEqual([]);
  });

  // A11Y-03: six elements on the services page fail WCAG AA colour contrast.
  test('the services page has no WCAG A or AA violations @a11y', async ({ page, servicesPage }, testInfo) => {
    test.fail(true, 'A11Y-03: color-contrast (serious) x6 on the services page');
    testInfo.annotations.push({ type: 'finding', description: 'A11Y-03' });
    await servicesPage.goto();
    const violations = await scan(page, testInfo, 'services');

    expect(violations.map((v) => `${v.id} (${v.impact}) x${v.nodes.length}`)).toEqual([]);
  });

  // A11Y-01: the confirm checkbox on the booking form has no label (critical).
  test('the booking form has no WCAG A or AA violations @a11y', async ({ page, bookPage }, testInfo) => {
    test.fail(true, 'A11Y-01: label (critical) x1 on the booking form');
    testInfo.annotations.push({ type: 'finding', description: 'A11Y-01' });
    await bookPage.goto('passport-renewal');
    const violations = await scan(page, testInfo, 'book');

    expect(violations.map((v) => `${v.id} (${v.impact}) x${v.nodes.length}`)).toEqual([]);
  });

  test('the service centres list has no WCAG A or AA violations @a11y', async ({ page, centresPage }, testInfo) => {
    await centresPage.goto();
    await expect(centresPage.list).toBeVisible();
    const violations = await scan(page, testInfo, 'centres');

    expect(violations.map((v) => `${v.id} (${v.impact}) x${v.nodes.length}`)).toEqual([]);
  });
});
