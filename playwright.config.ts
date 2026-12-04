import fs from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

const LOCAL_CHROME_PATH =
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const useInstalledChrome =
  !process.env.CI && fs.existsSync(LOCAL_CHROME_PATH);

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:3100',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        ...(useInstalledChrome ? { channel: 'chrome' } : {}),
      },
    },
  ],
  webServer: {
    command: 'npm run start -- -p 3100',
    url: 'http://127.0.0.1:3100/es',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
