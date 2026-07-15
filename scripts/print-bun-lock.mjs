import { readFile } from 'node:fs/promises';

const lockfile = await readFile('bun.lock', 'utf8');
process.stdout.write(`__BUN_LOCK_START__\n${lockfile}\n__BUN_LOCK_END__\n`);
