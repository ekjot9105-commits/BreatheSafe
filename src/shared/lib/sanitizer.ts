/**
 * @fileoverview AI output sanitizer for the BreatheSafe application.
 * Strips potentially dangerous HTML content from AI-generated responses
 * to prevent XSS attacks and ensure safe rendering.
 */

/** Regex pattern matching HTML script tags and their content. */
const SCRIPT_TAG_PATTERN = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi;

/** Regex pattern matching HTML event handler attributes (e.g., onclick, onload). */
const EVENT_HANDLER_PATTERN = /\s*on\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]*)/gi;

/** Regex pattern matching all HTML tags. */
const HTML_TAG_PATTERN = /<\/?[^>]+(>|$)/g;

/** Regex pattern matching consecutive whitespace characters. */
const EXCESSIVE_WHITESPACE_PATTERN = /\s{2,}/g;

/** Replacement string for normalized whitespace. */
const SINGLE_SPACE = ' ';

/**
 * Sanitizes AI-generated output by removing potentially dangerous content.
 * Strips script tags, event handlers, and all HTML tags, then normalizes whitespace.
 *
 * @param input - The raw AI-generated string to sanitize.
 * @returns A sanitized plain-text string safe for rendering.
 * @example
 * ```ts
 * sanitizeAiOutput('<p>Hello <script>alert("xss")</script> world</p>');
 * // => "Hello world"
 * ```
 */
export function sanitizeAiOutput(input: string): string {
  let sanitized = input;

  sanitized = sanitized.replace(SCRIPT_TAG_PATTERN, '');
  sanitized = sanitized.replace(EVENT_HANDLER_PATTERN, '');
  sanitized = sanitized.replace(HTML_TAG_PATTERN, SINGLE_SPACE);
  sanitized = sanitized.replace(EXCESSIVE_WHITESPACE_PATTERN, SINGLE_SPACE);
  sanitized = sanitized.trim();

  return sanitized;
}
