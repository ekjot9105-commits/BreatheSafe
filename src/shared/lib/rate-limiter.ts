/**
 * @fileoverview Token bucket rate limiter implementation.
 * Controls the rate of API requests by tracking available tokens
 * that are refilled at a configurable rate over time.
 */

/** Number of milliseconds in one second, used for time conversion. */
const MILLISECONDS_PER_SECOND = 1000;

/**
 * A token bucket rate limiter for controlling API request rates.
 * Tokens are consumed on each request and refilled at a steady rate.
 *
 * @example
 * ```ts
 * const limiter = new RateLimiter(10, 1); // 10 max tokens, 1/sec refill
 * if (limiter.consume()) {
 *   // Request is allowed
 * } else {
 *   // Rate limited — try again later
 * }
 * ```
 */
export class RateLimiter {
  /** Maximum number of tokens the bucket can hold. */
  private readonly maxTokens: number;

  /** Rate at which tokens are refilled (tokens per second). */
  private readonly refillRatePerSecond: number;

  /** Current number of available tokens. */
  private currentTokens: number;

  /** Timestamp of the last token refill. */
  private lastRefillTime: number;

  /**
   * Creates a new rate limiter.
   * @param maxTokens - Maximum number of tokens the bucket can hold.
   * @param refillRatePerSecond - Number of tokens added per second.
   */
  constructor(maxTokens: number, refillRatePerSecond: number) {
    this.maxTokens = maxTokens;
    this.refillRatePerSecond = refillRatePerSecond;
    this.currentTokens = maxTokens;
    this.lastRefillTime = Date.now();
  }

  /**
   * Attempts to consume tokens from the bucket.
   * Automatically refills tokens based on elapsed time before checking.
   *
   * @param tokens - Number of tokens to consume (defaults to 1).
   * @returns True if the tokens were successfully consumed, false if rate limited.
   * @example
   * ```ts
   * const allowed = limiter.consume(1);
   * // allowed === true if tokens were available
   * ```
   */
  consume(tokens: number = 1): boolean {
    this.refill();

    if (this.currentTokens < tokens) {
      return false;
    }

    this.currentTokens -= tokens;
    return true;
  }

  /**
   * Refills tokens based on the time elapsed since the last refill.
   * Ensures token count never exceeds the maximum.
   */
  private refill(): void {
    const now = Date.now();
    const elapsedMs = now - this.lastRefillTime;
    const elapsedSeconds = elapsedMs / MILLISECONDS_PER_SECOND;
    const tokensToAdd = elapsedSeconds * this.refillRatePerSecond;

    this.currentTokens = Math.min(
      this.maxTokens,
      this.currentTokens + tokensToAdd
    );
    this.lastRefillTime = now;
  }
}
