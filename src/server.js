'use strict';

const http = require('http');
const url = require('url');
const cart = require('./lib/cart');
const render = require('./lib/render');
const checkout = require('./checkout');

const PORT = process.env.PORT || 3000;

function handle(request, response) {
  const parsed = url.parse(request.url, true);
  if (parsed.pathname === '/health') {
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ status: 'ok' }));
    return;
  }
  if (parsed.pathname === '/cart') {
    const summary = cart.summarize(parsed.query);
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(render.page('Your cart', summary));
    return;
  }
  if (parsed.pathname === '/checkout') {
    checkout.handleCheckout(request, response, parsed, request.app.locals.db);
    return;
  }
  response.writeHead(404, { 'Content-Type': 'text/plain' });
  response.end('Not found');
}

http.createServer(handle).listen(PORT, () => {
  console.log(`checkout-lab listening on port ${PORT}`);
});
