/**
 * @fileoverview Application-wide constants for the BreatheSafe application.
 * Contains app metadata, route definitions, cache settings,
 * rate limit configurations, and AQI severity color mappings.
 */

/** The display name of the application. */
export const APP_NAME = 'BreatheSafe';

/** A short description of the application's purpose. */
export const APP_DESCRIPTION =
  'A GenAI-powered winter smog and air quality assistant that helps you breathe safer.';

/**
 * Application route paths.
 * Centralizes all navigation targets for type-safe routing.
 */
export const ROUTES = {
  /** Home / dashboard page. */
  HOME: '/',
  /** Daily routines page. */
  ROUTINES: '/routines',
  /** Indoor air quality tips page. */
  INDOOR_TIPS: '/indoor-tips',
  /** Sustainable alternatives page. */
  ALTERNATIVES: '/alternatives',
  /** Environmental impact tracker page. */
  IMPACT: '/impact',
} as const;

/** Type representing valid route paths in the application. */
export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

/** Default cache time-to-live in milliseconds (5 minutes). */
export const CACHE_TTL_MS = 300_000;

/**
 * Rate limit configuration for AQI API requests.
 * Allows 60 requests with 1 token refilled per second.
 */
export const RATE_LIMIT_AQI = {
  /** Maximum number of tokens in the bucket. */
  maxTokens: 60,
  /** Rate at which tokens are refilled (tokens per second). */
  refillRatePerSecond: 1,
} as const;

/**
 * Rate limit configuration for AI/Gemini API requests.
 * Allows 20 requests with ~1 token refilled every 3 seconds.
 */
export const RATE_LIMIT_AI = {
  /** Maximum number of tokens in the bucket. */
  maxTokens: 20,
  /** Rate at which tokens are refilled (tokens per second). */
  refillRatePerSecond: 0.33,
} as const;

/**
 * Maps AQI severity levels to their corresponding Tailwind background colors.
 * Used for consistent visual representation across the UI.
 */
export const AQI_SEVERITY_COLORS: Record<string, string> = {
  good: 'bg-green-500',
  moderate: 'bg-yellow-500',
  'unhealthy-sensitive': 'bg-orange-500',
  unhealthy: 'bg-red-500',
  'very-unhealthy': 'bg-purple-500',
  hazardous: 'bg-rose-900',
} as const;
