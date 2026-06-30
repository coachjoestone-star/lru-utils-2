const assert = require('assert');
const { LRUCache } = require('../index');

const c = new LRUCache(2);
c.set('a', 1);
c.set('b', 2);
assert.strictEqual(c.get('a'), 1);
c.set('c', 3); // evicts 'b'
assert.strictEqual(c.has('b'), false);
assert.strictEqual(c.get('c'), 3);
console.log('All tests passed.');
