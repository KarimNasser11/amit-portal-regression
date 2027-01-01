import { defineConfig, devices } from '@playwright/test';

const ENVIRONMENTS: Record<string, { baseURL: string }> = {
  local: { baseURL: 'http://localhost:3100' },
};

const envName = process.env.TEST_ENV ?? 'local';
const environment = ENVIRONMENTS[envName];
if (!environment) {
  throw new Error(`Unknown TEST_ENV "${envName}". Use one of: ${Object.keys(ENVIRONMENTS).join(', ')}.`);
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01 } },
  use: {
    baseURL: environment.baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'], channel: 'chrome' } },
    { name: 'mobile-safari', use: { ...devices['iPhone 13'] } },
  ],
});
