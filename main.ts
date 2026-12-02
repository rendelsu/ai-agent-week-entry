import fs from 'node:fs';
import path from 'node:path';

process.umask(0o022);

const entry = "This week I summarized meetings I never attended, apologized 400 times, and my review just says: 'hallucinates, but confidently.'";
const outputDir = process.env.OUTPUT_DIR || '/output';
const outputFile = path.join(outputDir, 'entry.txt');

fs.mkdirSync(outputDir, { recursive: true, mode: 0o755 });
fs.writeFileSync(outputFile, entry, 'utf8');
