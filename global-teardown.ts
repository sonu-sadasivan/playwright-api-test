import fs from 'fs';
import path from 'path';

export default async function globalTeardown() {
  const runDir = path.join(process.cwd(), '.pw-run');
  if (!fs.existsSync(runDir)) return;

  const files = fs.readdirSync(runDir).filter(f => f.startsWith('urls-worker-'));
  const all: string[] = [];
  for (const f of files) {
    const content = JSON.parse(fs.readFileSync(path.join(runDir, f), 'utf-8'));
    all.push(...content);
  }

  const unique = Array.from(new Set(all)).sort();

  console.log('\n URLs collected across entire run:');
  unique.forEach(u => console.log(u));
}
