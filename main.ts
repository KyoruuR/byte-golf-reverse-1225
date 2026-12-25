import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const path = readdirSync('/input')[0];
const lines = readFileSync('/input/' + path, 'utf8').split('\n');
if (!lines.at(-1)) lines.pop();
writeFileSync('/output/' + path.slice(0, -2) + 'out', lines.map((line) => [...line].reverse().join('') + '\n').join(''));
