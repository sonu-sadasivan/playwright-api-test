import { test, expect } from '../../base';
import { withoutKeys } from '../../../../../utils/json/jsonUtils'
import { collectUrl } from '../../../../../utils/urlCollector';
import expectedHomeLayoutAnonymousUser from '../../../../../fixtures/backend-api/fan/home-layout/fanHomeLayoutAnonymousUser.json'
import expectedHomeLayoutAuthorisedUser from '../../../../../fixtures/backend-api/fan/home-layout/fanHomeLayoutAuthorisedUser.json'

const expectedHomeLayoutAnonymousUserFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/home-layout/fanHomeLayoutAnonymousUser.json'
);

const expectedHomeLayoutAuthorisedUserFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/home-layout/fanHomeLayoutAuthorisedUser.json'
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

test.describe('Fan Home layout endpoints @test1', () => {
  test('Fan Home layout anonymous user (unauthorised) user endpoint @regression', async ({ request }) => {
    const uri = '/home/layout';
    const token = getToken();
    const expectedFilePath = expectedHomeLayoutAnonymousUserFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: { 'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}` }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);
    expect(actual.name).toBe("home");
    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Home layout authorised user endpoint @regression', async ({ request }) => {
    const uri = '/home/layout';
    const token = getToken();
    const expectedFilePath = expectedHomeLayoutAuthorisedUserFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      auth: true,
      expectedStatus: 200,
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);
    expect(actual.name).toBe("home");
    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
    const json = JSON.stringify(actual);
  });
})