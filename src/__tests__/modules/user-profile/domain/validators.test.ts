/**
 * @fileoverview Unit tests for user profile validation using Zod.
 */

import { describe, it, expect } from 'vitest';
import { validateUserProfile } from '@/modules/user-profile/domain/validators';
import { HealthCondition, CommuteType, CookingFuel } from '@/modules/user-profile/domain/entities';

describe('user-profile validators', () => {
  it('validates a correct UserProfile payload', () => {
    const validData = {
      name: 'Sarah Connor',
      city: 'Delhi',
      householdSize: 4,
      familyMembers: [
        { name: 'John', age: 12, healthConditions: [HealthCondition.ASTHMA] },
      ],
      commuteType: CommuteType.PUBLIC_TRANSIT,
      cookingFuel: CookingFuel.ELECTRIC,
      createdAt: new Date().toISOString(),
    };

    const result = validateUserProfile(validData);
    expect(result.success).toBe(true);
  });

  it('rejects an empty name or missing city', () => {
    const invalidData = {
      name: '',
      city: '',
      householdSize: 0,
      familyMembers: [],
      commuteType: CommuteType.CAR,
      cookingFuel: CookingFuel.LPG,
      createdAt: '2026-01-01',
    };

    const result = validateUserProfile(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.code).toBe('VALIDATION_ERROR');
    }
  });
});
