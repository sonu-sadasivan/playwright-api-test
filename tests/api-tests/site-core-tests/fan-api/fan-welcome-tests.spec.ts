import { test, expect } from '../base';
import { withoutKeys } from '../../../../utils/json/jsonUtils'
import expectedWelcomeMain from '../../../../fixtures/site-core/fan/welcome/welcomeMain.v1.expected.json'
import expectedTeamChoice from '../../../../fixtures/site-core/fan/welcome/welcomeTeamChoice.v1.expected.json'
import expectedTeams from '../../../../fixtures/site-core/fan/welcome/welcomeTeams.v1.expected.json'
import expectedJoinTheTeam from '../../../../fixtures/site-core/fan/welcome/welcomeJoinTheTeamv1.expected.json'

const expectedWelcomeMainFile = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/welcome/welcomeMain.v1.expected.json'
);
const expectedTeamChoiceFile = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/welcome/welcomeTeamChoice.v1.expected.json'
);
const expectedTeamsFile = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/welcome/welcomeTeams.v1.expected.json'
);
const expectedJoinTheTeamFile = path.resolve(
  __dirname,
  '../../../../fixtures/site-core/fan/welcome/welcomeJoinTheTeamv1.expected.json'
);

import * as dotenv from 'dotenv';
import { buildUri, buildUrl } from '../../../../utils/urlBuilder';
import { readJsonFile } from '../../../../utils/fileReader';
import { updateResponse, verifyFullJson } from '../../../../utils/playwright/playwright-assertion';
import { apiCall } from '../../../../utils/apiClient';
import path from 'path';
dotenv.config();

test.describe('Fan welcome endpoint site core endpoints', () => {
  test('Fan Welcome Welcome Main endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_WELCOME_ITEM}}`,
      placeholderName: `main`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedWelcomeMainFile;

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


    const cleanActual = withoutKeys(actual, ['uid']);
    const cleanExpected = withoutKeys(expectedWelcomeMain, ['uid']);

    expect(cleanActual).toEqual(cleanExpected);
  });

  test('Fan Welcome Team-choice endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_WELCOME_ITEM}}`,
      placeholderName: `content-1`,
      sc_lang: `en`,
    });

    const expectedFilePath = expectedTeamChoiceFile;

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

  test('Fan Welcome Teams endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_WELCOME_ITEM}}`,
      placeholderName: `content-2`,
      sc_lang: `en`,
    });


    const expectedFilePath = expectedTeamsFile;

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

  test('Fan Welcome Join the team endpoint', async ({ request }) => {
    const fullUri = buildUri(process.env.SC_WELCOME_ENDPOINT!, {
      sc_site: `${process.env.SC_SITE}`,
      sc_apikey: `{${process.env.SC_APIKEY}}`,
      item: `{${process.env.SC_WELCOME_ITEM}}`,
      placeholderName: `content-3`,
      sc_lang: `en`,
    });


    const expectedFilePath = expectedJoinTheTeamFile;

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
})


