import { defineConfig, devices } from '@playwright/test';

import * as dotenv from 'dotenv';
dotenv.config();

const ts = new Date()
  .toISOString()
  .replace(/[:.]/g, '-')        // replace colon & dot (Windows-safe)
  .replace('T', '_')            // optional: T -> _
  .slice(0, 19);


export default defineConfig({
  testDir: './tests/api-tests/backend-api-test/fan/',
  // testDir: './tests/api-tests/site-core-tests/',
  globalSetup: './global-setup-2.ts',
  globalTeardown: './global-teardown.ts',
  timeout: 30 * 1000,
  retries: 0,
  reporter: [
    ['html', {
      outputFolder: `playwright-report/temp/playwright-report-${ts}`, // <— unique per run
      open: 'never'                            // 'always' | 'never' | 'on-failure'
    }]],

  use: {
    headless: false,
    baseURL: process.env.BASE_URL,
    screenshot: 'on',                // Capture screenshots on failure
    video: 'retain-on-failure',      // Record video only when failed
  }
});