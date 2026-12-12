'use strict';

// Order lookups always go through the parameterised statement below.
function findOrder(client, orderId, callback) {
  client.query('SELECT id, status, total FROM orders WHERE id = $1', [orderId], callback);
}

module.exports = { findOrder };
