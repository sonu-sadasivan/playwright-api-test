import { expect, test } from '../../base';

const expectedOpenAccountFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/open-and-free-accounts/fanOpenAccountsv1.expected.json'
);

const expectedFreeAccountFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/open-and-free-accounts/fanFreeAccountsv1.expected.json'
);

import * as dotenv from 'dotenv';
import path from 'path';
import { getToken } from '../../../../../utils/accessToken';
import { apiCall } from '../../../../../utils/apiClient';
import { readJsonFile } from '../../../../../utils/fileReader';
import { updateResponse, verifyFullJson } from '../../../../../utils/playwright/playwright-assertion';
dotenv.config();

test.describe('Fan Open and Free endpoints @test1', () => {
  test('Fan Open account endpoint @regression', async ({ request }) => {
    const uri = '/accounts';
    const token = getToken();
    const expectedFilePath = expectedOpenAccountFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    expect(actual.title).toBe("JOIN THE TEAM");
    expect(actual.subText).toBe("Create an account to unlock exclusive content and more, giving you unrivalled access to the England teams");

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Free account endpoint @regression', async ({ request }) => {
    const uri = '/accounts';
    const token = getToken();
    const expectedFilePath = expectedFreeAccountFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    expect(actual.title).toBe("Izak Kallumpram");
    expect(actual.subText).toBe("");

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

})