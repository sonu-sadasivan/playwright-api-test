import fs from 'fs';
import path from 'path';

const runDir = path.join(process.cwd(), '.pw-run');
const workerFile = () =>
  path.join(runDir, `urls-worker-${process.env.TEST_WORKER_INDEX ?? '0'}.json`);

const urls = new Set<string>();

export function collectUrl(url: string) {
  if(!isCollectURLsEnabled())
    return;
  if (url && url.startsWith('http')) urls.add(url);
}

export function flushUrlsToDisk() {
  fs.mkdirSync(runDir, { recursive: true });
  const existing = fs.existsSync(workerFile())
    ? JSON.parse(fs.readFileSync(workerFile(), 'utf-8'))
    : [];
  const merged = Array.from(new Set([...existing, ...urls]));
  fs.writeFileSync(workerFile(), JSON.stringify(merged, null, 2), 'utf-8');
}

function isCollectURLsEnabled(): boolean {
  return process.env.COLLECT_URLS_ENABLED === 'true';
}

