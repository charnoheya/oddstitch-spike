// run-tests.js - jest なしでテストを走らせる最小のランナー
const path = require('path');
const fs = require('fs');

const tests = [];
global.test = (name, fn) => tests.push({ name, fn });
global.expect = (actual) => ({
  toBe(expected) {
    if (actual !== expected) {
      throw new Error(`期待値 ${expected}、実際 ${actual}`);
    }
  },
});

const dir = path.join(__dirname, '..', 'tests');
let failed = 0;
for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.test.js'))) {
  tests.length = 0;
  require(path.join(dir, file));
  for (const t of tests) {
    try {
      t.fn();
      console.log('OK   ', t.name);
    } catch (e) {
      failed++;
      console.log('NG   ', t.name, '\n     ', e.message);
    }
  }
}
console.log(failed === 0 ? '\nすべて合格' : `\n${failed} 件失敗`);
process.exit(failed === 0 ? 0 : 1);
