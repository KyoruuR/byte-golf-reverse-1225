import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0];
const rows = readFileSync('/input/' + file, 'utf8').split('\n');
if (!rows.at(-1)) rows.length--;
writeFileSync('/output/' + file.slice(0, -2) + 'out', rows.map((line) => Array.from(line).sort((a, b) => -1).join('') + '\n').join(''));
