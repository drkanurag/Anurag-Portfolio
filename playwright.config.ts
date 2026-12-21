import { defineConfig } from '@playwright/test';

const basePath = process.env.PLAYWRIGHT_BASE_PATH ?? '/';
const baseURL = new URL(basePath, 'http://127.0.0.1:4173').href;

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
