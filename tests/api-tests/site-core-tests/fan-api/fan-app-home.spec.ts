import { test, expect } from '../base';
import { withoutKeys } from '../../../../utils/json/jsonUtils'
import expectedFanAppHomePlaceHolderJss from '../../../../fixtures/site-core/fan/headerComponentFixturesv1.expected.json'
import expectedFanAppHomeRenderJssv1 from '../../../../fixtures/site-core/fan/fanAppHomeRenderJssv1.expected.json'

const expectedFanAppHomePlaceHolderJssFile = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/headerComponentFixturesv1.expected.json'
);
const expectedFanAppHomeRenderJssv1File = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/fanAppHomeRenderJssv1.expected.json'
);


import * as dotenv from 'dotenv';
import { buildUri, buildUrl } from '../../../../utils/urlBuilder';
import { readJsonFile } from '../../../../utils/fileReader';
import { updateResponse, verifyFullJson } from '../../../../utils/playwright/playwright-assertion';
import path from 'path';
import { apiCall } from '../../../../utils/apiClient';
dotenv.config();

test.describe('Fan App Home site core endpoints', () => {
  test('Fan App Home - placeholder jss endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_FANAPPHOME_PLACEHOLDER_JSS!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `fanAppHome`,
      placeholderName: `main`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedFanAppHomePlaceHolderJssFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.SC_DOMAIN!}${fullUri}`,
      method: 'GET',
      expectedStatus: 200,
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);
    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan App Home - render jss endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_FANAPPHOME_RENDER_JSS!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `fanAppHome`,
      placeholderName: `main`,
      sc_lang: `en`,
    });
    
    const expectedFilePath = expectedFanAppHomeRenderJssv1File;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.SC_DOMAIN!}${fullUri}`,
      method: 'GET',
      expectedStatus: 200,
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);
    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

    // const cleanActual = withoutKeys(actual, ['visitorIdentificationTimestamp']);
    // const cleanExpected = withoutKeys(expectedFanAppHomeRenderJssv1, ['visitorIdentificationTimestamp']);
    // expect(cleanActual).toEqual(cleanExpected);
  });
})