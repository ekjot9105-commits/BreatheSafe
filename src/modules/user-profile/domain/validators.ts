/**
 * @fileoverview Validation schemas and logic for User Profiles using Zod.
 */

import { z } from 'zod';
import type { ApiResult } from '@/shared/types/api';
import { createError, createSuccess, ApiErrorCode } from '@/shared/types/api';
import { HealthCondition, CommuteType, CookingFuel } from './entities';
import type { UserProfile } from './entities';

/** Schema for validating individual family members. */
export const familyMemberSchema = z.object({
  name: z.string().min(1, 'Name is required').max(50),
  age: z.number().int().min(0, 'Age must be non-negative').max(120),
  healthConditions: z.array(z.nativeEnum(HealthCondition)),
});

/** Schema for validating complete user profile. */
export const userProfileSchema = z.object({
  name: z.string().min(1, 'Name is required').max(60),
  city: z.string().min(1, 'City is required').max(100),
  householdSize: z.number().int().min(1, 'Household size must be at least 1').max(20),
  familyMembers: z.array(familyMemberSchema),
  commuteType: z.nativeEnum(CommuteType),
  cookingFuel: z.nativeEnum(CookingFuel),
  createdAt: z
    .string()
    .datetime()
    .or(z.string().regex(/^\d{4}-\d{2}-\d{2}/)),
});

/**
 * Validates unknown data against the UserProfile schema.
 *
 * @param data - Raw input object.
 * @returns ApiResult with validated UserProfile or error.
 */
export function validateUserProfile(data: unknown): ApiResult<UserProfile> {
  const parseResult = userProfileSchema.safeParse(data);
  if (!parseResult.success) {
    const errorDetails = parseResult.error.issues.map((i) => i.message).join('; ');
    return createError(ApiErrorCode.VALIDATION_ERROR, errorDetails);
  }
  return createSuccess(parseResult.data as UserProfile);
}
