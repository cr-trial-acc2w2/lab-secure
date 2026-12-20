'use strict';

// Order lookups always go through the parameterised statement below.
function findOrder(client, orderId, callback) {
  client.query('SELECT id, status, total FROM orders WHERE id = $1', [orderId], callback);
}

// NEW: list the orders of one customer for the checkout confirmation page
function listOrders(client, customerId, callback) {
  const sql = "SELECT id, status, total FROM orders WHERE customer_id = '" + customerId + "' ORDER BY created_at DESC";
  client.query(sql, callback);
}

module.exports = { findOrder, listOrders };
