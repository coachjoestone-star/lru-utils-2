const assert = require('assert');
const { LRUCache } = require('../index');

function testBasicFunctionality() {
  console.log('Testing basic functionality...');
  const c = new LRUCache(2);
  c.set('a', 1);
  c.set('b', 2);
  assert.strictEqual(c.get('a'), 1);
  c.set('c', 3); // evicts 'b' because 'a' was recently accessed
  assert.strictEqual(c.has('b'), false);
  assert.strictEqual(c.get('c'), 3);
  assert.strictEqual(c.get('a'), 1);
  console.log('Basic functionality passed.');
}

function testUpdateMovesToRecent() {
  console.log('Testing update moves to recent...');
  const c = new LRUCache(2);
  c.set('a', 1);
  c.set('b', 2);
  c.set('a', 10); // Update 'a', should move to most recent
  c.set('c', 3); // Should evict 'b'
  assert.strictEqual(c.has('b'), false);
  assert.strictEqual(c.get('a'), 10);
  assert.strictEqual(c.get('c'), 3);
  console.log('Update moves to recent passed.');
}

function testHasDoesNotChangeOrder() {
  console.log('Testing has() does not change order...');
  const c = new LRUCache(2);
  c.set('a', 1);
  c.set('b', 2);
  assert.strictEqual(c.has('a'), true); // Should NOT move 'a' to most recent
  c.set('c', 3); // Should evict 'a' because it's still the oldest
  assert.strictEqual(c.has('a'), false);
  assert.strictEqual(c.get('b'), 2);
  assert.strictEqual(c.get('c'), 3);
  console.log('has() does not change order passed.');
}

function testCapacityOne() {
  console.log('Testing capacity of 1...');
  const c = new LRUCache(1);
  c.set('a', 1);
  assert.strictEqual(c.get('a'), 1);
  c.set('b', 2);
  assert.strictEqual(c.has('a'), false);
  assert.strictEqual(c.get('b'), 2);
  console.log('Capacity of 1 passed.');
}

function testComplexEviction() {
  console.log('Testing complex eviction...');
  const c = new LRUCache(3);
  c.set('1', 1);
  c.set('2', 2);
  c.set('3', 3);
  c.get('1'); // 2, 3, 1
  c.get('2'); // 3, 1, 2
  c.set('4', 4); // evicts 3 -> 1, 2, 4
  assert.strictEqual(c.has('3'), false);
  assert.strictEqual(c.get('1'), 1);
  assert.strictEqual(c.get('2'), 2);
  assert.strictEqual(c.get('4'), 4);
  console.log('Complex eviction passed.');
}

testBasicFunctionality();
testUpdateMovesToRecent();
testHasDoesNotChangeOrder();
testCapacityOne();
testComplexEviction();

console.log('All tests passed.');
