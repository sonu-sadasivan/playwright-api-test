import { test as base, TestInfo } from '@playwright/test';

import {
  CreateAccountPage,
} from './models';

type MyFixtures = {
  createAccountPage: CreateAccountPage;
};

const red = '\x1b[31m';
const reset = '\x1b[0m';
const baseUrl = process.env.BASE_URL || '';

export const test = base.extend<MyFixtures>({
  page: async ({ page }, use, testInfo: TestInfo) => {
    await use(page);
  },
  createAccountPage: async({page}, use) =>{
    page.goto(baseUrl,{ waitUntil: 'domcontentloaded'});
    await page.waitForResponse(res => res.url().includes('/v2/track') && res.status() === 200)
    const createAccountPage = new CreateAccountPage(page);

    await use(createAccountPage);
  }
});
export { expect } from '@playwright/test';