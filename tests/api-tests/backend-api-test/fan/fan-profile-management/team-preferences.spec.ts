import { test, expect } from '../../base';
import { withoutKeys } from '../../../../../utils/json/jsonUtils'
import { collectUrl } from '../../../../../utils/urlCollector';
import fanUpdateTeamPreferenceRequest from '../../../../../fixtures/backend-api/fan/profile-management/fanUpdateTeamPreferences.request.json'

const expectedTeamPreferencesFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/profile-management/fanGetTeamPreferencesv1.expected.json'
);

import * as dotenv from 'dotenv';
import { getToken } from '../../../../../utils/accessToken';
import { apiCall } from '../../../../../utils/apiClient';
import { readJsonFile } from '../../../../../utils/fileReader';
import { updateResponse, verifyFullJson } from '../../../../../utils/playwright/playwright-assertion';
import path from 'path';
dotenv.config();

test.describe('Fan Team preferences endpoints @test1', () => {
  test('Fan Get Team preferences endpoint @regression', async ({ request }) => {
    const uri = '/profile/78118628/view';
    const token = getToken();
    const expectedFilePath = expectedTeamPreferencesFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);
    verifyFullJson(actual,expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Set Team preferences endpoint @regression', async ({ request }) => {
    const uri = '/profile/78118628/teamPreferences';
    const token = getToken();

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'PUT',
      expectedStatus: 200,
      auth: true,
      data: fanUpdateTeamPreferenceRequest
    });
  });
});