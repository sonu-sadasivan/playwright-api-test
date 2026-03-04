// test/base.ts
import { test as base } from '@playwright/test';
import { flushUrlsToDisk } from '../../../utils/urlCollector';

export const test = base;

test.afterAll(() => {
  flushUrlsToDisk();
});

export { expect } from '@playwright/test';
export { request } from '@playwright/test';
export { APIRequestContext } from '@playwright/test';
export { APIResponse } from '@playwright/test';
