import { test, expect } from '../base';
import { withoutKeys } from '../../../../utils/json/jsonUtils'

const expectedProfileDetailContent1File = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/fanProfileDetailContent1.expected.json'
);

const expectedProfileDetailContent2File = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/fanProfileDetailContent2.expected.json'
);

const expectedUnnamedFile = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/fanUnnamedContent1.expected.json'
);

const expectedTeamHeaderFilterContent12File = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/fanTeamHeaderFilterFileContent12.expected.json'
);

const expectedTeamTabContent13File = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/fanTeamTabContent13File.expected.json'
);

const expectedTeamHeaderComponentContent1File = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/fanTeamHeaderComponentContent1File.expected.json'
);
const expectedHorizontalBrightCoveFile = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/fanHorizontalBrightCoveFile.expected.json'
);
const expectedWatchTabMainFile = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/fanWatchTabMainFile.expected.json'
);
const expectedFeaturedVideoComponentMainFile = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/fanFeaturedVideoComponentMainFile.expected.json'
);
const expectedCardImagesContent6TFile = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/fanCardImagesContent6File.expected.json'
);

// const expectedTFile = path.resolve(
//   __dirname,
//   '../../../../fixtures/site-core/fan/fanTFile.expected.json'
// );

import * as dotenv from 'dotenv';
import { buildUri, buildUrl } from '../../../../utils/urlBuilder';
import { readJsonFile } from '../../../../utils/fileReader';
import { updateResponse, verifyFullJson } from '../../../../utils/playwright/playwright-assertion';
import path from 'path';
import { apiCall } from '../../../../utils/apiClient';
dotenv.config();

test.describe('Fan App all site core endpoints', () => {
  test('Fan In app account management profile Details (content-2)', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_FANAPPHOME_PLACEHOLDER_JSS!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_PROFILE_ITEM}}`,
      placeholderName: `content-2`,
      sc_lang: `en`,
    });
    
    const expectedFilePath = expectedProfileDetailContent2File;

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

  test('Fan In app account management new profile Details (content-1)', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_FANAPPHOME_PLACEHOLDER_JSS!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_PROFILE_ITEM}}`,
      placeholderName: `content-1`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedProfileDetailContent1File;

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

  test('Fan COM-311 (content-1)', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_FANAPPHOME_PLACEHOLDER_JSS!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item:`{${process.env.SC_UNNAMED_ITEM}}`,
      placeholderName: `content-1`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedUnnamedFile;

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

  test('Fan Team header filter (content-12)', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_FANAPPHOME_PLACEHOLDER_JSS!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_TEAM_HEADER_ITEM}}`,
      placeholderName: `content-12`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedTeamHeaderFilterContent12File;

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

  test('Fan Matches tabs (content-13)', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_FANAPPHOME_PLACEHOLDER_JSS!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_TEAM_HEADER_ITEM}}`,
      placeholderName: `content-13`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedTeamTabContent13File;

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

    test('Fan Teams header component', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_FANAPPHOME_PLACEHOLDER_JSS!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_HEADER_ITEM_APIKEY}}`,
      item: `{${process.env.SC_TEAM_HEADER_ITEM}}`,
      placeholderName: `main`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedTeamHeaderComponentContent1File;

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

  // test('Horizontal brightcove', async ({ request }) => {
  //   const fullUri = buildUri(process.env.SC_FANAPPHOME_PLACEHOLDER_JSS!, {
  //     sc_site: `${process.env.SC_SITE}`,
  //     sc_apikey: `{${process.env.SC_APIKEY}}`,
  //     item: `fanAppHome`,
  //     placeholderName: `main`,
  //     sc_lang: `en`,
  //   });

  //   const expectedFilePath = mandm;

  //   const res = await apiCall(request, {
  //     baseURL: `${process.env.BASE_URL}`,
  //     url: `${process.env.SC_DOMAIN!}${fullUri}`,
  //     method: 'GET',
  //     expectedStatus: 200,
  //   });

  //   const actual = await res.json();
  //   const expected = readJsonFile(expectedFilePath);
  //   verifyJson(actual, expected);
  //   updateResponse(actual, expectedFilePath);
  // });

  // test('Video watch tab', async ({ request }) => {
  //   const fullUri = buildUri(process.env.SC_FANAPPHOME_PLACEHOLDER_JSS!, {
  //     sc_site: `${process.env.SC_SITE}`,
  //     sc_apikey: `{${process.env.SC_APIKEY}}`,
  //     item: `fanAppHome`,
  //     placeholderName: `main`,
  //     sc_lang: `en`,
  //   });

  //   const expectedFilePath = mandm;

  //   const res = await apiCall(request, {
  //     baseURL: `${process.env.BASE_URL}`,
  //     url: `${process.env.SC_DOMAIN!}${fullUri}`,
  //     method: 'GET',
  //     expectedStatus: 200,
  //   });

  //   const actual = await res.json();
  //   const expected = readJsonFile(expectedFilePath);
  //   verifyJson(actual, expected);
  //   updateResponse(actual, expectedFilePath);
  // });

  // test('Card Images (content-6)', async ({ request }) => {
  //   const fullUri = buildUri(process.env.SC_FANAPPHOME_PLACEHOLDER_JSS!, {
  //     sc_site: `${process.env.SC_SITE}`,
  //     sc_apikey: `{${process.env.SC_APIKEY}}`,
  //     item: `fanAppHome`,
  //     placeholderName: `main`,
  //     sc_lang: `en`,
  //   });

  //   const expectedFilePath = mandm;

  //   const res = await apiCall(request, {
  //     baseURL: `${process.env.BASE_URL}`,
  //     url: `${process.env.SC_DOMAIN!}${fullUri}`,
  //     method: 'GET',
  //     expectedStatus: 200,
  //   });

  //   const actual = await res.json();
  //   const expected = readJsonFile(expectedFilePath);
  //   verifyJson(actual, expected);
  //   updateResponse(actual, expectedFilePath);
  // });

  // test('Featured video main ', async ({ request }) => {
  //   const fullUri = buildUri(process.env.SC_FANAPPHOME_PLACEHOLDER_JSS!, {
  //     sc_site: `${process.env.SC_SITE}`,
  //     sc_apikey: `{${process.env.SC_APIKEY}}`,
  //     item: `fanAppHome`,
  //     placeholderName: `main`,
  //     sc_lang: `en`,
  //   });

  //   const expectedFilePath = mandm;

  //   const res = await apiCall(request, {
  //     baseURL: `${process.env.BASE_URL}`,
  //     url: `${process.env.SC_DOMAIN!}${fullUri}`,
  //     method: 'GET',
  //     expectedStatus: 200,
  //   });

  //   const actual = await res.json();
  //   const expected = readJsonFile(expectedFilePath);
  //   verifyJson(actual, expected);
  //   updateResponse(actual, expectedFilePath);
  // });
})