/**
 * @fileoverview General-purpose utility functions for the BreatheSafe application.
 * Provides class name merging, date formatting, number formatting,
 * and string capitalization helpers.
 */

/** Default locale used for date and number formatting. */
const DEFAULT_LOCALE = 'en-US';

/**
 * Merges CSS class names, filtering out falsy values.
 * A lightweight alternative to clsx/classnames for Tailwind CSS usage.
 *
 * @param classes - Class name strings or falsy values to merge.
 * @returns A single space-separated class name string.
 * @example
 * ```ts
 * cn('bg-red-500', isActive && 'text-white', undefined);
 * // => "bg-red-500 text-white" (when isActive is true)
 * ```
 */
export function cn(
  ...classes: ReadonlyArray<string | boolean | undefined | null>
): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Formats a Date object or ISO string into a human-readable date string.
 *
 * @param dateInput - The date to format (Date object or ISO string).
 * @returns A formatted date string (e.g., "Jan 15, 2024").
 * @example
 * ```ts
 * formatDate(new Date('2024-01-15'));
 * // => "Jan 15, 2024"
 * ```
 */
export function formatDate(dateInput: Date | string): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  return date.toLocaleDateString(DEFAULT_LOCALE, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Formats a number with locale-appropriate grouping separators.
 *
 * @param value - The number to format.
 * @param maximumFractionDigits - Maximum decimal places (defaults to 1).
 * @returns A formatted number string (e.g., "1,234.5").
 * @example
 * ```ts
 * formatNumber(1234.567, 2);
 * // => "1,234.57"
 * ```
 */
export function formatNumber(
  value: number,
  maximumFractionDigits: number = 1
): string {
  return value.toLocaleString(DEFAULT_LOCALE, { maximumFractionDigits });
}

/**
 * Capitalizes the first letter of a string.
 *
 * @param text - The string to capitalize.
 * @returns The input string with the first letter uppercased.
 * @example
 * ```ts
 * capitalize('hello world');
 * // => "Hello world"
 * ```
 */
export function capitalize(text: string): string {
  if (text.length === 0) {
    return text;
  }
  return text.charAt(0).toUpperCase() + text.slice(1);
}
