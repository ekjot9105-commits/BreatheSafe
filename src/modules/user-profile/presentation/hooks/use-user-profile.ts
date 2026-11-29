/**
 * @fileoverview Client hook for persisting and retrieving user profile data from localStorage.
 */
'use client';

import { useState, useCallback } from 'react';
import type { UserProfile } from '@/modules/user-profile/domain/entities';
import {
  loadProfile,
  saveProfile,
  clearProfile as deleteStoredProfile,
} from '@/modules/user-profile/infrastructure/local-storage-repo';

export interface UseUserProfileReturn {
  readonly profile: UserProfile | null;
  readonly updateProfile: (newProfile: UserProfile) => void;
  readonly clearProfile: () => void;
  readonly loading: boolean;
}

export function useUserProfile(): UseUserProfileReturn {
  const [profile, setProfile] = useState<UserProfile | null>(() => loadProfile());
  const [loading] = useState<boolean>(false);

  const updateProfile = useCallback((newProfile: UserProfile) => {
    saveProfile(newProfile);
    setProfile(newProfile);
  }, []);

  const clear = useCallback(() => {
    deleteStoredProfile();
    setProfile(null);
  }, []);

  return { profile, updateProfile, clearProfile: clear, loading };
}
