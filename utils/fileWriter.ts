import { promises as fs } from 'fs';
import * as path from 'path';

/**
 * Write JSON to a file (pretty printed).
 */
export async function writeJson(filePath: string, jsonBody: string) {
  const abs = path.resolve(filePath);

  // Ensure directory exists
  await fs.mkdir(path.dirname(abs), { recursive: true });

  // Write pretty JSON
  const data = JSON.stringify(jsonBody, null, 2);
  await fs.writeFile(abs, data, 'utf8');

  return abs;
}