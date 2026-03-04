import { test, expect } from '../../base';
import { withoutKeys } from '../../../../../utils/json/jsonUtils'

const expectedTeamTagsAuthzFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamTagsAuthorisedv1.expected.json'
);

const expectedTeamTagsSubkyFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamTagsUnauthorisedv1.expected.json'
);

const expectedTeamMensSeniorHeaderTagsAuthzFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersMensSeniorAuthorisedv1.expected.json'
);

const expectedTeamMensSeniorHeaderTagsSubkyFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersMensSeniorUnauthorisedv1.expected.json'
);

const expectedTeamWomensSeniorHeaderTagsAuthzFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersWomensSeniorAuthorisedv1.expected.json'
);

const expectedTeamWomensSeniorHeaderTagsSubkyFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersWomensSeniorUnauthorisedv1.expected.json'
);

const expectedTeamMensU21HeaderTagsAuthzFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersMensU21Authorisedv1.expected.json'
);

const expectedTeamMensU21HeaderTagsSubkyFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersMensU21Unauthorisedv1.expected.json'
);

const expectedTeamMensU20HeaderTagsAuthzFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersMensU20Authorisedv1.expected.json'
);

const expectedTeamMensU20HeaderTagsSubkyFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersMensU20Unauthorisedv1.expected.json'
);

const expectedTeamMensU19HeaderTagsAuthzFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersMensU19Authorisedv1.expected.json'
);

const expectedTeamMensU19HeaderTagsSubkyFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersMensU19Unauthorisedv1.expected.json'
);

const expectedTeamMensU18HeaderTagsAuthzFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersMensU18Authorisedv1.expected.json'
);

const expectedTeamMensU18HeaderTagsSubkyFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersMensU18Unauthorisedv1.expected.json'
);

const expectedTeamMensU17HeaderTagsAuthzFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersMensU17Authorisedv1.expected.json'
);

const expectedTeamMensU17HeaderTagsSubkyFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersMensU17Unauthorisedv1.expected.json'
);

const expectedTeamWomensU23HeaderTagsAuthzFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersWomensU23Authorisedv1.expected.json'
);

const expectedTeamWomensU23HeaderTagsSubkyFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersWomensU23Unauthorisedv1.expected.json'
);

const expectedTeamWomensU19HeaderTagsAuthzFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersWomensU19Authorisedv1.expected.json'
);

const expectedTeamWomensU19HeaderTagsSubkyFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersWomensU19Unauthorisedv1.expected.json'
);

const expectedTeamWomensU17HeaderTagsAuthzFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersWomensU17Authorisedv1.expected.json'
);

