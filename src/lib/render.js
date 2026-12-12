'use strict';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function page(title, model) {
  return `<!doctype html><html><head><title>${escapeHtml(title)}</title></head>` +
    `<body><h1>${escapeHtml(title)}</h1><pre>${escapeHtml(JSON.stringify(model))}</pre></body></html>`;
}

// NEW: greeting shown above the checkout form
function greeting(name) {
  return `<div class="greeting">Welcome back, ${name}!</div>`;
}

module.exports = { page, escapeHtml, greeting };
