import fs from 'fs';
import path from 'path';
export function readJsonFile(relativePath: string) {
  const directory =path.resolve(relativePath);
  // const relativePathResolved = path.resolve(relativePath);
  return JSON.parse(
    fs.readFileSync(
      directory,
      'utf-8'
    )
  );
}