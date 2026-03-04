import { test, expect } from '../../base';
import { withoutKeys } from '../../../../../utils/json/jsonUtils'
import { collectUrl } from '../../../../../utils/urlCollector';
import expectedRefreshMatchdayAuthorisedUser from '../../../../../fixtures/backend-api/fan/refresh-matchday/fanRefreshMatchdayAuthroisedv1.expected.json'
import expectedRefreshMatchdayUnauthorisedUser from '../../../../../fixtures/backend-api/fan/refresh-matchday/fanRefreshMatchdayUnauthroisedv1.expected.json'

const expectedRefreshMatchdayAuthorisedUserFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/refresh-matchday/fanRefreshMatchdayAuthroisedv1.expected.json'
);

const expectedRefreshMatchdayUnauthorisedUserFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/refresh-matchday/fanRefreshMatchdayUnauthroisedv1.expected.json'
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

test.describe('Fan refresh matchday endpoints @test1', () => {
  test('Fan refresh matchday anonymous user (unauthorised user) endpoint @regression', async ({ request }) => {
    const uri = '/headers/refresh-matchday';
    const token = getToken();
    const expectedFilePath = expectedRefreshMatchdayUnauthorisedUserFile;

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
    expect(actual.type).toBe("matchday_header");
    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan refresh matchday authorised user endpoint @regression', async ({ request }) => {
    const uri = '/headers/refresh-matchday';
    const token = getToken();
    const expectedFilePath = expectedRefreshMatchdayAuthorisedUserFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);
    expect(actual.type).toBe("matchday_header");
    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });
})