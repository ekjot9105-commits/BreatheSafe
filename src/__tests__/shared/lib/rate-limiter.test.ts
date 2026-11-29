/**
 * @fileoverview Unit tests for token bucket rate limiter.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { RateLimiter } from '@/shared/lib/rate-limiter';

describe('RateLimiter', () => {
  beforeEach(() => {
    vi.useRealTimers();
  });

  it('allows consumption within token limits', () => {
    const limiter = new RateLimiter(5, 1);
    expect(limiter.consume(1)).toBe(true);
    expect(limiter.consume(2)).toBe(true);
    expect(limiter.consume(2)).toBe(true);
    // Bucket is now empty
    expect(limiter.consume(1)).toBe(false);
  });

  it('refills tokens over time at the designated rate', () => {
    vi.useFakeTimers();
    const limiter = new RateLimiter(2, 1); // 1 token per second
    expect(limiter.consume(2)).toBe(true);
    expect(limiter.consume(1)).toBe(false);

    // Advance 1.5 seconds -> refills 1 token
    vi.advanceTimersByTime(1500);
    expect(limiter.consume(1)).toBe(true);
  });
});
