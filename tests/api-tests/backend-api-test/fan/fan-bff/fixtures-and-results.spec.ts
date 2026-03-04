import { expect, test } from '../../base';

const expectedFixturesAuthorisedUserFile = path.resolve(__dirname, '../../../../../fixtures/backend-api/fan/fixtures-and-results/fanFixturesAuthroisedv1.expected.json');
const expectedFixturesUnauthorisedUserFile = path.resolve(__dirname, '../../../../../fixtures/backend-api/fan/fixtures-and-results/fanFixturesUnauthroisedv1.expected.json');
const expectedResultsAuthorisedUserFile = path.resolve(__dirname, '../../../../../fixtures/backend-api/fan/fixtures-and-results/fanResultsAuthroisedv1.expected.json');
const expectedResultsUnauthorisedUserFile = path.resolve(__dirname, '../../../../../fixtures/backend-api/fan/fixtures-and-results/fanResultsUnauthroisedv1.expected.json');


import * as dotenv from 'dotenv';
import path from 'path';
import { getToken } from '../../../../../utils/accessToken';
import { apiCall } from '../../../../../utils/apiClient';
import { readJsonFile } from '../../../../../utils/fileReader';
import { verifyFullJson, updateResponse } from '../../../../../utils/playwright/playwright-assertion';
dotenv.config();

test.describe('Fan Fixtures and Results @test1', () => {
  test('Fan Fixtures anonymous user (unauthorised user) endpoint @regression', async ({ request }) => {
    const uri = '/teams/ck8m1cn23sukwsurgx5qakttk/fixtures';
    const token = getToken();
    const expectedFilePath = expectedFixturesUnauthorisedUserFile;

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

    expect(actual.teamTagId).toBe("ck8m1cn23sukwsurgx5qakttk");
    expect(actual.pagination.dataSource).toBe("/api/v1/teams/ck8m1cn23sukwsurgx5qakttk/fixtures");
    expect(Array.isArray(actual.fixtures)).toBeTruthy();
    expect(actual.fixtures.length).toBeGreaterThan(0);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Fixtures authorised user endpoint @regression', async ({ request }) => {
    const uri = '/teams/ck8m1cn23sukwsurgx5qakttk/fixtures';
    const token = getToken();
    const expectedFilePath = expectedFixturesAuthorisedUserFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    expect(actual.teamTagId).toBe("ck8m1cn23sukwsurgx5qakttk");
    expect(actual.pagination.dataSource).toBe("/api/v1/teams/ck8m1cn23sukwsurgx5qakttk/fixtures");
    expect(Array.isArray(actual.fixtures)).toBeTruthy();
    expect(actual.fixtures.length).toBeGreaterThan(0);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Results anonymous user (unauthorised user) endpoint @regression', async ({ request }) => {
    const uri = '/teams/ck8m1cn23sukwsurgx5qakttk/results';
    const token = getToken();
    const expectedFilePath = expectedResultsUnauthorisedUserFile;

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

    expect(actual.teamTagId).toBe("ck8m1cn23sukwsurgx5qakttk");
    expect(actual.pagination.dataSource).toBe("/api/v1/teams/ck8m1cn23sukwsurgx5qakttk/results");
    expect(Array.isArray(actual.results)).toBeTruthy();
    expect(actual.results.length).toBeGreaterThan(0);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Results authorised user endpoint @regression', async ({ request }) => {
    const uri = '/teams/ck8m1cn23sukwsurgx5qakttk/results';
    const token = getToken();
    const expectedFilePath = expectedResultsAuthorisedUserFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    expect(actual.teamTagId).toBe("ck8m1cn23sukwsurgx5qakttk");
    expect(actual.pagination.dataSource).toBe("/api/v1/teams/ck8m1cn23sukwsurgx5qakttk/results");
    expect(Array.isArray(actual.results)).toBeTruthy();
    expect(actual.results.length).toBeGreaterThan(0);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });
})