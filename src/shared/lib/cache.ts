/**
 * @fileoverview Generic TTL (Time-To-Live) cache implementation.
 * Provides an in-memory cache with automatic expiration of entries
 * based on a configurable time-to-live duration.
 */

/** Represents a single cached entry with its storage timestamp. */
interface CacheEntry<T> {
  /** The cached value. */
  readonly value: T;
  /** Timestamp (ms since epoch) when the entry was stored. */
  readonly storedAt: number;
}

/**
 * A generic in-memory cache with TTL-based expiration.
 * Entries are automatically considered stale after the configured TTL.
 *
 * @typeParam T - The type of values stored in the cache.
 * @example
 * ```ts
 * const cache = new TtlCache<string>(60000); // 1 minute TTL
 * cache.set('key', 'value');
 * const result = cache.get('key'); // 'value' or undefined if expired
 * ```
 */
export class TtlCache<T> {
  /** Internal storage map for cached entries. */
  private readonly entries = new Map<string, CacheEntry<T>>();

  /** Time-to-live in milliseconds for cached entries. */
  private readonly ttlMs: number;

  /**
   * Creates a new TTL cache.
   * @param ttlMs - Time-to-live in milliseconds for cached entries.
   */
  constructor(ttlMs: number) {
    this.ttlMs = ttlMs;
  }

  /**
   * Retrieves a cached value by key if it has not expired.
   * @param key - The cache key to look up.
   * @returns The cached value, or undefined if not found or expired.
   */
  get(key: string): T | undefined {
    const entry = this.entries.get(key);

    if (!entry) {
      return undefined;
    }

    const isExpired = Date.now() - entry.storedAt > this.ttlMs;

    if (isExpired) {
      this.entries.delete(key);
      return undefined;
    }

    return entry.value;
  }

  /**
   * Stores a value in the cache with the current timestamp.
   * @param key - The cache key.
   * @param value - The value to cache.
   */
  set(key: string, value: T): void {
    this.entries.set(key, { value, storedAt: Date.now() });
  }

  /**
   * Checks whether a non-expired entry exists for the given key.
   * @param key - The cache key to check.
   * @returns True if a valid (non-expired) entry exists.
   */
  has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  /**
   * Removes a specific entry from the cache.
   * @param key - The cache key to remove.
   * @returns True if an entry was removed.
   */
  delete(key: string): boolean {
    return this.entries.delete(key);
  }

  /**
   * Removes all entries from the cache.
   */
  clear(): void {
    this.entries.clear();
  }
}
