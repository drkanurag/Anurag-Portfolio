import { describe, expect, it } from 'vitest';
import { LRUCache } from '../lib/lruCache';

describe('LRUCache', () => {
  it('tracks genuine hits, misses, and evicts least-recently-used key', () => {
    const cache = new LRUCache<string, number>(2);
    expect(cache.get('a')).toBeUndefined();
    expect(cache.misses).toBe(1);

    expect(cache.set('a', 1)).toBeUndefined();
    expect(cache.set('b', 2)).toBeUndefined();
    expect(cache.get('a')).toBe(1);
    expect(cache.hits).toBe(1);

    // 'b' is now LRU and must be evicted when inserting 'c'
    expect(cache.set('c', 3)).toBe('b');
    expect(cache.get('b')).toBeUndefined();
    expect(cache.misses).toBe(2);
    expect(cache.keysMostRecentFirst()).toEqual(['c', 'a']);
  });

  it('throws on non-positive capacity', () => {
    expect(() => new LRUCache(0)).toThrow();
    expect(() => new LRUCache(-2)).toThrow();
  });
});
