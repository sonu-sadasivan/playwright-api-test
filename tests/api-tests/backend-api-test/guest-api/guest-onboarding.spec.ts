import { test, request, expect } from '@playwright/test';
import { withoutKeys } from '../../../../utils/json/jsonUtils'

const expectedWelcomeMainGuestFile = path.resolve(
  __dirname,
  '../../../../fixtures/backend-api/guest/guestWelcomev1.expected.json'
);

import * as dotenv from 'dotenv';
import { buildUrl } from '../../../../utils/urlBuilder';
import { readJsonFile } from '../../../../utils/fileReader';
import { updateResponse, verifyFullJson } from '../../../../utils/playwright/playwright-assertion';
import path from 'path';
dotenv.config();

test.describe('Guest Teams', () => {
  test('Guest Onboarding Teams endpoint', async ({ request }) => {
    const uri = '/onboarding/welcome';
    const fullUrl = buildUrl(process.env.API_DOMAIN!, `${process.env.GUEST_URI!}${uri}`, {
      'subscription-key': `${process.env.GUEST_SUBSCRIPTION_KEY!}`,
    });
    const expectedFilePath = expectedWelcomeMainGuestFile;

    const res = await request.get(fullUrl);

    expect(res.ok()).toBeTruthy();
    expect(res.status()).toBe(200);

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);
    verifyFullJson(actual,expected);
    updateResponse(actual, expectedFilePath);
  });

})