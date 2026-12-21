/**
 * Fixed-capacity Least Recently Used (LRU) cache backed by JavaScript Map insertion order.
 * Average O(1) get and set operations.
 */
export class LRUCache<K, V> {
  private readonly items = new Map<K, V>();
  private readonly capacity: number;
  public hits = 0;
  public misses = 0;

  constructor(capacity: number) {
    if (capacity < 1 || !Number.isInteger(capacity)) {
      throw new Error('LRU cache capacity must be a positive integer');
    }
    this.capacity = capacity;
  }

  get(key: K): V | undefined {
    if (!this.items.has(key)) {
      this.misses += 1;
      return undefined;
    }
    this.hits += 1;
    const value = this.items.get(key) as V;
    // Refresh recency
    this.items.delete(key);
    this.items.set(key, value);
    return value;
  }

  set(key: K, value: V): K | undefined {
    let evictedKey: K | undefined;
    if (this.items.has(key)) {
      this.items.delete(key);
    } else if (this.items.size >= this.capacity) {
      const oldest = this.items.keys().next();
      if (!oldest.done) {
        evictedKey = oldest.value;
        this.items.delete(oldest.value);
      }
    }
    this.items.set(key, value);
    return evictedKey;
  }

  has(key: K): boolean {
    return this.items.has(key);
  }

  keysMostRecentFirst(): K[] {
    return Array.from(this.items.keys()).reverse();
  }

  size(): number {
    return this.items.size;
  }

  clear(): void {
    this.items.clear();
    this.hits = 0;
    this.misses = 0;
  }
}
