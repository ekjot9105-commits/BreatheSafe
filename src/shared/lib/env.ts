/**
 * @fileoverview Server-only environment variable validation.
 * Uses Zod to validate that all required environment variables
 * are present and correctly formatted. Only runs on the server.
 */

import { z } from 'zod';

/** Minimum length required for environment variable values. */
const MIN_ENV_VALUE_LENGTH = 1;

/**
 * Zod schema defining the required server environment variables.
 * Each variable must be a non-empty string.
 */
const serverEnvSchema = z.object({
  /** API token for the World Air Quality Index (WAQI) service. */
  WAQI_API_TOKEN: z.string().min(MIN_ENV_VALUE_LENGTH, 'WAQI_API_TOKEN is required'),
  /** API key for the OpenWeatherMap service (fallback AQI source). */
  OPENWEATHER_API_KEY: z.string().min(MIN_ENV_VALUE_LENGTH, 'OPENWEATHER_API_KEY is required'),
  /** API key for the Google Gemini AI service. */
  GEMINI_API_KEY: z.string().min(MIN_ENV_VALUE_LENGTH, 'GEMINI_API_KEY is required'),
});

/** Type representing the validated server environment variables. */
export type ServerEnv = z.infer<typeof serverEnvSchema>;

/**
 * Validates and returns the server environment variables.
 * Only performs validation when running on the server (not in the browser).
 *
 * @returns The validated server environment variables.
 * @throws {Error} When required environment variables are missing or invalid.
 * @example
 * ```ts
 * const env = getServerEnv();
 * console.log(env.WAQI_API_TOKEN);
 * ```
 */
function getServerEnv(): ServerEnv {
  if (typeof window !== 'undefined') {
    return {} as ServerEnv;
  }

  const parseResult = serverEnvSchema.safeParse(process.env);

  if (!parseResult.success) {
    const formattedErrors = parseResult.error.issues
      .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
      .join('\n');

    throw new Error(
      `❌ Invalid server environment variables:\n${formattedErrors}`
    );
  }

  return parseResult.data;
}

/**
 * Validated server environment variables.
 * Access this object to get type-safe environment values.
 *
 * @example
 * ```ts
 * import { serverEnv } from '@/shared/lib/env';
 * const token = serverEnv.WAQI_API_TOKEN;
 * ```
 */
export const serverEnv = getServerEnv();
