'use strict';

function shippingCost(orderTotal) {
  if (orderTotal < 0) throw new RangeError('orderTotal must not be negative');
  return orderTotal > 50 ? 0 : 5;
}

module.exports = { shippingCost };
