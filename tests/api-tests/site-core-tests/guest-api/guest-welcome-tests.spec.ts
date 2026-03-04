import { test, request, expect } from '@playwright/test';
import { withoutKeys } from '../../../../utils/json/jsonUtils'
import expectedWelcomeMain from '../../../../fixtures/site-core/guest/welcomeMain.v1.expected.json'
import { readJsonFile } from '../../../../utils/fileReader';
import { updateResponse } from '../../../../utils/playwright/playwright-assertion';

test.describe('Guest welcome endpoint site core endpoints', () => {
  // test('Fan Welcome Welcome Main endpoint', async ({ request }) => {
  //   const res = await request.get('https://cd-test.englandfootball.com/sitecore/api/layout/placeholder/jss?sc_site=englandfootball-site&sc_apikey=%7B4152FCE3-6803-4B2A-9190-B38C2FC98CF4%7D&item=%7B1364C5AC-487F-426C-9DDA-1C2058E5AB01%7D&placeholderName=main&sc_lang=en');
  //   const expectedFilePath = expectedVideoCarousalsUnauthorisedUserFile;
  //   expect(res.ok()).toBeTruthy();
  //   expect(res.status()).toBe(200);

  //   const actual = await res.json();
  //   const expected = readJsonFile(expectedFilePath);
  //   verifyJson(actual,expected);
  //   updateResponse(actual, expectedFilePath);

  //   // const cleanActual = withoutKeys(actual, ['uid','firstname']);
  //   // const cleanExpected = withoutKeys(expectedWelcomeMain, ['uid']);

  //   expect(actual).toEqual(expectedWelcomeMain);
  // });

})


