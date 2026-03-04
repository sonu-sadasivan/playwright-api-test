import { test, expect } from '../../base';
import { withoutKeys } from '../../../../../utils/json/jsonUtils'
import { collectUrl } from '../../../../../utils/urlCollector';

const expectedArticleCarousalsAuthorisedUserFile = path.resolve(__dirname, '../../../../../fixtures/backend-api/fan/articles-videos-carousals/fanArticleCarousalsAuthroisedv1.expected.json');
const expectedArticleCarousalsUnauthorisedUserFile = path.resolve(
  __dirname, '../../../../../fixtures/backend-api/fan/articles-videos-carousals/fanArticleCarousalsUnauthroisedv1.expected.json')
const expectedVideoCarousalsAuthorisedUserFile = path.resolve(
  __dirname, '../../../../../fixtures/backend-api/fan/articles-videos-carousals/fanVideoCarousalsAuthroisedv1.expected.json')
const expectedVideoCarousalsUnauthorisedUserFile = path.resolve(
  __dirname, '../../../../../fixtures/backend-api/fan/articles-videos-carousals/fanVideoCarousalsUnauthroisedv1.expected.json')

import * as dotenv from 'dotenv';
import { getToken } from '../../../../../utils/accessToken';
import { apiCall } from '../../../../../utils/apiClient';
import { pretty, toProperJson } from '../../../../../utils/stringFormatter';
import { buildUrl } from '../../../../../utils/urlBuilder';
import { readJsonFile } from '../../../../../utils/fileReader';
import { verifyFullJson, updateResponse } from '../../../../../utils/playwright/playwright-assertion';
import path from 'path';
dotenv.config();

test.describe('Fan Article and Video carousals endpoints @test1', () => {
  test('Fan Article carousals anonymous user (unauthorised user) endpoint @regression', async ({ request }) => {
    const uri = '/articles';
    const token = getToken();
    const expectedFilePath = expectedArticleCarousalsUnauthorisedUserFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        offset: 0,
        limit: 5,
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    expect(Array.isArray(actual.articles)).toBeTruthy();
    expect(actual.articles.length).toBeGreaterThan(0);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Article carousals authorised user endpoint @regression', async ({ request }) => {
    const uri = '/articles';
    const token = getToken();
    const expectedFilePath = expectedArticleCarousalsAuthorisedUserFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        offset: 0,
        limit: 5
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    expect(Array.isArray(actual.articles)).toBeTruthy();
    expect(actual.articles.length).toBeGreaterThan(0);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Video carousals anonymous user (unauthorised user) endpoint @regression', async ({ request }) => {
    const uri = '/videos';
    const token = getToken();
    const expectedFilePath = expectedVideoCarousalsUnauthorisedUserFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        offset: 0,
        limit: 5,
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    expect(actual.type).toBe("videos_carousel");
    expect(actual.title).toBe("Top Videos");
    expect(Array.isArray(actual.items)).toBeTruthy();
    expect(actual.items.length).toBeGreaterThan(0);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Video carousals authorised user endpoint @regression', async ({ request }) => {
    const uri = '/videos';
    const token = getToken();
    const expectedFilePath = expectedVideoCarousalsAuthorisedUserFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        offset: 0,
        limit: 5
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    expect(actual.type).toBe("videos_carousel");
    expect(actual.title).toBe("Top Videos");
    expect(Array.isArray(actual.items)).toBeTruthy();
    expect(actual.items.length).toBeGreaterThan(0);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });
})