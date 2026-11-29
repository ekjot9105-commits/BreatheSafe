/**
 * @fileoverview Type-safe fetch wrapper for the BreatheSafe application.
 * Provides a unified API client that returns discriminated union results
 * instead of throwing exceptions, ensuring consistent error handling.
 */

import {
  type ApiResult,
  ApiErrorCode,
  createError,
  createSuccess,
} from '@/shared/types/api';

/** HTTP status code indicating a resource was not found. */
const HTTP_NOT_FOUND = 404;

/** HTTP status code indicating too many requests. */
const HTTP_TOO_MANY_REQUESTS = 429;

/**
 * Performs a type-safe HTTP fetch request and returns a discriminated union result.
 * Handles network errors, non-OK responses, and JSON parsing failures
 * without throwing exceptions.
 *
 * @typeParam T - The expected type of the response data.
 * @param url - The URL to fetch.
 * @param options - Optional fetch request configuration.
 * @returns A promise resolving to an ApiResult containing the data or error.
 * @example
 * ```ts
 * const result = await fetchApi<{ aqi: number }>('https://api.example.com/aqi');
 * if (result.success) {
 *   console.log(result.data.aqi);
 * } else {
 *   console.error(result.error.message);
 * }
 * ```
 */
export async function fetchApi<T>(
  url: string,
  options?: RequestInit
): Promise<ApiResult<T>> {
  try {
    const response = await fetch(url, options);

    if (!response.ok) {
      const errorCode = mapHttpStatusToErrorCode(response.status);
      const errorBody = await response.text().catch(() => 'Unknown error');
      return createError<T>(
        errorCode,
        `HTTP ${response.status}: ${errorBody}`
      );
    }

    try {
      const responseData = (await response.json()) as T;
      return createSuccess(responseData);
    } catch {
      return createError<T>(
        ApiErrorCode.INTERNAL_ERROR,
        'Failed to parse JSON response'
      );
    }
  } catch (networkError) {
    const errorMessage =
      networkError instanceof Error
        ? networkError.message
        : 'An unknown network error occurred';
    return createError<T>(ApiErrorCode.NETWORK_ERROR, errorMessage);
  }
}

/**
 * Maps an HTTP status code to an application error code.
 *
 * @param statusCode - The HTTP status code from the response.
 * @returns The corresponding ApiErrorCode.
 */
function mapHttpStatusToErrorCode(statusCode: number): ApiErrorCode {
  switch (statusCode) {
    case HTTP_NOT_FOUND:
      return ApiErrorCode.NOT_FOUND;
    case HTTP_TOO_MANY_REQUESTS:
      return ApiErrorCode.RATE_LIMITED;
    default:
      return ApiErrorCode.NETWORK_ERROR;
  }
}
