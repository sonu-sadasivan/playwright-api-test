import { test, expect } from '../../base';
import { withoutKeys } from '../../../../../utils/json/jsonUtils'
import { collectUrl } from '../../../../../utils/urlCollector';

const expectedVideosAuthzFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/watch-tab/fanVerticalVideosAuthzv1.expected.json'
);

const expectedVideosSubkyFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/watch-tab/fanVerticalVideosSubkyv1.expected.json'
);

import * as dotenv from 'dotenv';
import { getToken } from '../../../../../utils/accessToken';
import { apiCall } from '../../../../../utils/apiClient';
import { pretty, toProperJson } from '../../../../../utils/stringFormatter';
import { buildUrl } from '../../../../../utils/urlBuilder';
import { readJsonFile } from '../../../../../utils/fileReader';
import { updateResponse, verifyFullJson } from '../../../../../utils/playwright/playwright-assertion';
import path from 'path';
dotenv.config();

test.describe('Fan Watch tab endpoints @test1', () => {
  test('Fan Vertical video subky endpoint @regression', async ({ request }) => {
    const uri = '/videos';
    const token = getToken();
    const expectedFilePath = expectedVideosSubkyFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`,
        view: 'watch'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    expect(actual.name).toBe("watch");
    expect(Array.isArray(actual.rows)).toBeTruthy();
    expect(actual.rows.length).toBeGreaterThan(0);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

  });

  test('Fan Vertical video authz endpoint @regression', async ({ request }) => {
    const uri = '/videos';
    const token = getToken();
    const expectedFilePath = expectedVideosAuthzFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        view: 'watch'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);
    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

    expect(actual.name).toBe("watch");
    expect(Array.isArray(actual.rows)).toBeTruthy();
    expect(actual.rows.length).toBeGreaterThan(0);

  });

})