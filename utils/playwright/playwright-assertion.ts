import { expect } from "@playwright/test";
import { writeJson } from "../fileWriter";

export function verifyFullJson(expected: string, actual: string) {
 if (!isAssertionsEnabled()) {
    return;
  }
  expect(expected).toEqual(actual);
}

export async function updateResponse(actual: string, filePath: string) {
   if (!isUpdateResponseEnabled()) {
    return;
  }
  filePath = filePath;
  // filePath = filePath+'.automationresponse.txt';
  await writeJson(filePath, actual);
}

function isAssertionsEnabled(): boolean {
  return process.env.ASSERTIONS_ENABLED === 'true';
}

function isUpdateResponseEnabled(): boolean {
  return process.env.UPDATE_RESPONSE_ENABLED === 'true';
}