const expectedTeamWomensU17HeaderTagsSubkyFile = path.resolve(
  __dirname,
  '../../../../../fixtures/backend-api/fan/team-tags-and-headers/fanTeamHeadersWomensU17Unauthorisedv1.expected.json'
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

test.describe('Fan Team tags and header endpoints @test1', () => {
  test('Fan Team tags subky endpoint @regression', async ({ request }) => {
    const uri = '/teams/tags';
    const token = getToken();
    const expectedFilePath = expectedTeamTagsSubkyFile;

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

    // expect(actual).toEqual(expected);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Team tags authz account endpoint @regression', async ({ request }) => {
    const uri = '/teams/tags';
    const token = getToken();
    const expectedFilePath = expectedTeamTagsAuthzFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    // expect(actual).toEqual(expected);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Team Mens senior headers subky endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamMensSeniorHeaderTagsSubkyFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`,
        teamTagId: 'ck8m1cn23sukwsurgx5qakttk'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Team Mens senior headers authz account endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamMensSeniorHeaderTagsAuthzFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        teamTagId: 'ck8m1cn23sukwsurgx5qakttk'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Team Womens senior headers subky endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamWomensSeniorHeaderTagsSubkyFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`,
        teamTagId: 'b5hjnvaafo5plphdcoeozkw49'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);
    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Team Womens senior headers authz account endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamWomensSeniorHeaderTagsAuthzFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        teamTagId: 'b5hjnvaafo5plphdcoeozkw49'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Team Mens U21 headers subky endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamMensU21HeaderTagsSubkyFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`,
        teamTagId: '99bq85d1po6q15da3kct1238c'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Team Mens U21 headers authz account endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamMensU21HeaderTagsAuthzFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        teamTagId: '99bq85d1po6q15da3kct1238c'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Team Mens U20 headers subky endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamMensU20HeaderTagsSubkyFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`,
        teamTagId: 'cjswvnp4xja7dif9gz2op9r4d'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);


    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Team Mens U20 headers authz account endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamMensU20HeaderTagsAuthzFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        teamTagId: 'cjswvnp4xja7dif9gz2op9r4d'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);


    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Team Mens U19 headers subky endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamMensU19HeaderTagsSubkyFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`,
        teamTagId: '8byqilhj3z30zkm9h17nd4qfl'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);


    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });

  test('Fan Team Mens U19 headers authz account endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamMensU19HeaderTagsAuthzFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        teamTagId: '8byqilhj3z30zkm9h17nd4qfl'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

  });

  test('Fan Team Mens U18 headers subky endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamMensU18HeaderTagsSubkyFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`,
        teamTagId: 'dq9upvm5v9y81cqhvfivju5nr'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);


    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

  });

  test('Fan Team Mens U18 headers authz account endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamMensU18HeaderTagsAuthzFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        teamTagId: 'dq9upvm5v9y81cqhvfivju5nr'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);


    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

  });

  test('Fan Team Mens U17 headers subky endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamMensU17HeaderTagsSubkyFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`,
        teamTagId: '4p54fnh38jynbaf542rfs0146'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);


    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

  });

  test('Fan Team Mens U17 headers authz account endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamMensU17HeaderTagsAuthzFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        teamTagId: '4p54fnh38jynbaf542rfs0146'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);



    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

  });

  test('Fan Team Womens U23 headers subky endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamWomensU23HeaderTagsSubkyFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`,
        teamTagId: '8bhcub5kxpox92u591qa7s7sm'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);


    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

  });

  test('Fan Team Womens U23 headers authz account endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamWomensU23HeaderTagsAuthzFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        teamTagId: '8bhcub5kxpox92u591qa7s7sm'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);


    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

  });

  test('Fan Team Womens U19 headers subky endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamWomensU19HeaderTagsAuthzFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`,
        teamTagId: '3wjtsr05y8cjwktuesz2ev00o'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);


    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

  });

  test('Fan Team Womens U19 headers authz account endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamWomensU19HeaderTagsSubkyFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        teamTagId: '3wjtsr05y8cjwktuesz2ev00o'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);


    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

  });

  test('Fan Team Womens U17 headers subky endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamWomensU17HeaderTagsAuthzFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      query: {
        'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY}`,
        teamTagId: 'qwoh4oruwsm20vlf3cuw85z6'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);


    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);

  });

  test('Fan Team Womens U17 headers authz account endpoint @regression', async ({ request }) => {
    const uri = '/teams/header';
    const token = getToken();
    const expectedFilePath = expectedTeamWomensU17HeaderTagsSubkyFile;

    const res = await apiCall(request, {
      baseURL: `${process.env.BASE_URL}`,
      url: `${process.env.FAN_URI_AUTHZ!}${uri}`,
      method: 'GET',
      expectedStatus: 200,
      auth: true,
      query: {
        teamTagId: 'qwoh4oruwsm20vlf3cuw85z6'
      }
    });

    const actual = await res.json();
    const expected = readJsonFile(expectedFilePath);

    const cleanActual = withoutKeys(actual, ['src']);
    const cleanExpected = withoutKeys(expected, ['src']);
    // expect(cleanActual).toEqual(cleanExpected);

    verifyFullJson(actual, expected);
    updateResponse(actual, expectedFilePath);
  });
})