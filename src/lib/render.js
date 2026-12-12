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

module.exports = { page, escapeHtml };
