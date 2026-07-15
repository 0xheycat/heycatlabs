import { mkdir, readFile, writeFile } from 'node:fs/promises';

await mkdir('reports', { recursive: true });
const lockfile = await readFile('bun.lock', 'utf8');
await writeFile('reports/bun-lock.txt', lockfile, 'utf8');
console.log(`exported bun.lock (${lockfile.length} bytes)`);
