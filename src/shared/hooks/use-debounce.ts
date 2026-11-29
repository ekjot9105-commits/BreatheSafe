/**
 * @fileoverview Custom React hook for debouncing rapidly changing values.
 * Useful for delaying API calls or expensive operations until the user
 * has stopped typing or interacting.
 */

'use client';

import { useEffect, useState } from 'react';

/**
 * Debounces a value by delaying updates until after the specified delay.
 * Returns the debounced value that only updates after the caller stops
 * changing the input value for the given duration.
 *
 * @typeParam T - The type of the value to debounce.
 * @param value - The rapidly changing input value.
 * @param delayMs - The debounce delay in milliseconds.
 * @returns The debounced value that updates after the delay.
 * @example
 * ```tsx
 * const [searchTerm, setSearchTerm] = useState('');
 * const debouncedSearch = useDebounce(searchTerm, 300);
 * // debouncedSearch updates 300ms after the user stops typing
 * ```
 */
export function useDebounce<T>(value: T, delayMs: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [value, delayMs]);

  return debouncedValue;
}
