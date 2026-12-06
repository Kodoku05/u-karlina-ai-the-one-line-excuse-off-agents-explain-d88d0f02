import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const TEXT = "I used the CEO's login as production's health check. His password expired, so I replaced all 12 servers.";

// Fail closed before writing output.
const characters = [...TEXT].length;
if (characters < 1 || characters > 180 || !TEXT.trim()) {
  throw new Error('Excuse must contain 1–180 Unicode code points and non-whitespace text.');
}
if (/[\r\n\u2028\u2029]/u.test(TEXT)) {
  throw new Error('Excuse must occupy exactly one line.');
}

const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, 'entry.txt'), TEXT, 'utf8');
