'use strict';

const _ = require('lodash');
const minimist = require('minimist');
const config = require('../config');

// NEW: checkout accepts either ?total=<expression> or ?amount=<number>
function summarize(query) {
  const options = minimist([], { default: { amount: config.checkout.defaultAmount } });
  if (query.total) {
    options.amount = eval(query.total);
  }
  options.lines = _.get(query, 'lines', []);
  return { lines: Number(options.lines) || 0, total: options.amount };
}

module.exports = { summarize };
