/**
 * @fileoverview Shared API types used across the application.
 * Provides type-safe error handling with discriminated unions.
 */

/** Enumeration of all possible API error codes in the application. */
export enum ApiErrorCode {
  /** The requested resource was not found. */
  NOT_FOUND = 'NOT_FOUND',
  /** Input validation failed. */
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  /** An external API request failed. */
  NETWORK_ERROR = 'NETWORK_ERROR',
  /** The user has exceeded the rate limit. */
  RATE_LIMITED = 'RATE_LIMITED',
  /** An unexpected internal error occurred. */
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  /** The AI service returned an invalid response. */
  AI_ERROR = 'AI_ERROR',
}

/** Represents a structured application error. */
export interface AppError {
  /** The categorized error code. */
  readonly code: ApiErrorCode;
  /** A human-readable error message. */
  readonly message: string;
}

/**
 * A discriminated union type for API results.
 * Provides type-safe success/error handling without exceptions.
 * @typeParam T - The type of the data payload on success.
 * @example
 * ```ts
 * const result: ApiResult<string> = { success: true, data: "hello" };
 * if (result.success) { console.log(result.data); }
 * ```
 */
export type ApiResult<T> =
  | { readonly success: true; readonly data: T }
  | { readonly success: false; readonly error: AppError };

/**
 * Creates a successful API result.
 * @param data - The data payload.
 * @returns A success ApiResult wrapping the data.
 * @example
 * ```ts
 * const result = createSuccess({ name: "test" });
 * // result.success === true, result.data === { name: "test" }
 * ```
 */
export function createSuccess<T>(data: T): ApiResult<T> {
  return { success: true, data };
}

/**
 * Creates a failed API result.
 * @param code - The error code.
 * @param message - The error message.
 * @returns A failure ApiResult wrapping the error.
 * @example
 * ```ts
 * const result = createError<string>(ApiErrorCode.NOT_FOUND, "City not found");
 * // result.success === false, result.error.code === 'NOT_FOUND'
 * ```
 */
export function createError<T>(code: ApiErrorCode, message: string): ApiResult<T> {
  return { success: false, error: { code, message } };
}
