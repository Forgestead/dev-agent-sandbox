const assert = require('assert');
const { greet, shout } = require('./src/strings');
const { add, sub } = require('./src/math');

assert.strictEqual(greet('a'), 'Hello, a');
assert.strictEqual(shout('a'), 'A');
assert.strictEqual(add(1, 2), 3);
assert.strictEqual(sub(3, 1), 2);
console.log('ok');
