const assert = require('assert');
const { greet, shout } = require('./src/strings');
const { mod, add, sub, mul, div } = require('./src/math');

assert.strictEqual(greet('a'), 'Hey, a');
assert.strictEqual(shout('a'), 'A');
assert.strictEqual(add(1, 2), 3);
assert.strictEqual(sub(3, 1), 2);
assert.strictEqual(mul(2, 3), 6);
assert.strictEqual(mod(7, 3), 1);
assert.strictEqual(div(6, 3), 2);
console.log('ok');
