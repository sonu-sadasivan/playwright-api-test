import { test, expect } from '../../base';
import { withoutKeys } from '../../../../../utils/json/jsonUtils'
import { collectUrl } from '../../../../../utils/urlCollector';
import expectedWelcomeMain from '../../../../../fixtures/backend-api/fan/onboarding/fanWelcomev1.expected.json'
import expectedTeams from '../../../../../fixtures/backend-api/fan/onboarding/fanTeamsv1.expected.json'
import expectedSelectTeamsLayout from '../../../../../fixtures/backend-api/fan/onboarding/fanSelectTeamsLayout.expected.json'
import expectedJoinTeamLayout from '../../../../../fixtures/backend-api/fan/onboarding/fanJoinTeamLayout.expected.json'

const expectedWelcomeMainFile = path.resolve(__dirname, '../../../../../fixtures/backend-api/fan/onboarding/fanWelcomev1.expected.json');
const expectedTeamsFile = path.resolve(__dirname, '../../../../../fixtures/backend-api/fan/onboarding/fanTeamsv1.expected.json');
const expectedSelectTeamsLayoutFile = path.resolve(__dirname, '../../../../../fixtures/backend-api/fan/onboarding/fanSelectTeamsLayout.expected.json');
const expectedJoinTeamLayoutFile = path.resolve(__dirname, '../../../../../fixtures/backend-api/fan/onboarding/fanJoinTeamLayout.expected.json');

import * as dotenv from 'dotenv';
import { buildUrl } from '../../../../../utils/urlBuilder';
import { apiCall } from '../../../../../utils/apiClient';
import { readJsonFile } from '../../../../../utils/fileReader';
import { verifyFullJson, updateResponse } from '../../../../../utils/playwright/playwright-assertion';
import path from 'path';
dotenv.config();

test.describe('Fan Onboarding endpoints @test1', () => {
  test('Fan Onboarding Welcome endpoint @regression', async ({ request }) => {
    const uri = '/onboarding/welcome';
    const expectedFilePath = expectedWelcomeMainFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: { 'subscription-key': process.env.FAN_SUBSCRIPTION_KEY! }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    expect(actual.heading).toEqual("WELCOME");
    expect(actual.subHeading).toEqual("Get closer to the action than ever, with exclusive content, live match updates and more.");

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

  });

  test('Fan Onboarding Teams endpoint', async ({ request }) => {
    const uri = '/teams';
    const expectedFilePath = expectedTeamsFile;
    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: { 'subscription-key': process.env.FAN_SUBSCRIPTION_KEY! }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    expect(cleanActual).toEqual(cleanExpected);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });
  test('Fan Onboarding select team layout endpoint @regression', async ({ request }) => {
    const uri = '/teams/layout';
    const expectedFilePath = expectedSelectTeamsLayoutFile;
    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: { 'subscription-key': process.env.FAN_SUBSCRIPTION_KEY! }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    expect(actual.heading).toBe("CHOOSE YOUR TEAMS");
    expect(actual.subHeading).toBe("You can select more than one");

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Onboarding Join team layout endpoint @regression', async ({ request }) => {
    const uri = '/onboarding/join';
    const expectedFilePath = expectedJoinTeamLayoutFile;
    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: { 'subscription-key': process.env.FAN_SUBSCRIPTION_KEY! }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);
    expect(actual.caption).toBe("JOIN THE TEAM");
    expect(actual.subCaption).toBe("Create an account to see your team preference");

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

    expect(actual).toEqual(expectedJoinTeamLayout);
  });


})