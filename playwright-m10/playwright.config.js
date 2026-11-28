import { defineConfig, devices } from '@playwright/test';
import { SAUCE_ORIGIN } from './support/auth-state.js';

const mobileSpecs = '**/*.mobile.spec.js';
const TEST_TIMEOUT_MS = 60_000;
const ASSERTION_TIMEOUT_MS = 10_000;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 4,
  timeout: TEST_TIMEOUT_MS,
  expect: { timeout: ASSERTION_TIMEOUT_MS },
  globalSetup: './support/global-setup.js',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: SAUCE_ORIGIN,
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', testIgnore: mobileSpecs, use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', testIgnore: mobileSpecs, use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', testIgnore: mobileSpecs, use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chromium', testMatch: mobileSpecs, use: { ...devices['Pixel 7'] } },
  ],
});
