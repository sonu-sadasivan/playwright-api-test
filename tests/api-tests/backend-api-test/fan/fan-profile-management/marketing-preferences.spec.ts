import { test, expect } from '../../base';
import { withoutKeys } from '../../../../../utils/json/jsonUtils'
import { collectUrl } from '../../../../../utils/urlCollector';

import fanUpdateMarketingPreferenceRequest from '../../../../../fixtures/backend-api/fan/profile-management/fanGetMarketingPreferencesv1.expected.json'

const expectedGetMarketingPreferencesPath = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/profile-management/fanGetMarketingPreferencesv1.expected.json'
);


import * as dotenv from 'dotenv';
import { getToken } from '../../../../../utils/accessToken';
import { apiCall } from '../../../../../utils/apiClient';
import { readJsonFile } from '../../../../../utils/fileReader';
import { updateResponse, verifyFullJson } from '../../../../../utils/playwright/playwright-assertion';
import path from 'path';
dotenv.config();

test.describe('Fan Marekting preferences endpoints @test1', () => {
  test('Fan Get marketing preferences endpoint @regression', async ({ request }) => {
    const uri = '/profile/marketingPreference';
    const token = getToken();
    const expectedFilePath = expectedGetMarketingPreferencesPath;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        fanCode : 78118696
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);
    verifyFullJson(actual,expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Set marketing preferences endpoint @regression', async ({ request }) => {
    const uri = '/profile/marketingPreference';
    const token = getToken();

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'PUT',
      expectedStatus: 200,
      auth: true,
      data: fanUpdateMarketingPreferenceRequest
    });
  });
});