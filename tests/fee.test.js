const { shippingFee } = require('../src/fee');

test('10000円以上は送料無料', () => {
  expect(shippingFee(10000)).toBe(0);
});
test('10000円未満は送料600円', () => { expect(shippingFee(9999)).toBe(600); });
