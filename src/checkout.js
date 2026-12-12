'use strict';

const cart = require('./lib/cart');
const db = require('./lib/db');
const render = require('./lib/render');

function handleCheckout(request, response, parsed, client) {
  const summary = cart.summarize(parsed.query);
  db.listOrders(client, parsed.query.customerId, (err, orders) => {
    const body = render.greeting(parsed.query.name) + render.page('Checkout', { summary, orders });
    response.writeHead(err ? 500 : 200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(body);
  });
}

module.exports = { handleCheckout };
