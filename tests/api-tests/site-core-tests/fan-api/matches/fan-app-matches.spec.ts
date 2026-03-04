import { test, expect } from '../../base';

const expectedMensSeniorMatchesFile = path.resolve(
  __dirname,
  '../../../../../fixtures/site-core/fan/matches/mensSeniorMatchesv1.expected.json'
);
const expectedMensUnder17seniorMatchesv1File = path.resolve(
  __dirname,
  '../../../../../fixtures/site-core/fan/matches/mensUnder17seniorMatchesv1.expected.json'
);
const expectedMensUnder18seniorMatchesv1File = path.resolve(
  __dirname,
  '../../../../../fixtures/site-core/fan/matches/mensUnder18seniorMatchesv1.expected.json'
);
const expectedMensUnder19seniorMatchesv1File = path.resolve(
  __dirname,
  '../../../../../fixtures/site-core/fan/matches/mensUnder19seniorMatchesv1.expected.json'
);
const expectedMensUnder20seniorMatchesv1File = path.resolve(
  __dirname,
  '../../../../../fixtures/site-core/fan/matches/mensUnder20seniorMatchesv1.expected.json'
);
const expectedMensUnder21seniorMatchesv1File = path.resolve(
  __dirname,
  '../../../../../fixtures/site-core/fan/matches/mensUnder21seniorMatchesv1.expected.json'
);
const expectedWomensSeniorMatchesv1File = path.resolve(
  __dirname,
  '../../../../../fixtures/site-core/fan/matches/womensSeniorMatchesv1.expected.json'
);
const expectedWomensUnder17seniorMatchesv1File = path.resolve(
  __dirname,
  '../../../../../fixtures/site-core/fan/matches/womensUnder17seniorMatchesv1.expected.json'
);
const expectedWomensUnder18seniorMatchesv1File = path.resolve(
  __dirname,
  '../../../../../fixtures/site-core/fan/matches/womensUnder18seniorMatchesv1.expected.json'
);
const expectedWomensUnder19seniorMatchesv1File = path.resolve(
  __dirname,
  '../../../../../fixtures/site-core/fan/matches/womensUnder19seniorMatchesv1.expected.json'
);
const expectedWomensUnder23seniorMatchesv1File = path.resolve(
  __dirname,
  '../../../../../fixtures/site-core/fan/matches/womensUnder23seniorMatchesv1.expected.json'
);

import * as dotenv from 'dotenv';
import { buildUri, buildUrl } from '../../../../../utils/urlBuilder';
import { collectImageUrls, expectValidImage } from '../../../../../utils/imageChecker';
import { updateResponse, verifyFullJson } from '../../../../../utils/playwright/playwright-assertion';
import { readJsonFile } from '../../../../../utils/fileReader';
import { apiCall } from '../../../../../utils/apiClient';
import path from 'path';
dotenv.config();

test.describe('Fan App Matches site core endpoints', () => {
  test('Fan App Matches - Men Seniors endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_FIXTURES_ITEM}}`,
      placeholderName: `content-1`,
      sc_lang: `en`,
    });
    const expectedFilePath = expectedMensSeniorMatchesFile;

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

  test('Fan App Matches - Women Seniors endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_FIXTURES_ITEM}}`,
      placeholderName: `content-2`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedWomensSeniorMatchesv1File;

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

  test('Fan App Matches - Mens under 21 endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_FIXTURES_ITEM}}`,
      placeholderName: `content-3`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedMensUnder21seniorMatchesv1File;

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

  test('Fan App Matches - Mens under 20 endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_FIXTURES_ITEM}}`,
      placeholderName: `content-4`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedMensUnder20seniorMatchesv1File;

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

  test('Fan App Matches - Mens under 19 endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_FIXTURES_ITEM}}`,
      placeholderName: `content-5`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedMensUnder19seniorMatchesv1File;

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

  test('Fan App Matches - Mens under 18 endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_FIXTURES_ITEM}}`,
      placeholderName: `content-6`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedMensUnder18seniorMatchesv1File;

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

  test('Fan App Matches - Mens under 17 endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_FIXTURES_ITEM}}`,
      placeholderName: `content-7`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedMensUnder17seniorMatchesv1File;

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

  test('Fan App Matches - Womens under 23 endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_FIXTURES_ITEM}}`,
      placeholderName: `content-8`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedWomensUnder23seniorMatchesv1File;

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

  test('Fan App Matches - Womens under 19 endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_FIXTURES_ITEM}}`,
      placeholderName: `content-9`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedWomensUnder19seniorMatchesv1File;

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

  test('Fan App Matches - Womens under 18 endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_FIXTURES_ITEM}}`,
      placeholderName: `content-10`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedWomensUnder18seniorMatchesv1File;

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

  test('Fan App Matches - Womens under 17 endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_FIXTURES_ITEM}}`,
      placeholderName: `content-11`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedWomensUnder17seniorMatchesv1File;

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
});
