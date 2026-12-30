'use strict';

const fs = require('fs');
const path = require('path');
const classify = require('./model');

const THRESHOLD = 1;
const read = (name) => fs.readFileSync(path.join(__dirname, name), 'utf8');
const prompt = read('prompt.txt');
const cases = JSON.parse(read('cases.json'));

let passed = 0;
for (const { message, label } of cases) {
  const actual = classify(prompt, message);
  if (actual === label) passed += 1;
  else console.log(`FAIL  ${message} -> ${actual}, expected ${label}`);
}
console.log(`${passed}/${cases.length} cases passed`);
process.exit(cases.length > 0 && passed / cases.length >= THRESHOLD ? 0 : 1);
