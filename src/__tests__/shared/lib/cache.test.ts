/**
 * @fileoverview Unit tests for the in-memory generic TTL cache.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TtlCache } from '@/shared/lib/cache';

describe('TtlCache', () => {
  beforeEach(() => {
    vi.useRealTimers();
  });

  it('stores and retrieves cached items before expiration', () => {
    const cache = new TtlCache<string>(1000);
    cache.set('key1', 'test-value');
    expect(cache.has('key1')).toBe(true);
    expect(cache.get('key1')).toBe('test-value');
  });

  it('expires cached items after TTL duration', () => {
    vi.useFakeTimers();
    const cache = new TtlCache<string>(500);
    cache.set('key1', 'test-value');

    vi.advanceTimersByTime(600);
    expect(cache.get('key1')).toBeUndefined();
    expect(cache.has('key1')).toBe(false);
  });

  it('supports explicit deletion and clear', () => {
    const cache = new TtlCache<number>(5000);
    cache.set('a', 1);
    cache.set('b', 2);
    expect(cache.delete('a')).toBe(true);
    expect(cache.has('a')).toBe(false);
    expect(cache.has('b')).toBe(true);

    cache.clear();
    expect(cache.has('b')).toBe(false);
  });
});
