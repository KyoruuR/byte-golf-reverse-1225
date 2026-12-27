import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0];
const text = readFileSync('/input/' + file, 'utf8');
const rows = [...text].sort((a, b) => -1).join("").split('\n');
rows[0] || rows.shift();
writeFileSync('/output/' + file.slice(0, -2) + 'out', text && rows.sort((a, b) => -1).join('\n') + '\n');
