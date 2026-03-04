import { test, expect } from '../../base';
import { withoutKeys } from '../../../../../utils/json/jsonUtils'
import { collectUrl } from '../../../../../utils/urlCollector';
import fanUpdatePostcodeRequest from '../../../../../fixtures/backend-api/fan/profile-management/fanUpdatePostcode.request.json'
import fanUpdateDateofbirthRequest from '../../../../../fixtures/backend-api/fan/profile-management/fanUpdateDateofbirth.request.json'

const expectedGetProfileDetailsFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/profile-management/fanGetProfileDetailsv1.expected.json'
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

test.describe('Fan Profile Details endpoints @test1', () => {
  test('Fan Get profile details endpoint @regression', async ({ request }) => {
    const uri = '/profile';
    const token = getToken();
    const expectedFilePath = expectedGetProfileDetailsFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);
    verifyFullJson(actual,expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan update postcode endpoint @regression', async ({ request }) => {
    const uri = '/profile/postcode';
    const token = getToken();

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'PUT',
      expectedStatus: 200,
      auth: true,
      data: fanUpdatePostcodeRequest
    });
  });

  test('Fan update date of birth endpoint @regression', async ({ request }) => {
    const uri = '/profile/dateofbirth';
    const token = getToken();

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'PUT',
      expectedStatus: 200,
      auth: true,
      data: fanUpdateDateofbirthRequest
    });
  });

  test('Fan check user exists endpoint @regression', async ({ request }) => {
    const uri = '/profile/78118696';
    const token = getToken();

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'HEAD',
      expectedStatus: 200,
      auth: true
    });
  });
});