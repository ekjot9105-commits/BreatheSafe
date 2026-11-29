/**
 * @file Browser localStorage repository for persisting user profiles.
 *
 * Provides safe read / write / clear operations with SSR guards
 * and error boundaries so a corrupt or missing value never crashes the app.
 */

import type { UserProfile } from '@/modules/user-profile/domain/entities';
import { validateUserProfile } from '@/modules/user-profile/domain/validators';

/** localStorage key under which the user profile is stored. */
const STORAGE_KEY = 'breathe-safe-user-profile-v1' as const;

/**
 * Load the saved user profile from localStorage with strict runtime schema validation.
 *
 * Returns `null` when running on the server, when the key is absent,
 * or when the stored value cannot be validated.
 *
 * @returns The persisted {@link UserProfile} or `null`.
 */
export function loadProfile(): UserProfile | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    const validationResult = validateUserProfile(parsed);
    return validationResult.success ? validationResult.data : null;
  } catch {
    return null;
  }
}

/**
 * Persist a user profile to localStorage.
 *
 * Silently no-ops during SSR or when localStorage is unavailable.
 *
 * @param profile - The {@link UserProfile} to save.
 *
 * @example
 * ```ts
 * saveProfile({ name: 'Alice', healthConditions: ['asthma'] });
 * ```
 */
export function saveProfile(profile: UserProfile): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    /* Storage full or access denied — degrade silently. */
  }
}

/**
 * Remove the persisted user profile from localStorage.
 *
 * Silently no-ops during SSR or when localStorage is unavailable.
 *
 * @example
 * ```ts
 * clearProfile();
 * ```
 */
export function clearProfile(): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* Access denied — degrade silently. */
  }
}
