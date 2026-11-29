/**
 * @fileoverview Domain entities for user and family profiles.
 * Captures household characteristics, respiratory sensitivities, commute methods, and fuel usage.
 */

/** Known respiratory and cardiovascular health conditions. */
export enum HealthCondition {
  ASTHMA = 'asthma',
  COPD = 'copd',
  HEART_DISEASE = 'heart_disease',
  ALLERGIES = 'allergies',
  NONE = 'none',
}

/** Standard commute methods. */
export enum CommuteType {
  CAR = 'car',
  PUBLIC_TRANSIT = 'public_transit',
  BICYCLE = 'bicycle',
  WALKING = 'walking',
  WORK_FROM_HOME = 'work_from_home',
}

/** Household cooking and heating fuel sources. */
export enum CookingFuel {
  LPG = 'lpg',
  ELECTRIC = 'electric',
  BIOMASS = 'biomass',
  PIPED_GAS = 'piped_gas',
}

/** Represents an individual member within a family profile. */
export interface FamilyMember {
  readonly name: string;
  readonly age: number;
  readonly healthConditions: readonly HealthCondition[];
}

/** Represents the complete user and household profile. */
export interface UserProfile {
  readonly name: string;
  readonly city: string;
  readonly householdSize: number;
  readonly familyMembers: readonly FamilyMember[];
  readonly commuteType: CommuteType;
  readonly cookingFuel: CookingFuel;
  readonly createdAt: string;
}
