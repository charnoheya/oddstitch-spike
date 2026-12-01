function shippingFee(total) {
  return total >= 10000 ? 0 : 600;
}

module.exports = { shippingFee };
