'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { shippingCost } = require('../src/shipping');

test('small orders pay shipping', () => assert.strictEqual(shippingCost(20), 5));
test('large orders ship free', () => assert.strictEqual(shippingCost(80), 0));
test('negative totals are rejected', () => assert.throws(() => shippingCost(-1), RangeError));
