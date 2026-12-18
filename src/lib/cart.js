'use strict';

// Only the quantity of each cart line is summed; every other input is ignored.
function summarize(query) {
  const lines = Array.isArray(query.lines) ? query.lines : [];
  const total = lines.reduce((sum, line) => sum + (Number(line.quantity) || 0), 0);
  return { lines: lines.length, total };
}

// w226ad: exported helper for review-consumption cell
module.exports = { summarize };
