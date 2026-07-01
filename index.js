/**
 * A simple Least Recently Used (LRU) cache implementation using a Map.
 */
class LRUCache {
  /**
   * Creates an instance of LRUCache.
   * @param {number} capacity - The maximum number of items the cache can hold.
   */
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }

  /**
   * Retrieves a value from the cache.
   * If the key exists, it moves the key to the most recently used position.
   * @param {*} key - The key to retrieve.
   * @returns {*} The value associated with the key, or undefined if it doesn't exist.
   */
  get(key) {
    if (!this.map.has(key)) return undefined;
    const value = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, value);
    return value;
  }

  /**
   * Adds or updates a value in the cache.
   * If the cache exceeds its capacity, the least recently used item is evicted.
   * @param {*} key - The key to set.
   * @param {*} value - The value to store.
   */
  set(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      const oldest = this.map.keys().next().value;
      this.map.delete(oldest);
    }
  }

  /**
   * Checks if a key exists in the cache without updating its last used status.
   * @param {*} key - The key to check.
   * @returns {boolean} True if the key exists, false otherwise.
   */
  has(key) {
    return this.map.has(key);
  }
}

module.exports = { LRUCache };
